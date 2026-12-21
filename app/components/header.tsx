import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Brand, Github, Icon } from "./icons";
import { repo, roadmap } from "~/seo";

function Sheet({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  useEffect(() => {
    const dialog = ref.current!;
    const desktop = matchMedia("(min-width: 901px)");
    const close = () => dialog.close();
    close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [location]);

  return (
    <>
      <button
        type="button"
        className="sheet-trigger"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={(event) => {
          // Safari doesn't focus a tapped button. Give showModal a focus return target.
          event.currentTarget.focus({ preventScroll: true });
          const dialog = ref.current!;
          dialog.showModal();
          const nav = dialog.querySelector("nav");
          const active = nav?.querySelector<HTMLElement>("a[aria-current]");
          if (nav && active) nav.scrollTop = active.offsetTop - (nav.clientHeight - active.offsetHeight) / 2;
        }}
      >
        <Icon name="menu" size={22} />
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a"))
            event.currentTarget.close();
        }}
      >
        <div className="sheet-body">
          <div className="sheet-head">
            <Brand />
            <button type="button" aria-label="Close menu" onClick={() => ref.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          {children}
          <div className="sheet-actions">
            <NavLink className="button primary" to="/get-started">
              Get started
            </NavLink>
            <a className="button" href={repo}>
              <Github /> GitHub
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

const sections = [
  ["features", "Features"],
  ["deploy", "Deploys"],
  ["security", "Security"],
  ["faq", "FAQ"],
];

export function Header({ sidebar }: { sidebar?: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const bar = header.current!;
    const update = () => bar.classList.toggle("scrolled", window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !window.IntersectionObserver) return;
    // Observe a narrow band below the sticky bar, without measuring sections on scroll.
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const top = header.current!.offsetHeight + 24;
      observer = new IntersectionObserver(
        (entries) => {
          const section = entries.find((entry) => entry.isIntersecting);
          setCurrent(section?.target.id ?? "");
        },
        { rootMargin: `-${top}px 0px ${top + 1 - innerHeight}px 0px` },
      );
      for (const [id] of sections) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [pathname]);

  const links = (label: string) => (
    <nav aria-label={label}>
      {sections.map(([id, title]) => (
        <a key={id} href={"/#" + id} aria-current={id === current ? "location" : undefined}>
          {title}
        </a>
      ))}
      <Link to="/docs">Docs</Link>
      <a href={roadmap}>Roadmap</a>
    </nav>
  );

  return (
    <header ref={header} className={sidebar ? "top docs-top" : "top"}>
      <div className="wrap flex items-center justify-between">
        <Brand />
        {sidebar ? (
          <>
            <Link to="/docs" className="docs-name">
              Documentation
            </Link>
            <a href={repo} className="repo-link" aria-label="View Sokmo on GitHub">
              <Github />
              <span>GitHub</span>
            </a>
          </>
        ) : (
          <>
            {links("Main")}
            <a href={repo} className="repo-link header-gh" aria-label="Sokmo on GitHub">
              <Github />
            </a>
            <NavLink className="button primary small" to="/get-started">
              Get started
            </NavLink>
          </>
        )}
        <Sheet label={sidebar ? "Documentation menu" : "Main menu"}>{sidebar ?? links("Main menu")}</Sheet>
      </div>
    </header>
  );
}
