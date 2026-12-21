import { readdirSync } from "node:fs";
import { join } from "node:path";

/** Slugs of the docs pages, from the MDX files in app/docs/content. Used at build time only. */
export function docSlugs(): string[] {
  return readdirSync(join(import.meta.dirname, "content"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}
