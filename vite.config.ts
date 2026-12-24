import { createHash } from "node:crypto";
import { globSync, readFileSync } from "node:fs";
import type { Element, Root } from "hast";
import mdx from "@mdx-js/rollup";
import rehypeShiki from "@shikijs/rehype";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { valueToEstree } from "estree-util-value-to-estree";
import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import frontmatter from "remark-frontmatter";
import gfm from "remark-gfm";
import mdxFrontmatter from "remark-mdx-frontmatter";
import { define } from "unist-util-mdx-define";
import { defineConfig } from "vite";
import { docs } from "./scripts/docs.mjs";

const images = createHash("sha256");
for (const file of globSync("public/images/**/*.*").sort()) images.update(file).update(readFileSync(file));

export default defineConfig({
  define: { __IMAGES__: JSON.stringify(images.digest("hex").slice(0, 10)) },
  plugins: [
    mdx({
      remarkPlugins: [frontmatter, mdxFrontmatter, gfm],
      rehypePlugins: [
        // Highlight at build time; colours come from CSS variables, so no highlighter ships to the browser.
        [
          rehypeShiki,
          {
            themes: { light: "github-light-default", dark: "github-dark-default" },
            defaultColor: false,
            // The guides show the language over the code.
            transformers: [
              {
                pre(this: { options: { lang: string } }, node: Element) {
                  node.properties["data-language"] = this.options.lang;
                },
              },
            ],
          },
        ],
        rehypeSlug,
        // Export the exact IDs assigned by rehype so the TOC works before hydration.
        () => (tree: Root, file) => {
          const headings = tree.children.flatMap((node) =>
            node.type === "element" && /^h[23]$/.test(node.tagName)
              ? [{ id: node.properties.id, label: toString(node), level: node.tagName }]
              : [],
          );
          define(tree, file, { headings: valueToEstree(headings) });
        },
      ],
    }),
    docs(),
    tailwindcss(),
    reactRouter(),
  ],
  resolve: { tsconfigPaths: true },
});
