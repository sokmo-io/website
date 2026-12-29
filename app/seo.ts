import { image } from "./images";
import { themeColor } from "./theme";

export const site = "https://sokmo.io";
export const repo = "https://github.com/sokmo-io/sokmo";
export const roadmap = "https://github.com/orgs/sokmo-io/projects/2";

const picture = {
  url: site + image("og.png"),
  alt: "Your servers. Your apps. One panel. Sokmo above a web server with three apps and a database server with PostgreSQL, MySQL and backups.",
};

// Cloudflare Pages serves each page at its directory URL and redirects the bare path there,
// so canonical URLs always end in a slash.
export function canonical(path: string) {
  return site + (path === "/" ? "/" : path.replace(/\/?$/, "/"));
}

type Json = Record<string, unknown>;

export function pageMeta(path: string, title: string, description: string, data: Json[] = []) {
  const url = canonical(path);
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { name: "theme-color", content: themeColor.dark, media: "(prefers-color-scheme: dark)" },
    { name: "theme-color", content: themeColor.light, media: "(prefers-color-scheme: light)" },
    { property: "og:type", content: path.startsWith("/docs/") ? "article" : "website" },
    { property: "og:site_name", content: "Sokmo" },
    { property: "og:locale", content: "en_GB" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: picture.url },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: picture.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: picture.url },
    { name: "twitter:image:alt", content: picture.alt },
    ...data.map((json) => ({ "script:ld+json": json })),
  ];
}

export const organization = {
  "@type": "Organization",
  "@id": site + "/#organization",
  name: "Sokmo",
  url: site + "/",
  logo: site + "/images/icon-512.png",
  sameAs: ["https://github.com/sokmo-io"],
};

export function breadcrumbs(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: canonical(path),
    })),
  };
}
