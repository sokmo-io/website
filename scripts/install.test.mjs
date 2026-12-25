import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const script = readFileSync("public/install.sh", "utf8");
const dir = mkdtempSync(join(tmpdir(), "install-"));
after(() => rmSync(dir, { recursive: true }));

// Stands in for GitHub: answers.json has the releases, and every address that was asked is written down.
writeFileSync(
  join(dir, "curl"),
  `#!/bin/bash
url=\${!#}
echo "$url" >> "${dir}/asked"
case $url in
  https://api.github.com/*) cat "${dir}/answer\${url##*=}" ;;
  *) for ((i = 1; i <= $#; i++)); do [[ \${!i} != -o ]] || { i=$((i + 1)); ls -l "\${!i}" | cut -c1-10 > "${dir}/mode"; cp "${dir}/installer" "\${!i}"; }; done ;;
esac
`,
);
chmodSync(join(dir, "curl"), 0o755);
const fake = `printf 'argument: %s\\n' "$@"; [[ /dev/stdin -ef /dev/null ]] && echo "no input"; echo "process: $$"; echo "$0" > "${dir}/file"; exit 7`;
const given = (stdout) => [...stdout.matchAll(/^argument: (.*)$/gm)].map((line) => line[1]);

const release = (tag, draft = false, prerelease = false) =>
  JSON.stringify({ tag_name: tag, draft, prerelease, body: '"tag_name": "v99.0.0", "draft": false' }).replaceAll('":', '": ');
function run({ releases = [], status = 200, args = [], root = true, text = script, installer = fake }) {
  rmSync(join(dir, "asked"), { force: true });
  rmSync(join(dir, "file"), { force: true });
  // A page has 100 of them. Without a third page, asking for one more than needed fails.
  for (const page of [1, 2]) {
    writeFileSync(join(dir, `answer${page}`), `[${releases.slice(page * 100 - 100, page * 100).join(",")}]\n${status}`);
  }
  writeFileSync(join(dir, "installer"), installer);
  // The tests do not run as root.
  const input = root ? text.replace("$EUID == 0", "0 == 0") : text.replace("$EUID", "1000");
  const result = spawnSync("bash", ["-s", "--", ...args], {
    input,
    encoding: "utf8",
    env: { PATH: `${dir}:${process.env.PATH}`, TMPDIR: dir },
  });
  const read = (name) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), "utf8").trim() : "");
  assert.deepEqual(readdirSync(dir).filter((name) => name.startsWith("tmp.")), [], "a file stays behind");
  return { ...result, asked: read("asked"), ran: read("file"), mode: read("mode") };
}

test("it runs the installer of the newest panel release, with every option", () => {
  const releases = [release("agent-v0.20.0"), release("v0.9.0"), release("v0.10.0"), release("v1.0.0-rc.1", false, true), release("v1.0.0", false, true), release("v2.0.0", true)];
  const { pid, stdout, status, asked, mode } = run({ releases, args: ["--domain", "panel.example.com", "--email", "a b"] });
  assert.deepEqual(given(stdout), ["--domain", "panel.example.com", "--email", "a b", "--version", "v0.10.0"]);
  assert.deepEqual(asked.split("\n"), [
    "https://api.github.com/repos/sokmo-io/sokmo/releases?per_page=100&page=1",
    "https://raw.githubusercontent.com/sokmo-io/sokmo/v0.10.0/ops/install.sh",
  ]);
  assert.match(stdout, /^no input$/m);
  // The sudo of Ubuntu 26.04 continues only the process that it started.
  assert.equal(Number(stdout.match(/^process: (\d+)$/m)[1]), pid);
  assert.equal(mode.slice(0, 10), "-rw-------");
  assert.equal(status, 7);
});

test("it finds the newest release on the second page, and with the fields in another order", () => {
  const releases = Array.from({ length: 100 }, () => release("agent-v0.20.0"));
  const sorted = (tag, prerelease) => `{"draft": false, "prerelease": ${prerelease}, "tag_name": "${tag}"}`;
  releases.push(sorted("v2.0.0", true), sorted("v1.0.0", false));
  assert.deepEqual(given(run({ releases }).stdout), ["--version", "v1.0.0"]);
});

test("it takes the release that --version names, and asks nobody for the newest", () => {
  const { stdout, asked } = run({ args: ["--version", "v0.3.0", "--domain", "panel.example.com"] });
  assert.deepEqual(given(stdout), ["--version", "v0.3.0", "--domain", "panel.example.com"]);
  assert.equal(asked, "https://raw.githubusercontent.com/sokmo-io/sokmo/v0.3.0/ops/install.sh");
});

test("it changes nothing without a release, without root or when GitHub refuses", () => {
  for (const [options, words] of [
    [{ releases: [release("agent-v0.20.0")] }, "There is no published release of the Sokmo panel yet."],
    [{ root: false }, "This needs root."],
    [{ status: 403 }, "Try again in an hour"],
    [{ status: 502 }, "GitHub answered with status 502."],
    [{ args: ["--version", "../main"] }, "--version must be a release"],
    [{ args: ["--version", "1.2.3"] }, "--version must be a release such as v1.2.3."],
    [{ args: ["--version", ""] }, "--version needs a value."],
    [{ args: ["--version", "v1.2.3", "--repo"] }, "--repo needs a value."],
    [{ args: ["--version", "v1.2.3"], installer: "" }, "Could not download the installer of v1.2.3."],
    [{ args: ["--repo", "a/b/c"] }, "--repo must look like"],
  ]) {
    const { stdout, stderr, status, ran } = run(options);
    assert.ok(stderr.includes(words), stderr);
    assert.ok(stderr.includes("Nothing has changed on this server."));
    assert.equal(stdout + ran, "");
    assert.ok(status > 0);
  }
});

test("a download that was cut off does nothing", () => {
  const ends = [...script.matchAll(/\n/g)].map((line) => line.index);
  for (let end = script.lastIndexOf("\n{") - 2; end < script.trimEnd().length; end++) ends.push(end);
  for (const end of ends.filter((end) => end < script.trimEnd().length)) {
    const { stdout, asked } = run({ releases: [release("v1.0.0")], text: script.slice(0, end) });
    assert.equal(stdout + asked, "", `cut off at ${end}`);
  }
});
