import { useEffect, useState } from "react";
import { Link } from "react-router";
import { pages } from "~/docs/library";
import { components } from "~/components/docs/mdx";
import { Icon } from "~/components/icons";
import { breadcrumbs, canonical, organization, pageMeta, repo } from "~/seo";
import type { Route } from "./+types/article";

export function meta({ params }: Route.MetaArgs) {
  const page = pages.find((p) => p.slug === params.slug);
  return page
    ? pageMeta(page.path, page.title + " · Sokmo docs", page.description, [
        {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: page.title,
          description: page.description,
          url: canonical(page.path),
          inLanguage: "en",
          isPartOf: { "@type": "WebSite", name: "Sokmo", url: canonical("/") },
          publisher: organization,
        },
        breadcrumbs([
          ["Sokmo", "/"],
          ["Documentation", "/docs"],
          [page.title, page.path],
        ]),
      ])
    : [{ title: "Page not found · Sokmo" }, { name: "robots", content: "noindex" }];
}

function CopyMarkdown({ path }: { path: string }) {
  const [state, setState] = useState<"" | "done" | "failed">("");
  useEffect(() => {
    if (!state) return;
    const timeout = window.setTimeout(() => setState(""), 2200);
    return () => clearTimeout(timeout);
  }, [state]);
  async function copy() {
    const text = fetch(path + ".md").then((response) => {
      if (!response.ok) throw new Error();
      return response.text();
    });
    try {
      // Safari copies only when the text is promised during the click.
      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": text.then((markdown) => new Blob([markdown], { type: "text/plain" })) }),
      ]);
      setState("done");
    } catch {
      setState("failed");
    }
  }
  return (
    <button type="button" onClick={copy}>
      <Icon name={state === "done" ? "check" : "copy"} size={16} />
      <span role="status">{state === "done" ? "Copied" : state ? "Copy failed" : "Copy page"}</span>
    </button>
  );
}

export default function Article({ params }: Route.ComponentProps) {
  const index = pages.findIndex((p) => p.slug === params.slug);
  if (index < 0)
    return (
      <>
        <h1>Page not found</h1>
        <Link className="text-link" to="/docs">
          All guides
        </Link>
      </>
    );
  const { title, description, section, Content, slug, path } = pages[index];
  const previous = pages[index - 1] ?? { title: "All guides", path: "/docs" };
  const next = pages[index + 1];
  const report = `${repo}/issues/new?title=${encodeURIComponent(`Docs: ${title}`)}`;
  return (
    <>
      <article key={slug}>
        <header>
          <p className="crumbs">
            <Link to="/docs">Docs</Link>
            <Icon name="chevron" size={14} />
            <Link to={"/docs#" + section.toLowerCase().replaceAll(" ", "-")}>{section}</Link>
          </p>
          <h1>{title}</h1>
          <p className="lede">{description}</p>
          <div className="page-actions">
            <CopyMarkdown key={slug} path={path} />
            <a href={path + ".md"}>
              <Icon name="file" size={16} />
              View as Markdown
            </a>
          </div>
        </header>
        <Content components={components} />
      </article>
      <footer className="article-end">
        <p>
          <span>Something unclear or wrong?</span>
          <a href={report}>
            <Icon name="help" size={16} />
            Report it
          </a>
          <a href={`https://github.com/sokmo-io/website/edit/main/app/docs/content/${slug}.mdx`}>
            <Icon name="edit" size={16} />
            Edit this page
          </a>
        </p>
        <nav className="pager" aria-label="Adjacent guides">
          <Link to={previous.path} className="pager-previous">
            <Icon name="chevron" size={18} />
            <span>
              Previous<strong>{previous.title}</strong>
            </span>
          </Link>
          {next && (
            <Link to={next.path}>
              <span>
                Next<strong>{next.title}</strong>
              </span>
              <Icon name="chevron" size={18} />
            </Link>
          )}
        </nav>
      </footer>
    </>
  );
}
