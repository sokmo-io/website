import { useRef, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BottomSheet, openSheet } from "~/components/docs/dialog";
import { components } from "~/components/docs/mdx";
import { SearchButton, SearchProvider, Shortcut } from "~/components/docs/search";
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

function Policies({ label }: { label: string }) {
  return (
    <nav className="paper-list" aria-label={label}>
      {policies.map((one) => (
        <NavLink key={one.path} to={one.path}>
          <Icon name={one.icon} size={17} />
          {one.title}
        </NavLink>
      ))}
      <a href={repo + "/blob/main/LICENSE"}>
        <Icon name="book" size={17} />
        Licence
        <Icon name="external" size={14} />
      </a>
    </nav>
  );
}

const starts = policies.map(({ path, title }) => ({ path, title, section: "Legal" }));

const parts = { ...components, InShort, Actions };

const day = (date: string, language: string) =>
  new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export default function Policy() {
  const page = find(useLocation().pathname);
  const { title, description, updated, headings, Content, path, file } = page;
  const current = useCurrentHeading(headings);
  const ms = page === malay;
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <SearchProvider starts={starts}>
      <Header />
      <div className="docs-wide docs-layout paper">
        <aside>
          <SearchButton className="search-field">
            <span>Search</span>
            <Shortcut />
          </SearchButton>
          <strong>Legal</strong>
          <Policies label="Policies" />
          <button type="button" className="paper-pick" aria-haspopup="dialog" onClick={() => openSheet(menu)}>
            <Icon name={page.icon} size={18} />
            <span className="sr-only">Open the list of policies. You are at: </span>
            <strong>{ms ? "Privacy" : title}</strong>
            <span aria-hidden="true">
              {policies.length} pages
              <Icon name="down" size={16} />
            </span>
          </button>
        </aside>
        <main id="main" lang={ms ? "ms" : undefined}>
          <article key={path} data-page={path.split("/")[1]}>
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
      <BottomSheet ref={menu} title="Legal">
        <Policies label="Policies, compact" />
      </BottomSheet>
      <Footer />
    </SearchProvider>
  );
}
