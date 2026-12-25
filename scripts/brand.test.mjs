import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { files, logos, marks, pictures, pictureSum, pitu, zip } from "../app/brand.ts";
import { build, target } from "./brand.mjs";

test("every file that /brand offers is there, and nothing else lies in the folder", () => {
  for (const [, from] of files) assert.ok(existsSync(from), from);
  const offered = files.map(([, from]) => from).filter((from) => from.startsWith("public/brand/"));
  const there = readdirSync("public/brand").map((name) => "public/brand/" + name);
  assert.deepEqual([...offered, target].toSorted(), there.toSorted());
});

test("the ZIP has the same files as the page (run `npm run brand` after a change)", () => {
  const data = readFileSync(target);
  assert.ok(data.equals(build()), "the ZIP is older than its files");
  assert.equal((data.length / 1e6).toFixed(1) + " MB", zip.size);
});

/** Reads a whole PNG: its size, and its pixels as rows of bytes. Fails if a part is missing. */
function readPng(from) {
  const data = readFileSync(from);
  assert.equal(data.toString("latin1", 1, 4), "PNG", from);
  const [width, height] = [data.readUInt32BE(16), data.readUInt32BE(20)];
  const [depth, type, interlaced] = [data[24], data[25], data[28]];
  assert.equal(interlaced, 0, from);
  const parts = [];
  let last = "";
  for (let at = 8; at < data.length; at += 12 + data.readUInt32BE(at)) {
    last = data.toString("latin1", at + 4, at + 8);
    if (last === "IDAT") parts.push(data.subarray(at + 8, at + 8 + data.readUInt32BE(at)));
  }
  assert.equal(last, "IEND", from + " stops too early");
  const raw = inflateSync(Buffer.concat(parts));
  const bits = depth * { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
  const step = Math.max(1, bits / 8);
  const line = Math.ceil((width * bits) / 8);
  assert.equal(raw.length, height * (line + 1), from + " has missing rows");
  const rows = [];
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (line + 1)];
    const row = Buffer.from(raw.subarray(y * (line + 1) + 1, (y + 1) * (line + 1)));
    const above = rows[y - 1] ?? Buffer.alloc(line);
    for (let x = 0; x < line && filter; x++) {
      const [a, b, c] = [x >= step ? row[x - step] : 0, above[x], x >= step ? above[x - step] : 0];
      const [pa, pb, pc] = [Math.abs(b - c), Math.abs(a - c), Math.abs(a + b - 2 * c)];
      const paeth = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      row[x] += [0, a, b, (a + b) >> 1, paeth][filter];
    }
    rows.push(row);
  }
  return { width, height, type, rows };
}

/** The box around everything that is drawn: not transparent, and not the white of an app icon. */
function drawn({ width, height, rows }, icon = false) {
  let [left, top, right, bottom] = [width, height, 0, 0];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = rows[y].subarray(x * 4, x * 4 + 4);
      if (a < 100 || (icon && r + g + b > 700)) continue;
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y + 1);
    }
  return [left, top, right, bottom];
}

/** The viewBox of each kind of logo, and the box around what is drawn in it (left, top, right, bottom). */
const shapes = {
  "sokmo-logo": { view: [1, 3, 184.37, 42], ink: [1, 3, 183.8, 45] },
  "sokmo-mark": { view: [0, 0, 48, 48], ink: [1, 3, 47, 45] },
  "pitu-logo": { view: [0, 0, 77.5, 40], ink: [0, 0, 77.4, 40] },
  "pitu-icon": { view: [0, 0, 16, 16], ink: [0, 2.84, 15.8, 14] },
};
const near = (one, other, allowed, message) =>
  assert.ok(Math.abs(one / other - 1) <= allowed, `${message}: ${one} instead of ${other}`);

test("no logo is squashed, cut off or incomplete", () => {
  for (const { file } of [...logos, ...marks, ...pitu]) {
    const { view, ink } = shapes[file.split("-").slice(0, 2).join("-")];

    const svg = readFileSync(`public/brand/${file}.svg`, "utf8");
    assert.match(svg, /^<svg [^>]*>[\s\S]*<\/svg>\s*$/, file);
    const start = svg.match(/^<svg [^>]*>/)[0];
    assert.deepEqual(start.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number), view, file);
    assert.doesNotMatch(start, /preserveAspectRatio/, file);
    const [width, height] = ["width", "height"].map((name) => start.match(new RegExp(` ${name}="([\\d.]+)"`))?.[1]);
    if (width || height) near(width / height, view[2] / view[3], 0.01, file + ".svg, width to height");

    const png = readPng(`public/brand/${file}.png`);
    assert.equal(png.type, 6, file + ".png has no transparency");
    near(png.width / png.height, view[2] / view[3], 0.01, file + ".png, width to height");
    const scale = png.height / view[3];
    drawn(png).forEach((edge, i) => {
      const expected = (ink[i] - view[i % 2]) * scale;
      assert.ok(Math.abs(edge - expected) <= png.height / 100, `${file}.png, edge ${i}: ${edge} instead of ${expected}`);
    });
  }
});

test("the mark in the icons of the site has its own shape and free space around it", () => {
  for (const [from, allowed] of [
    ["public/images/icon-512.png", 0.01],
    ["public/images/icon-192.png", 0.02],
    ["public/apple-touch-icon.png", 0.02],
    ["public/favicon-32.png", 0.04],
  ]) {
    const png = readPng(from);
    assert.equal(png.width, png.height, from);
    const [left, top, right, bottom] = drawn(png, true);
    near((right - left) / (bottom - top), 46 / 42, allowed, from);
    assert.ok(top > 0 && bottom < png.height, from + " is cut off");
  }
});

test("each picture of the panel opens and is complete", () => {
  for (const [name, from] of files.filter(([name]) => name.startsWith("pictures/"))) {
    const size = pictures[name.includes("desktop") ? "desktop" : "phone"].size;
    if (from.endsWith(".png")) {
      const png = readPng(from);
      assert.deepEqual([png.width, png.height], size, from);
      continue;
    }
    const data = readFileSync(from);
    assert.equal(data.toString("latin1", 0, 4) + data.toString("latin1", 8, 12), "RIFFWEBP", from);
    assert.equal(data.readUInt32LE(4) + 8, data.length, from + " stops too early");
    const kind = data.toString("latin1", 12, 16);
    const found =
      kind === "VP8X"
        ? [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1]
        : kind === "VP8L"
          ? [(data.readUInt32LE(21) & 0x3fff) + 1, ((data.readUInt32LE(21) >>> 14) & 0x3fff) + 1]
          : [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
    assert.deepEqual(found, size, from);
  }
});

test("the PNG pictures show the same panel as the home page (README.md says how to make them)", () => {
  const sum = createHash("sha256");
  for (const device of Object.keys(pictures))
    for (const theme of ["light", "dark"]) sum.update(readFileSync(`public/images/${device}-${theme}.webp`));
  assert.equal(sum.digest("hex").slice(0, 10), pictureSum);
});
