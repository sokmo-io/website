import type { Root } from "hast";
import mdx from "@mdx-js/rollup";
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

export default defineConfig({
  plugins: [
    mdx({
      remarkPlugins: [frontmatter, mdxFrontmatter, gfm],
      rehypePlugins: [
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
    tailwindcss(),
    reactRouter(),
  ],
  resolve: { tsconfigPaths: true },
});
