import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router";
import { pages } from "~/docs/library";
import { Code } from "~/components/code";
import { Icon } from "~/components/icons";
import { image } from "~/images";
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

function Callout({ type = "note", children }: { type?: "note" | "warning"; children: ReactNode }) {
  const warning = type === "warning";
  return (
    <div role="note" className={"callout " + type}>
      <Icon name={warning ? "warning" : "info"} size={19} />
      <div>
        <strong>{warning ? "Warning" : "Note"}</strong>
        {children}
      </div>
    </div>
  );
}

/** A panel screenshot from public/images/docs, with a closer crop for phones. Sizes are the largest file's pixels. */
function Screenshot({
  name,
  alt,
  size: [width, height],
  phone: [phoneWidth, phoneHeight],
}: {
  name: string;
  alt: string;
  size: [number, number];
  phone: [number, number];
}) {
  const path = "docs/" + name;
  const set = (base: string, full: number) => `${image(`${base}-${full / 2}.webp`)} ${full / 2}w, ${image(`${base}-${full}.webp`)} ${full}w`;
  return (
    <picture className="screenshot">
      <source
        media="(max-width: 700px)"
        srcSet={set(path + "-phone", phoneWidth)}
        sizes="93vw"
        width={phoneWidth}
        height={phoneHeight}
      />
      <img
        src={image(`${path}-${width}.webp`)}
        srcSet={set(path, width)}
        sizes={`(max-width: 700px) 93vw, ${Math.min(width / 2, 690)}px`}
        width={width / 2}
        height={height / 2}
        loading="lazy"
        decoding="async"
        alt={alt}
      />
    </picture>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-scroll" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link to={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function Steps({ start = 1, ...props }: ComponentProps<"ol">) {
  return <ol start={start} {...props} style={{ "--before": Number(start) - 1 } as React.CSSProperties} />;
}

/** A heading with a link to itself, to send to somebody. */
function heading(Level: "h2" | "h3") {
  return function Heading({ id, children }: ComponentProps<"h2">) {
    return (
      <Level id={id}>
        {children}
        <a className="heading-link" href={"#" + id} aria-label="Link to this section">
          <Icon name="hash" size={16} />
        </a>
      </Level>
    );
  };
}

const components = {
  pre: Code,
  Callout,
  Screenshot,
  a: Anchor,
  table: Table,
  ol: Steps,
  h2: heading("h2"),
  h3: heading("h3"),
};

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
