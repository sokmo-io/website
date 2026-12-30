import type { MDXContent } from "mdx/types";
import type { IconName } from "~/components/icons";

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

const icons: Record<string, IconName> = {
  "Getting started": "flag",
  Infrastructure: "server",
  Deployments: "branch",
  "Run your app": "panel",
  Access: "lock",
  Legal: "file",
  Help: "help",
};
export const groupIcon = (section: string): IconName => icons[section] ?? "book";

export const groups = [...new Set(pages.map((p) => p.section))].map((section) => ({
  section,
  id: section.toLowerCase().replaceAll(" ", "-"),
  icon: groupIcon(section),
  pages: pages.filter((p) => p.section === section),
}));
