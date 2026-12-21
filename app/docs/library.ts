import type { MDXContent } from "mdx/types";

interface DocModule {
  frontmatter: { title: string; description: string; section: string; order: number };
  headings: { label: string; id: string; level: string }[];
  default: MDXContent;
}

const modules = import.meta.glob<DocModule>("./content/*.mdx", { eager: true });

export const pages = Object.entries(modules)
  .map(([file, module]) => {
    const slug = file.slice("./content/".length, -4);
    return {
      ...module.frontmatter,
      slug,
      path: "/docs/" + slug,
      Content: module.default,
      headings: module.headings,
    };
  })
  .sort((a, b) => a.order - b.order);

export const groups = [...new Set(pages.map((p) => p.section))].map((section) => ({
  section,
  id: section.toLowerCase().replaceAll(" ", "-"),
  pages: pages.filter((p) => p.section === section),
}));
