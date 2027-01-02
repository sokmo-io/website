import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { feed } from "./feed.mjs";
import { guides, llms, markdown } from "./docs.mjs";

const root = "build/client";
// Cloudflare Pages serves 404.html with a 404 status for unknown paths.
copyFileSync(join(root, "404/index.html"), join(root, "404.html"));
rmSync(join(root, "404"), { recursive: true });
// People run this one as root. It must be whole: its last line is what starts it.
const installer = join(root, "install.sh");
execFileSync("bash", ["-n", installer]);
if (!readFileSync(installer, "utf8").endsWith('\n{ main "$@"; }\n')) throw new Error("install.sh is not complete");
// Each guide as Markdown beside its page, and the list of them for AI agents.
for (const guide of guides()) {
  const html = readFileSync(join(root, "docs", guide.slug, "index.html"), "utf8");
  for (const { id } of guide.sections)
    if (id && !html.includes(`id="${id}"`)) throw new Error(`The search leads to a missing heading: ${guide.slug}#${id}`);
  writeFileSync(join(root, "docs", guide.slug + ".md"), markdown(guide));
}
writeFileSync(join(root, "llms.txt"), llms());
// Where to report a weakness, for scanners (RFC 9116). It must name an end date less than a year away.
const expires = new Date(Date.now() + 330 * 86_400_000).toISOString().slice(0, 10) + "T00:00:00Z";
mkdirSync(join(root, ".well-known"), { recursive: true });
writeFileSync(
  join(root, ".well-known/security.txt"),
  `Contact: https://github.com/sokmo-io/sokmo/security/advisories/new
Expires: ${expires}
Preferred-Languages: en, ms
Canonical: https://sokmo.io/.well-known/security.txt
Policy: https://sokmo.io/security/
`,
);
writeFileSync(join(root, "changelog.xml"), feed(JSON.parse(readFileSync("app/changelog.json", "utf8"))));
// Only pages that state their own date have one in the sitemap: search engines stop trusting dates that are guessed.
const releases = JSON.parse(readFileSync("app/changelog.json", "utf8"));
const changed = new Map([["https://sokmo.io/changelog/", releases[0].date]]);
for (const file of globSync("app/policies/*.mdx")) {
  const page = basename(file, ".mdx").replace(/-ms$/, "/ms");
  const date = readFileSync(file, "utf8").match(/^updated: (\d{4}-\d{2}-\d{2})$/m);
  if (!date) throw new Error(`${file} has no date`);
  changed.set(`https://sokmo.io/${page}/`, date[1]);
}
const urls = [];
const scripts = new Set();
for (const file of globSync("**/*.html", { cwd: root }).sort()) {
  const html = readFileSync(join(root, file), "utf8");
  if (file.endsWith("index.html")) {
    const dir = file.replace(/\/?index\.html$/, "");
    const path = dir ? "/" + dir + "/" : "/";
    urls.push("https://sokmo.io" + path);
  }
  // Authorize only the exact inline scripts emitted during static rendering.
  // JSON-LD is data, never executed, so it needs no script-src hash.
  for (const [, attrs, source] of html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs)) {
    if (source && !attrs.includes("application/ld+json")) scripts.add("'sha256-" + createHash("sha256").update(source).digest("base64") + "'");
  }
}
for (const url of changed.keys()) if (!urls.includes(url)) throw new Error(`The sitemap has no ${url}`);
if (!urls.includes("https://sokmo.io/") || !scripts.size) throw new Error("Missing prerendered site");
const headers = readFileSync("public/_headers", "utf8").replace(
  "script-src 'self'",
  "script-src 'self' " + [...scripts].join(" "),
);
if (headers.split("\n").some((line) => line.length > 2000))
  throw new Error("Cloudflare header too long");
writeFileSync(join(root, "_headers"), headers);
writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((url) => {
    const date = changed.has(url) ? `<lastmod>${changed.get(url)}</lastmod>` : "";
    return `  <url><loc>${url}</loc>${date}</url>`;
  })
  .join("\n")}
</urlset>
`,
);
console.log(
  `Sitemap includes ${urls.length} routes. Added ${scripts.size} inline script hashes to CSP.`,
);
