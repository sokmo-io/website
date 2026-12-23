import type { ReactNode, ComponentProps } from "react";
import { Link } from "react-router";
import { pages } from "~/docs/library";
import { Code } from "~/components/code";
import { Icon } from "~/components/icons";
import { image } from "~/images";
import { breadcrumbs, canonical, organization, pageMeta } from "~/seo";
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
      <strong>
        <Icon name={warning ? "warning" : "info"} />
        {warning ? "Warning" : "Note"}
      </strong>
      {children}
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
  const { title, description, Content, slug } = pages[index];
  const previous = pages[index - 1] ?? { title: "All guides", path: "/docs" };
  const next = pages[index + 1];
  return (
    <>
      <article key={slug}>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
        <Content components={{ pre: Code, Callout, Screenshot, a: Anchor, table: Table }} />
      </article>
      <a
        className="text-link mt-10"
        href={`https://github.com/sokmo-io/website/edit/main/app/docs/content/${slug}.mdx`}
      >
        Edit this page on GitHub
      </a>
      <nav className="pager" aria-label="Adjacent guides">
        <Link to={previous.path}>
          Previous<strong>{previous.title}</strong>
        </Link>
        {next && (
          <Link to={next.path}>
            Next<strong>{next.title}</strong>
          </Link>
        )}
      </nav>
    </>
  );
}
