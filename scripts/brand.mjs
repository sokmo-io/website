import { readFileSync, writeFileSync } from "node:fs";
import { crc32 } from "node:zlib";
import { files, zip } from "../app/brand.ts";

export const target = "public/brand/" + zip.file;

/**
 * A ZIP of the files. They are stored as they are (the pictures are compressed already), all with the
 * same date, so the same files always give the same ZIP, byte for byte.
 */
export function pack(entries) {
  const parts = [];
  const list = [];
  let offset = 0;
  for (const [name, data] of entries) {
    const title = Buffer.from(name);
    // Version 2.0, UTF-8 names, stored, 1 January 2026 at 00:00.
    const about = Buffer.alloc(26);
    about.writeUInt16LE(20, 0);
    about.writeUInt16LE(0x0800, 2);
    about.writeUInt16LE(((2026 - 1980) << 9) | (1 << 5) | 1, 8);
    about.writeUInt32LE(crc32(data), 10);
    about.writeUInt32LE(data.length, 14);
    about.writeUInt32LE(data.length, 18);
    about.writeUInt16LE(title.length, 22);
    parts.push(Buffer.from("PK\x03\x04"), about, title, data);

    // In the list at the end: made on Unix, a normal file that everybody may read.
    const place = Buffer.alloc(14);
    place.writeUInt32LE((0o100644 << 16) >>> 0, 6);
    place.writeUInt32LE(offset, 10);
    list.push(Buffer.from("PK\x01\x02"), Buffer.from([20, 3]), about, place, title);
    offset += 30 + title.length + data.length;
  }
  const index = Buffer.concat(list);
  const end = Buffer.alloc(18);
  end.writeUInt16LE(entries.length, 4);
  end.writeUInt16LE(entries.length, 6);
  end.writeUInt32LE(index.length, 8);
  end.writeUInt32LE(offset, 12);
  return Buffer.concat([...parts, index, Buffer.from("PK\x05\x06"), end]);
}

export const build = () => pack(files.map(([name, from]) => ["sokmo-brand/" + name, readFileSync(from)]));

if (import.meta.main) {
  const data = build();
  writeFileSync(target, data);
  console.log(`${target}: ${files.length} files, ${(data.length / 1e6).toFixed(1)} MB`);
}
