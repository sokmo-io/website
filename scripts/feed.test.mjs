import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { feed } from "./feed.mjs";

const entries = JSON.parse(readFileSync("app/changelog.json", "utf8"));

test("the changelog is in order, and each entry has an address of its own", () => {
  const dates = entries.map((entry) => entry.date);
  assert.deepEqual(dates, dates.toSorted().reverse());
  assert.equal(new Set(entries.map((entry) => entry.id)).size, entries.length);
  for (const { part, changes } of entries) {
    assert.ok(["Panel", "Agent"].includes(part));
    for (const [kind] of changes) assert.ok(["New", "Better", "Fixed"].includes(kind));
  }
});

test("the feed keeps signs that mean something in XML", () => {
  const [item] = feed([{ id: "a", date: "2026-12-25", part: "Agent", version: "1.0.0", title: "A & B", changes: [["New", "x < y"]] }]).match(/<item>.*<\/item>/s);
  assert.match(item, /<title>Agent 1\.0\.0: A &amp; B<\/title>/);
  assert.match(item, /&lt;li&gt;New: x &amp;lt; y&lt;\/li&gt;/);
  assert.match(item, /Fri, 25 Dec 2026 00:00:00 GMT/);
});
