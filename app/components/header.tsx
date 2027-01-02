import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { repo } from "~/seo";
import { Button } from "./button";
import { Brand, Github } from "./icons";
import { Menu, sections } from "./menu";
import { ThemeSwitch } from "./theme-switch";

/** The bar that stays at the top. A blur behind it costs a phone work on every frame, so only wide pages have one. */
export function TopBar({
  ref,
  lined,
  children,
}: {
  ref?: Ref<HTMLElement>;
  lined?: boolean;
  children: ReactNode;
}) {
  return (
    <header
      ref={ref}
      className={`sticky top-0 z-4 border-b bg-canvas lg:bg-canvas/86 lg:backdrop-blur-lg ${lined ? "border-line" : "border-transparent data-scrolled:border-line"}`}
    >
      {children}
    </header>
  );
}

// A highlight answers at once and leaves slowly.
const link =
  "inline-flex min-h-11 items-center transition-colors duration-160 ease-out hover:text-fg hover:duration-0 aria-[current]:text-accent";

export function Header() {
  const header = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const bar = header.current!;
    const update = () => bar.toggleAttribute("data-scrolled", window.scrollY > 0);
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

  return (
    <TopBar ref={header}>
      <div className="wrap relative flex h-(--bar-height) items-center justify-between gap-3 lg:gap-4.5">
        <Brand />
        {/* In the middle of the page, however wide the logo and the buttons beside it are. */}
        <nav
          aria-label="Main"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-[clamp(18px,2.5vw,36px)] text-[15px] font-medium whitespace-nowrap text-fg-muted max-lg:hidden"
        >
          {sections.map(([id, title]) => (
            <a
              key={id}
              href={"/#" + id}
              className={link}
              aria-current={id === current ? "location" : undefined}
            >
              {title}
            </a>
          ))}
          <Link to="/docs" className={link}>
            Docs
          </Link>
          <NavLink to="/changelog" className={link}>
            Changelog
          </NavLink>
        </nav>
        <ThemeSwitch className="ml-auto" />
        <a
          href={repo}
          className={`${link} -ml-4.5 w-11 justify-center text-fg-muted max-lg:hidden`}
          aria-label="Sokmo on GitHub"
        >
          <Github />
        </a>
        {/* The page and the menu have this button too, and two alike on one small screen say nothing more. */}
        <Button primary small to="/get-started" className="max-lg:hidden">
          Get started
        </Button>
        <Menu current={current} />
      </div>
    </TopBar>
  );
}
