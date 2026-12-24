// What people type and the guide they should land on. Run with `npm test`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createSearch, mark } from "../app/docs/search.ts";
import { guides, llms, markdown, searchPages } from "./docs.mjs";

const search = createSearch(searchPages());
const first = (query, count = 3) => search(query).slice(0, count).map((hit) => hit.to);

for (const [query, to] of [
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

test("the Markdown of a guide has no components left", () => {
  for (const guide of guides()) {
    const text = markdown(guide).replace(/```.*?```/gs, "").replace(/`[^`]*`/g, "");
    assert.doesNotMatch(text, /<\/?(Callout|Screenshot)|\]\(\//, guide.slug);
    assert.ok(llms().includes(`/docs/${guide.slug}.md`));
  }
});
