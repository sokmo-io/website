export const repo = "https://github.com/sokmo-io/sokmo";
export const roadmap = "https://github.com/orgs/sokmo-io/projects/2";

export function pageMeta(path: string, title: string, description: string) {
  const url = "https://sokmo.io" + path;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Sokmo" },
    { property: "og:image", content: "https://sokmo.io/images/og.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
