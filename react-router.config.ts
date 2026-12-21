import type { Config } from "@react-router/dev/config";

// A static site: every page, docs included, is rendered to HTML at build time and served by
// Cloudflare Pages. There is no server at runtime.
export default {
  ssr: false,
  async prerender({ getStaticPaths }) {
    const { docSlugs } = await import("./app/docs/slugs");
    return [...getStaticPaths(), "/404", ...docSlugs().map((slug) => `/docs/${slug}`)];
  },
} satisfies Config;
