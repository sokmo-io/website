import { useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Button } from "~/components/button";
import { BottomSheet, openSheet } from "~/components/docs/dialog";
import { ArticleEnd, articleLink, lede, mainText, pageTitle, policyComponents } from "~/components/docs/mdx";
import { SearchButton, SearchProvider } from "~/components/docs/search";
import { ContentsSidebar, sidebar, useCurrentHeading } from "~/components/docs/toc";
import { Header } from "~/components/header";
import { Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { malay, policies } from "~/policies/library";
import { breadcrumbs, canonical, pageMeta, repo } from "~/seo";
import type { Route } from "./+types/policy";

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

function Actions() {
  return (
    <p className="my-[1.1em] flex flex-wrap items-center gap-x-5 gap-y-3 text-[14.5px]/normal text-prose">
      <Button primary className="max-md:w-full" to={repo + "/security/advisories/new"}>
        <Icon name="lock" size={18} />
        Report in private
      </Button>
      <span className="flex-[1_1_240px] text-fg-subtle">
        Opens a form on GitHub. Only you and the maintainers can read it. You need a GitHub account.
      </span>
    </p>
  );
}

function Policies({ label, sheet = false }: { label: string; sheet?: boolean }) {
  const link = `flex items-center gap-2.75 rounded-[9px] aria-[current]:bg-accent/11 aria-[current]:font-[560]
    aria-[current]:text-accent not-aria-[current]:pointer-fine:hover:bg-fg/7
    ${sheet ? "min-h-12 px-3" : "min-h-9.5 px-2.5"}`;
  return (
    <nav
      className={`grid content-start gap-0.5 font-medium text-fg-muted ${sheet ? "text-[16px]" : "text-[14.5px] max-docs:hidden"}`}
      aria-label={label}
    >
      {policies.map((one) => (
        <NavLink className={link} key={one.path} to={one.path}>
          <Icon name={one.icon} size={17} />
          {one.title}
        </NavLink>
      ))}
      <a className={link} href={repo + "/blob/main/LICENSE"}>
        <Icon name="book" size={17} />
        Licence
        <Icon className="ml-auto text-fg-subtle" name="external" size={14} />
      </a>
    </nav>
  );
}

const starts = policies.map(({ path, title }) => ({ path, title, section: "Legal" }));

const parts = { ...policyComponents, Actions };

const day = (date: string, language: string) =>
  new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

function PolicyDetails({ page }: { page: ReturnType<typeof find> }) {
  const { path, updated } = page;
  const ms = page === malay;
  return (
    <p className="mt-4.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[14.5px]/normal text-fg-subtle">
      <span>
        {ms ? "Kemas kini terakhir: " : "Last updated "}
        <time dateTime={updated}>{day(updated, ms ? "ms" : "en-GB")}</time>
      </span>
      {path.startsWith("/privacy") && (
        <Link
          className={`${articleLink} max-md:inline-flex max-md:min-h-11 max-md:items-center`}
          to={ms ? "/privacy" : "/privacy/ms"}
          lang={ms ? "en" : "ms"}
          hrefLang={ms ? "en" : "ms"}
        >
          {ms ? "Read in English" : "Baca dalam bahasa Melayu"}
        </Link>
      )}
    </p>
  );
}

export default function Policy() {
  const page = find(useLocation().pathname);
  const { title, description, headings, Content, path, file } = page;
  const current = useCurrentHeading(headings);
  const ms = page === malay;
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <SearchProvider legal={starts}>
      <Header />
      <div
        className="wrap grid grid-cols-[190px_minmax(0,680px)_190px] justify-between gap-x-[clamp(36px,5vw,84px)] pt-12 pb-24
          max-docs:grid-cols-[minmax(0,720px)] max-docs:justify-center max-docs:pt-7 max-docs:pb-18"
      >
        <aside
          className={`${sidebar} max-docs:static max-docs:mb-6.5 max-docs:flex max-docs:max-h-none
            max-docs:gap-2.5 max-docs:mask-none max-docs:p-0`}
        >
          <SearchButton placement="policy">Search</SearchButton>
          <strong className="block px-2.5 pb-2.5 text-[13.5px] font-[620] text-fg max-docs:hidden">
            Legal
          </strong>
          <Policies label="Policies" />
          <button
            type="button"
            className="flex min-h-12 min-w-0 flex-1 items-center gap-2.75 rounded-xl bg-panel px-3.75 text-[15.5px] inset-ring inset-ring-line docs:hidden"
            aria-haspopup="dialog"
            onClick={() => openSheet(menu)}
          >
            <Icon className="text-accent" name={page.icon} size={18} />
            <span className="sr-only">Open the list of policies. You are at: </span>
            <strong className="font-[580]">{ms ? "Privacy" : title}</strong>
            <span
              className="ml-auto flex items-center gap-1.75 text-[14px] text-fg-subtle"
              aria-hidden="true"
            >
              {policies.length} pages
              <Icon name="down" size={16} />
            </span>
          </button>
        </aside>
        <main id="main" className={mainText} lang={ms ? "ms" : undefined}>
          <article key={path} data-page={path.split("/")[1]}>
            <header>
              <h1 className={pageTitle}>{title}</h1>
              <p className={lede}>{description}</p>
              <PolicyDetails page={page} />
            </header>
            <Content components={parts} />
          </article>
          <ArticleEnd>
            <span>{ms ? "Ada yang tidak jelas?" : "Something unclear?"}</span>
            <a href={repo + "/discussions"}>
              <Icon name="help" size={16} />
              {ms ? "Tanya kami" : "Ask us"}
            </a>
            <a href={"https://github.com/sokmo-io/website/commits/main/app/policies/" + file}>
              <Icon name="diary" size={16} />
              {ms ? "Versi lama" : "Older versions"}
            </a>
          </ArticleEnd>
        </main>
        <ContentsSidebar
          headings={headings}
          current={current}
          label={ms ? "Di halaman ini" : "On this page"}
        />
      </div>
      <BottomSheet ref={menu} title="Legal">
        <Policies sheet label="Policies, compact" />
      </BottomSheet>
      <Footer />
    </SearchProvider>
  );
}
