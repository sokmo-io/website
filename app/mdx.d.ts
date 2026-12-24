declare module "*.mdx" {
  import type { MDXContent } from "mdx/types";
  const Content: MDXContent;
  export default Content;
}

/** The text of the guides, from scripts/docs.mjs. */
declare module "virtual:docs-search" {
  const pages: import("./docs/search").SearchPage[];
  export default pages;
}
