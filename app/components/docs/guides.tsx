import { useRef, useState, type RefObject } from "react";
import { Link, NavLink, useParams } from "react-router";
import { Button } from "~/components/button";
import { groups } from "~/docs/library";
import { createTitleSearch } from "~/docs/search";
import { repo } from "~/seo";
import { Github, Icon } from "../icons";
import { BottomSheet } from "./dialog";
import { Marked, useOpenSearch } from "./search";

const guideLink = `flex items-center gap-2.5 rounded-lg py-1.5 pr-2.5 leading-[1.35]
  focus-visible:-outline-offset-2 aria-[current]:bg-accent/11 aria-[current]:font-[560]
  not-aria-[current]:pointer-fine:hover:bg-fg/7 not-aria-[current]:pointer-fine:hover:text-fg`;
const guide = `${guideLink} text-fg-muted aria-[current]:text-accent`;
const sheetLink = `${guide} min-h-11`;
const menuLink =
  "flex min-h-12 items-center justify-center gap-2.25 rounded-[11px] text-[15px] font-[560] inset-ring inset-ring-line-strong";

/** All guides in their groups. */
export function Guides({ label, sheet = false }: { label: string; sheet?: boolean }) {
  const link = sheet ? sheetLink : `${guide} min-h-8.5`;
  const { slug } = useParams();
  return (
    <nav
      className={`grid content-start gap-5.5 font-medium text-fg-muted ${sheet ? "text-[15.5px]" : "text-[14.5px]"}`}
      aria-label={label}
    >
      <Link to="/docs" className={`${link} pl-2.5 font-[560]`} aria-current={slug ? undefined : "page"}>
        <Icon name="grid" size={17} />
        All guides
      </Link>
      {groups.map((group) => (
        <div key={group.id} className="grid gap-px">
          <strong
            className={`flex items-center gap-2.5 px-2.5 pb-1.75 font-[620] text-fg ${sheet ? "text-[14px]" : "text-[13.5px]"}`}
          >
            <Icon className="text-fg-subtle" name={group.icon} size={17} />
            {group.section}
          </strong>
          {group.pages.map((page) => (
            <NavLink className={`${link} pl-9.25`} key={page.slug} to={page.path}>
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
    <nav
      className="grid content-start gap-2.5 text-[15.5px] font-medium text-fg-muted"
      aria-label="Guides that were found"
    >
      <p className="sr-only" role="status">
        {found.length
          ? `${found.length} ${found.length === 1 ? "guide" : "guides"}`
          : "No guide has this name"}
      </p>
      {found.map(({ page, headings }) => (
        <div key={page.slug} className="grid gap-px">
          <Link
            className={`${guideLink} min-h-11 pl-2.5 font-[560] text-fg`}
            to={page.path}
            aria-current={page.slug === slug ? "page" : undefined}
          >
            <Icon className="text-fg-subtle" name="book" size={17} />
            <span>
              <Marked text={page.title} query={asked} />
            </span>
          </Link>
          {headings.map((heading) => (
            <Link className={`${sheetLink} pl-9.25`} key={heading.id} to={`${page.path}#${heading.id}`}>
              <span>
                <Marked text={heading.label} query={asked} />
              </span>
            </Link>
          ))}
        </div>
      ))}
      <div className="grid justify-items-start gap-3 px-2.5 pt-2.5 text-fg-muted">
        {!found.length && <p>No guide has this name.</p>}
        <Button onClick={onSearchText}>
          <Icon name="search" size={16} />
          Search the text of all guides
        </Button>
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
        <div className="relative flex-none border-b border-line px-4 pt-0.5 pb-3.5" role="search">
          <Icon
            name="search"
            size={18}
            className="pointer-events-none absolute inset-s-7.5 top-3.75 text-fg-subtle"
          />
          <input
            ref={input}
            className="h-11 w-full appearance-none rounded-[11px] bg-fg/7 pr-11 pl-10.5 text-[16px] inset-ring inset-ring-line-strong
              placeholder:text-fg-subtle focus:outline-2 focus:-outline-offset-1 focus:outline-accent [&::-webkit-search-cancel-button]:hidden"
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
            <button
              type="button"
              className="absolute inset-e-4 top-0.5 grid size-11 place-items-center text-fg-muted"
              aria-label="Clear"
              onClick={clear}
            >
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
          <Guides sheet label="Documentation menu" />
          <div className="mt-5 grid grid-cols-2 gap-2.5 px-1">
            <Link className={menuLink} to="/">
              <Icon name="panel" size={18} />
              About Sokmo
            </Link>
            <a className={menuLink} href={repo}>
              <Github />
              GitHub
            </a>
          </div>
        </>
      )}
    </BottomSheet>
  );
}
