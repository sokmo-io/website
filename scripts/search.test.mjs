// What people type and the guide they should land on. Run with `npm test`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { createSearch, createTitleSearch, mark } from "../app/docs/search.ts";
import { tasks } from "../app/docs/tasks.ts";
import { guides, llms, markdown, policies, searchPages } from "./docs.mjs";

const isLegal = (page) => page.section === "Legal";
const search = createSearch(searchPages().filter((page) => !isLegal(page)));
const legal = createSearch(searchPages().filter(isLegal));
const first = (query, count = 3) => search(query).slice(0, count).map((hit) => hit.to);

for (const [query, to] of [
  ["is it right for my app", "/docs/is-sokmo-right"],
  ["redis", "/docs/redis"],
  ["disk full", "/docs/server-at-night#the-disk-is-full"],
  ["site is down", "/docs/server-at-night#a-site-is-down"],
  ["out of memory", "/docs/server-at-night#the-memory-runs-out"],
  ["certificate expired", "/docs/server-at-night#the-certificate-ended"],
  ["leave", "/docs/leave-sokmo"],
  ["uninstall", "/docs/leave-sokmo"],
  ["backup", "/docs/backups"],
  ["restore a backup", "/docs/backups#restore-a-backup"],
  ["install", "/docs/install"],
  ["roll back", "/docs/rollbacks#roll-back-by-hand"],
  ["how do I connect a server", "/docs/connect-server"],
  ["passkey", "/docs/teams-and-sign-in#add-a-passkey"],
  ["php version", "/docs/laravel-php#change-the-php-version"],
  ["cron", "/docs/queues-and-scheduler"],
  ["mcp", "/docs/agents-and-mcp"],
  ["did not answer 200", "/docs/troubleshooting#-did-not-answer-200-within-30-seconds"],
  // With a typing mistake.
  ["bakcup", "/docs/backups"],
  ["enviroment", "/docs/environment"],
])
  test(`"${query}" finds ${to}`, () => assert.ok(first(query).includes(to), first(query).join("\n")));

for (const [query, to] of [
  ["privacy", "/privacy"],
  ["privasi", "/privacy/ms"],
  ["cookies", "/cookies"],
  ["terms of use", "/terms"],
  ["gdpr", "/data-rights"],
  ["acceptable use", "/acceptable-use"],
  ["report a weakness", "/security#report-a-weakness"],
])
  test(`"${query}" finds ${to} in the legal pages`, () => {
    const found = legal(query).slice(0, 3).map((hit) => hit.to);
    assert.ok(found.includes(to), found.join("\n"));
  });

test("“legal” finds every legal page", () => {
  const found = legal("legal").map((hit) => hit.to);
  assert.deepEqual(policies().map((page) => page.path).filter((path) => !found.includes(path)), []);
});

test("the search knows the address of every legal page", () => {
  const routes = readFileSync(join(import.meta.dirname, "../app/routes.ts"), "utf8");
  const known = [...routes.matchAll(/route\("([^"]+)", "routes\/policy\.tsx"/g)].map(([, path]) => "/" + path);
  assert.deepEqual(policies().map((page) => page.path).sort(), known.sort());
});

test("every word must be found", () => assert.deepEqual(search("backup zebra"), []));

test("signs and spaces alone find nothing", () => {
  for (const query of ["", "  ", "?", "()[*", "\\"]) assert.deepEqual(search(query), []);
});

test("one guide does not fill the list", () => {
  const count = new Map();
  for (const hit of search("server")) {
    const page = hit.to.split("#")[0];
    count.set(page, (count.get(page) ?? 0) + 1);
  }
  assert.ok(Math.max(...count.values()) <= 4);
});

test("the found letters are marked and no letter is lost", () => {
  const parts = mark("Don’t restore a backup twice", "restore back");
  assert.equal(parts.map(([text]) => text).join(""), "Don’t restore a backup twice");
  assert.deepEqual(parts.filter(([, on]) => on).map(([text]) => text), ["restore", "back"]);
});

test("the first page leads to every guide, and to headings that are there", () => {
  const known = guides().flatMap(({ path, sections }) => sections.map(({ id }) => path + (id && "#" + id)));
  const links = tasks.flatMap((group) => group.links.map(([to]) => to));
  assert.deepEqual(links.filter((to) => !known.includes(to)), []);
  assert.deepEqual(guides().map((guide) => guide.path).filter((path) => !links.includes(path)), []);
});

test("the Markdown of a guide has no components left", () => {
  for (const guide of guides()) {
    const text = markdown(guide).replace(/```.*?```/gs, "").replace(/`[^`]*`/g, "");
    assert.doesNotMatch(text, /<\/?(Callout|Screenshot)|\]\(\//, guide.slug);
    assert.ok(llms().includes(`/docs/${guide.slug}.md`));
  }
});

test("the menu finds guides by title and headings by name", () => {
  const find = createTitleSearch([
    { title: "Backups and restore", headings: [{ label: "Restore a backup", id: "restore" }, { label: "The key", id: "key" }] },
    { title: "Your server at night", headings: [{ label: "Get told when Sokmo is down", id: "told" }] },
    { title: "Teams and sign-in", headings: [] },
  ]);
  const names = (query) => find(query).map(({ page, headings }) => [page.title, ...headings.map((one) => one.id)]);
  assert.deepEqual(names("backup"), [["Backups and restore", "restore"]]);
  assert.deepEqual(names("SOKMO down"), [["Your server at night", "told"]]);
  assert.deepEqual(names("night serv"), [["Your server at night"]]);
  assert.deepEqual(names("login"), [["Teams and sign-in"]]);
  assert.deepEqual(names("key backup"), []);
  assert.deepEqual(names("nothing like it"), []);
  assert.deepEqual(names("  ?! "), []);
});

test("a guide with the name in its title comes before one with the name in a heading", () => {
  const find = createTitleSearch([
    { title: "Troubleshooting", headings: [{ label: "The backup failed", id: "failed" }] },
    { title: "Backups", headings: [] },
  ]);
  assert.deepEqual(find("backup").map(({ page }) => page.title), ["Backups", "Troubleshooting"]);
});
