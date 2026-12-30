// Reads the guides and the legal pages at build time: for the search, for the Markdown copy of each guide and for llms.txt.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createProcessor } from "@mdx-js/mdx";
import GithubSlugger from "github-slugger";
import frontmatter from "remark-frontmatter";
import gfm from "remark-gfm";

const site = "https://sokmo.io";
const folder = join(import.meta.dirname, "../app/docs/content");
const policyFolder = join(import.meta.dirname, "../app/policies");
const processor = createProcessor({ remarkPlugins: [frontmatter, gfm] });

/** The words of a node, with a space between blocks, so that two table cells do not become one word. */
function words(node) {
  if (typeof node.value === "string" && !/^(mdx|yaml)/.test(node.type)) return node.value;
  const block = /^(root|list|listItem|table|tableRow|blockquote|mdxJsxFlowElement)$/.test(node.type);
  return (node.children ?? []).map(words).filter(Boolean).join(block ? " " : "");
}

/** All pages of a folder, with their text cut at the headings that "On this page" shows. */
function read(from) {
  return readdirSync(from)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const source = readFileSync(join(from, file), "utf8");
      const [, head, body] = source.match(/^---\n(.*?)\n---\n(.*)$/s);
      const field = (name) => head.match(new RegExp(`^${name}: (.*)$`, "m"))[1];
      // The same IDs as rehype-slug gives.
      const slugger = new GithubSlugger();
      const sections = [{ id: "", label: "", text: "" }];
      for (const node of processor.parse(source).children) {
        if (node.type === "heading") {
          const label = words(node);
          const id = slugger.slug(label);
          if (node.depth === 2 || node.depth === 3) sections.push({ id, label, text: "" });
          continue;
        }
        const text = words(node).replace(/\s+/g, " ").trim();
        const last = sections.at(-1);
        if (text) last.text += (last.text && " ") + text;
      }
      return { slug: file.slice(0, -4), title: field("title"), description: field("description"), field, body, sections };
    });
}

/** Every guide in order. */
export function guides() {
  return read(folder)
    .map(({ field, ...page }) => ({
      ...page,
      path: "/docs/" + page.slug,
      section: field("section"),
      order: Number(field("order")),
    }))
    .sort((a, b) => a.order - b.order);
}

/** The legal pages. A page in another language stands below the English one, such as /privacy/ms. */
export function policies() {
  return read(policyFolder).map(({ field, ...page }) => ({
    ...page,
    path: "/" + page.slug.replace(/-ms$/, "/ms"),
    section: "Legal",
  }));
}

/** What the search in the browser loads. */
export function searchPages() {
  return [...guides(), ...policies()].map(({ path, title, description, section, sections }) => ({
    path,
    title,
    description,
    section,
    sections,
  }));
}

/** One guide as plain Markdown, for people who paste it into an AI agent. */
export function markdown(guide) {
  const body = guide.body
    .replace(/<Callout(?: type="(\w+)")?>\n+(.*?)\n+<\/Callout>/gs, (_, type, text) =>
      `**${type === "warning" ? "Warning" : "Note"}:** ${text}`
        .split("\n")
        .map((line) => ("> " + line).trimEnd())
        .join("\n"),
    )
    .replace(/<Screenshot\s+(.*?)\/>/gs, (_, attributes) => {
      const name = attributes.match(/name="(.*?)"/)[1];
      const alt = attributes.match(/alt="(.*?)"/)[1];
      const width = attributes.match(/size=\{\[(\d+)/)[1];
      return `![${alt}](${site}/images/docs/${name}-${width}.webp)`;
    })
    .replace(/\]\(\/([^)#]*)(#[^)]*)?\)/g, (_, path, hash = "") => `](${site}/${path}/${hash})`);
  return `# ${guide.title}\n\n${guide.description}\n\nSource: ${site}${guide.path}/\n${body.trimEnd().replace(/^\n*/, "\n")}\n`;
}

/** The list of all guides that AI agents look for at /llms.txt. */
export function llms() {
  const all = guides();
  const groups = [...new Set(all.map((guide) => guide.section))].map(
    (section) =>
      `## ${section}\n\n` +
      all
        .filter((guide) => guide.section === section)
        .map((guide) => `- [${guide.title}](${site}${guide.path}.md): ${guide.description}`)
        .join("\n"),
  );
  return `# Sokmo\n\n> Sokmo is an open-source, self-hosted server panel for Laravel apps. It connects to Ubuntu servers, deploys releases from GitHub, checks their health and goes back when a check fails.\n\n${groups.join("\n\n")}\n`;
}

const id = "virtual:docs-search";

/** Vite: the search text as a module of its own, and the Markdown files while developing. */
export function docs() {
  return {
    name: "docs",
    resolveId: (source) => (source === id ? "\0" + id : undefined),
    load(source) {
      if (source !== "\0" + id) return;
      for (const from of [folder, policyFolder])
        for (const file of readdirSync(from)) this.addWatchFile(join(from, file));
      return `export default ${JSON.stringify(searchPages())}`;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const slug = request.url?.match(/^\/docs\/([\w-]+)\.md$/)?.[1];
        const guide = slug && guides().find((page) => page.slug === slug);
        const text = guide ? markdown(guide) : request.url === "/llms.txt" ? llms() : null;
        if (text === null) return next();
        response.setHeader("Content-Type", "text/plain; charset=utf-8");
        response.end(text);
      });
    },
  };
}
