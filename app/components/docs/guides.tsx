import { useRef, useState, type RefObject } from "react";
import { Link, NavLink, useParams } from "react-router";
import { groups } from "~/docs/library";
import { createTitleSearch } from "~/docs/search";
import { repo } from "~/seo";
import { Github, Icon } from "../icons";
import { BottomSheet } from "./dialog";
import { Marked, useOpenSearch } from "./search";

/** All guides in their groups. */
export function Guides({ label }: { label: string }) {
  const { slug } = useParams();
  return (
    <nav className="guide-list" aria-label={label}>
      <Link to="/docs" className="guide-home" aria-current={slug ? undefined : "page"}>
        <Icon name="grid" size={17} />
        All guides
      </Link>
      {groups.map((group) => (
        <div key={group.id}>
          <strong>
            <Icon name={group.icon} size={17} />
            {group.section}
          </strong>
          {group.pages.map((page) => (
            <NavLink key={page.slug} to={page.path}>
              {page.title}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}

const findTitles = createTitleSearch(groups.flatMap((group) => group.pages));

/** The guides with this name, and the headings with this name below their guide. */
function Found({ asked, onSearchText }: { asked: string; onSearchText: () => void }) {
  const found = findTitles(asked);
  const { slug } = useParams();
  return (
    <nav className="guide-list" aria-label="Guides that were found">
      <p className="sr-only" role="status">
        {found.length ? `${found.length} ${found.length === 1 ? "guide" : "guides"}` : "No guide has this name"}
      </p>
      {found.map(({ page, headings }) => (
        <div key={page.slug} className="guide-found">
          <Link to={page.path} aria-current={page.slug === slug ? "page" : undefined}>
            <Icon name="book" size={17} />
            <span>
              <Marked text={page.title} query={asked} />
            </span>
          </Link>
          {headings.map((heading) => (
            <Link key={heading.id} to={`${page.path}#${heading.id}`}>
              <span>
                <Marked text={heading.label} query={asked} />
              </span>
            </Link>
          ))}
        </div>
      ))}
      <div className="guide-more">
        {!found.length && <p>No guide has this name.</p>}
        <button type="button" className="button" onClick={onSearchText}>
          <Icon name="search" size={16} />
          Search the text of all guides
        </button>
      </div>
    </nav>
  );
}

/** The menu of the docs on phones and tablets. */
export function GuideMenu({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [typed, setTyped] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const openSearch = useOpenSearch();
  const asked = typed.trim();

  function clear() {
    setTyped("");
    input.current?.focus();
  }

  return (
    <BottomSheet
      ref={ref}
      title="Documentation"
      onClose={() => setTyped("")}
      top={
        <div className="menu-search" role="search">
          <Icon name="search" size={18} />
          <input
            ref={input}
            type="search"
            value={typed}
            placeholder="Find a guide"
            aria-label="Find a guide"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            onChange={(event) => {
              setTyped(event.target.value);
              ref.current!.querySelector(".docs-sheet-scroll")!.scrollTo(0, 0);
            }}
            onKeyDown={(event) => {
              // The first Escape clears the field, the next one closes the menu.
              if (event.key !== "Escape" || !typed || event.nativeEvent.isComposing) return;
              event.preventDefault();
              clear();
            }}
          />
          {typed && (
            <button type="button" aria-label="Clear" onClick={clear}>
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
      }
    >
      {asked ? (
        <Found
          asked={asked}
          onSearchText={() => {
            ref.current!.close();
            openSearch(asked);
          }}
        />
      ) : (
        <>
          <Guides label="Documentation menu" />
          <div className="docs-sheet-links">
            <Link to="/">
              <Icon name="panel" size={18} />
              About Sokmo
            </Link>
            <a href={repo}>
              <Github />
              GitHub
            </a>
          </div>
        </>
      )}
    </BottomSheet>
  );
}
