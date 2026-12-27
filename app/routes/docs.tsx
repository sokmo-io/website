import { useEffect, useRef } from "react";
import { Link, Outlet, useParams } from "react-router";
import { BottomSheet, openSheet } from "~/components/docs/dialog";
import { GuideMenu, Guides } from "~/components/docs/guides";
import { SearchButton, SearchProvider, Shortcut } from "~/components/docs/search";
import { TableOfContents, useCurrentHeading } from "~/components/docs/toc";
import { ThemeSwitch } from "~/components/header";
import { Brand, Github, Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { pages } from "~/docs/library";
import { repo } from "~/seo";
import "./docs.css";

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
      <header ref={header} className="top docs-top">
        <div className="docs-wide docs-head">
          <Brand />
          <Link to="/docs" className="docs-name">
            Docs
          </Link>
          <SearchButton className="search-field">
            <span>Search the docs</span>
            <Shortcut />
          </SearchButton>
          <ThemeSwitch />
          <a href={repo} className="docs-github" aria-label="Sokmo on GitHub">
            <Github />
            <span>GitHub</span>
          </a>
          <Link to="/get-started" className="button primary small">
            Get started
          </Link>
        </div>
        <div className="docs-bar">
          <div className="docs-wide">
            <button type="button" className="docs-bar-menu" aria-haspopup="dialog" onClick={() => openSheet(menu)}>
              <Icon name="list" size={18} />
              <span className="sr-only">Open the list of guides. You are at: </span>
              {page && <span className="docs-bar-section">{page.section}</span>}
              {page && <Icon name="chevron" size={14} />}
              <strong>{page?.title ?? "All guides"}</strong>
            </button>
            {headings.length > 0 && (
              <button
                type="button"
                className="docs-bar-toc"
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
      <div className={page ? "docs-wide docs-layout" : "docs-wide docs-layout docs-start"}>
        <aside aria-label="Guide list">
          <Guides label="Documentation" />
        </aside>
        <main id="main">
          <Outlet />
        </main>
        {page && (
          <div className="docs-side">
            {headings.length > 0 && (
              <>
                <strong>On this page</strong>
                <TableOfContents headings={headings} current={current} label="On this page" />
              </>
            )}
            <a href="#main" className="to-top">
              <Icon name="up" size={16} />
              Back to top
            </a>
          </div>
        )}
      </div>
      <GuideMenu ref={menu} />
      <BottomSheet ref={contents} title="On this page">
        <TableOfContents headings={headings} current={current} label="On this page, compact" />
      </BottomSheet>
      <Footer />
    </SearchProvider>
  );
}
