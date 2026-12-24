import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { components } from "~/components/docs/mdx";
import { TableOfContents, useCurrentHeading } from "~/components/docs/toc";
import { Header } from "~/components/header";
import { Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { malay, policies } from "~/policies/library";
import { breadcrumbs, canonical, pageMeta, repo } from "~/seo";
import type { Route } from "./+types/policy";
import "./docs.css";
import "./policy.css";

const find = (pathname: string) => {
  const path = pathname.replace(/\/$/, "");
  return [...policies, malay].find((one) => one.path === path) ?? policies[0];
};

export function meta({ location }: Route.MetaArgs) {
  const { path, title, description } = find(location.pathname);
  return [
    ...pageMeta(path, title + " · Sokmo", description, [
      breadcrumbs([
        ["Sokmo", "/"],
        [title, path],
      ]),
    ]),
    ...(path.startsWith("/privacy")
      ? [
          ["en", "/privacy"],
          ["ms", "/privacy/ms"],
        ].map(([hrefLang, to]) => ({ tagName: "link", rel: "alternate", hrefLang, href: canonical(to) }))
      : []),
  ];
}

function InShort({ title = "In short", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="in-short">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

function Actions() {
  return (
    <p className="policy-actions">
      <a className="button primary" href={repo + "/security/advisories/new"}>
        <Icon name="lock" size={18} />
        Report in private
      </a>
      <span>Opens a form on GitHub. Only you and the maintainers can read it. You need a GitHub account.</span>
    </p>
  );
}

const parts = { ...components, InShort, Actions };

const day = (date: string, language: string) =>
  new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export default function Policy() {
  const page = find(useLocation().pathname);
  const { title, description, updated, headings, Content, path, file } = page;
  const current = useCurrentHeading(headings);
  const ms = page === malay;
  return (
    <>
      <Header />
      <div className="docs-wide docs-layout paper">
        <aside>
          <nav className="paper-list" aria-label="Policies">
            <strong>Legal</strong>
            {policies.map((one) => (
              <NavLink key={one.path} to={one.path}>
                <Icon name={one.icon} size={17} />
                {one.name}
              </NavLink>
            ))}
            <a href={repo + "/blob/main/LICENSE"}>
              <Icon name="book" size={17} />
              Licence
              <Icon name="external" size={14} />
            </a>
          </nav>
        </aside>
        <main id="main" lang={ms ? "ms" : undefined}>
          <article key={path}>
            <header>
              <h1>{title}</h1>
              <p className="lede">{description}</p>
              <p className="paper-facts">
                <span>
                  {ms ? "Kemas kini terakhir: " : "Last updated "}
                  <time dateTime={updated}>{day(updated, ms ? "ms" : "en-GB")}</time>
                </span>
                {path.startsWith("/privacy") && (
                  <Link to={ms ? "/privacy" : "/privacy/ms"} lang={ms ? "en" : "ms"} hrefLang={ms ? "en" : "ms"}>
                    {ms ? "Read in English" : "Baca dalam bahasa Melayu"}
                  </Link>
                )}
              </p>
            </header>
            <Content components={parts} />
          </article>
          <footer className="article-end">
            <p>
              <span>{ms ? "Ada yang tidak jelas?" : "Something unclear?"}</span>
              <a href={repo + "/discussions"}>
                <Icon name="help" size={16} />
                {ms ? "Tanya kami" : "Ask us"}
              </a>
              <a href={"https://github.com/sokmo-io/website/commits/main/app/policies/" + file}>
                <Icon name="diary" size={16} />
                {ms ? "Versi lama" : "Older versions"}
              </a>
            </p>
          </footer>
        </main>
        <div className="docs-side">
          <strong>{ms ? "Di halaman ini" : "On this page"}</strong>
          <TableOfContents headings={headings} current={current} label={ms ? "Di halaman ini" : "On this page"} />
        </div>
      </div>
      <Footer />
    </>
  );
}
