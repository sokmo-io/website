import { useEffect, useRef } from "react";
import { Link, Outlet, useParams } from "react-router";
import { BottomSheet, openSheet } from "~/components/docs/dialog";
import { GuideMenu, Guides } from "~/components/docs/guides";
import { mainText } from "~/components/docs/mdx";
import { SearchButton, SearchProvider } from "~/components/docs/search";
import { ContentsSidebar, sidebar, TableOfContents, useCurrentHeading } from "~/components/docs/toc";
import { ThemeSwitch } from "~/components/header";
import { Brand, Github, Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { pages } from "~/docs/library";
import { repo } from "~/seo";

const wide = "mx-auto w-[min(1400px,100%-64px)] max-md:w-[calc(100%-40px)]";
const barButton = "flex h-11.5 min-w-0 items-center gap-1.75 text-fg-subtle";

function DocsNavigation() {
  return (
    <div
      className={`${wide} flex h-(--bar-height) items-center gap-3.5 max-md:gap-2.5
          [&>.brand]:w-26 max-md:[&>.brand]:w-24.5 max-[23.75rem]:[&>.theme-switch]:-mr-2.75`}
    >
      <Brand />
      <Link
        to="/docs"
        className="inline-flex h-6 flex-none items-center rounded-[7px] bg-fg/7 px-2.25 text-[13px] font-[560] text-fg-muted"
      >
        Docs
      </Link>
      <SearchButton placement="header">Search the docs</SearchButton>
      <ThemeSwitch />
      <a
        href={repo}
        className="inline-flex min-h-10 items-center gap-2 px-2 text-[14.5px] font-medium text-fg-muted pointer-fine:hover:text-fg
            max-md:-mr-2.75 max-md:min-h-11 max-md:w-11 max-md:justify-center max-md:p-0 max-md:text-fg max-[23.75rem]:hidden"
        aria-label="Sokmo on GitHub"
      >
        <Github />
        <span className="max-md:hidden">GitHub</span>
      </a>
      <Link to="/get-started" className="button primary small min-h-9.5 px-3.75 text-[14.5px] max-md:hidden">
        Get started
      </Link>
    </div>
  );
}

const noHeadings: never[] = [];

export default function Docs() {
  const { slug } = useParams();
  const page = pages.find((one) => one.slug === slug);
  const headings = page?.headings ?? noHeadings;
  const current = useCurrentHeading(headings);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const contents = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => header.current!.classList.toggle("scrolled", window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <SearchProvider>
      <header ref={header} className="top docs-top border-b-line">
        <DocsNavigation />
        <div className="border-t border-line text-[14px] docs:hidden">
          <div className={`${wide} flex h-11.5 items-center justify-between gap-3.5`}>
            <button
              type="button"
              className={barButton}
              aria-haspopup="dialog"
              onClick={() => openSheet(menu)}
            >
              <Icon className="mr-1.25 text-fg" name="list" size={18} />
              <span className="sr-only">Open the list of guides. You are at: </span>
              {page && <span className="whitespace-nowrap max-[30.0625rem]:hidden">{page.section}</span>}
              {page && <Icon className="max-[30.0625rem]:hidden" name="chevron" size={14} />}
              <strong className="min-w-0 truncate font-[580] text-fg">{page?.title ?? "All guides"}</strong>
            </button>
            {headings.length > 0 && (
              <button
                type="button"
                className={`${barButton} flex-none`}
                aria-haspopup="dialog"
                onClick={() => openSheet(contents)}
              >
                On this page
                <Icon name="down" size={15} />
              </button>
            )}
          </div>
        </div>
      </header>
      <div
        className={`${wide} grid justify-between gap-x-[clamp(36px,5vw,84px)] pt-10 pb-24
        max-docs:grid-cols-[minmax(0,760px)] max-docs:justify-center max-docs:pt-7.5 max-docs:pb-18
        max-md:pt-6 max-md:pb-14
        ${page ? "grid-cols-[248px_minmax(0,720px)_212px]" : "grid-cols-[248px_minmax(0,1fr)]"}`}
      >
        <aside className={`${sidebar} max-docs:hidden`} aria-label="Guide list">
          <Guides label="Documentation" />
        </aside>
        <main id="main" className={mainText}>
          <Outlet />
        </main>
        {page && (
          <ContentsSidebar headings={headings} current={current} label="On this page">
            <a
              href="#main"
              className="mt-4.5 flex items-center gap-2 border-t border-line pt-4 text-[13.5px] text-fg-subtle pointer-fine:hover:text-fg"
            >
              <Icon name="up" size={16} />
              Back to top
            </a>
          </ContentsSidebar>
        )}
      </div>
      <GuideMenu ref={menu} />
      <BottomSheet ref={contents} title="On this page">
        <TableOfContents
          headings={headings}
          current={current}
          label="On this page, compact"
          placement="sheet"
        />
      </BottomSheet>
      <Footer />
    </SearchProvider>
  );
}
