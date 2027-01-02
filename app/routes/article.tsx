import { useEffect, useState } from "react";
import { Link } from "react-router";
import { pages } from "~/docs/library";
import { ArticleEnd, articleCode, components, lede, pageTitle } from "~/components/docs/mdx";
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

const action = `inline-flex h-8.5 items-center gap-2 rounded-lg px-3 text-[13.5px] font-[540] text-fg-muted inset-ring inset-ring-line
  pointer-fine:hover:bg-fg/7 pointer-fine:hover:text-fg max-md:h-9.5`;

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
        new ClipboardItem({
          "text/plain": text.then((markdown) => new Blob([markdown], { type: "text/plain" })),
        }),
      ]);
      setState("done");
    } catch {
      setState("failed");
    }
  }
  return (
    <button type="button" className={action} onClick={copy}>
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
        <h1 className={pageTitle}>Page not found</h1>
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
      <article key={slug} className={articleCode}>
        <header>
          <p className="mb-3.5 flex items-center gap-1.5 text-[14px] text-prose max-docs:hidden">
            <Link className="font-[520] pointer-fine:hover:text-fg" to="/docs">
              Docs
            </Link>
            <Icon name="chevron" size={14} />
            <span className="font-[540]">{section}</span>
          </p>
          <h1 className={pageTitle}>{title}</h1>
          <p className={lede}>{description}</p>
          <div className="mt-5 flex flex-wrap gap-2 border-b border-line pb-6 max-md:mt-4 max-md:pb-5">
            <CopyMarkdown key={slug} path={path} />
            <a className={action} href={path + ".md"}>
              <Icon name="file" size={16} />
              View as Markdown
            </a>
          </div>
        </header>
        <Content components={components} />
      </article>
      <ArticleEnd links={<Pager previous={previous} next={next} />}>
        <span>Something unclear or wrong?</span>
        <a href={report}>
          <Icon name="help" size={16} />
          Report it
        </a>
        <a href={`https://github.com/sokmo-io/website/edit/main/app/docs/content/${slug}.mdx`}>
          <Icon name="edit" size={16} />
          Edit this page
        </a>
      </ArticleEnd>
    </>
  );
}

type Adjacent = { path: string; title: string };
const pagerLink = `flex min-h-18.5 items-center gap-3.5 rounded-xl border border-line bg-panel px-4 py-3.25
  text-[13.5px]/[1.45] text-fg-subtle pointer-fine:hover:border-accent/50 pointer-fine:hover:text-fg`;
const pagerTitle = "mt-px block text-[15.5px] font-semibold text-fg";

function Pager({ previous, next }: { previous: Adjacent; next?: Adjacent }) {
  return (
    <nav
      className="pager mt-2 grid grid-cols-2 gap-3 max-md:grid-cols-1 max-md:gap-2.5"
      aria-label="Adjacent guides"
    >
      <Link to={previous.path} className={pagerLink}>
        <Icon name="chevron" size={18} className="rotate-180" />
        <span className="min-w-0 flex-1">
          Previous<strong className={pagerTitle}>{previous.title}</strong>
        </span>
      </Link>
      {next && (
        <Link to={next.path} className={`${pagerLink} text-right max-md:-order-1 max-md:text-left`}>
          <span className="min-w-0 flex-1">
            Next<strong className={pagerTitle}>{next.title}</strong>
          </span>
          <Icon name="chevron" size={18} />
        </Link>
      )}
    </nav>
  );
}
