import { useEffect, useState } from "react";

export interface Heading {
  id: string;
  label: string;
  level: string;
}

/** The heading that the reader is at: the last one that has passed the bar at the top. */
export function useCurrentHeading(headings: Heading[]) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd =
        window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      // At the top, the first heading is the next thing to read.
      let passed = headings[0]?.id ?? "";
      for (const { id } of headings) {
        const heading = document.getElementById(id);
        if (!heading) continue;
        const line = atEnd ? window.innerHeight : parseFloat(getComputedStyle(heading).scrollMarginTop) + 24;
        if (heading.getBoundingClientRect().top <= line) passed = id;
      }
      setCurrent(passed);
    }
    const later = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", later, { passive: true });
    window.addEventListener("resize", later);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", later);
      window.removeEventListener("resize", later);
    };
  }, [headings]);
  return current;
}

export const sidebar = `sticky top-(--anchor-offset) max-h-[calc(100dvh-var(--anchor-offset)-16px)]
  self-start overflow-y-auto overscroll-contain pb-8 scrollbar-none
  mask-[linear-gradient(#000_calc(100%-32px),transparent)]`;

interface ContentsProps {
  headings: Heading[];
  current: string;
  label: string;
}

export function ContentsSidebar({ children, ...props }: ContentsProps & { children?: React.ReactNode }) {
  return (
    <div className={`${sidebar} pt-1.5 text-[14px] max-docs:hidden`}>
      {props.headings.length > 0 && (
        <>
          <strong className="mb-3 block text-[13.5px] font-[620]">{props.label}</strong>
          <TableOfContents {...props} placement="sidebar" />
        </>
      )}
      {children}
    </div>
  );
}

const places = {
  sidebar: {
    list: "gap-0 border-l border-line text-[14px]",
    link: "-ml-px block border-l border-transparent py-1.25 pl-4 aria-[current]:border-accent aria-[current]:text-accent",
    inner: "pl-7.5",
  },
  sheet: {
    list: "gap-0 text-[15.5px]",
    link: "block rounded-[9px] px-3 py-2.75 aria-[current]:bg-accent/11 aria-[current]:text-accent",
    inner: "pl-7",
  },
  /* Beside the page when it is wide, and in columns above it when not. Only beside it does the place change. */
  page: {
    list: "-ml-3 grid-cols-2 gap-0.5 self-start text-[14.5px] md:max-lg:grid-cols-4 lg:sticky lg:top-(--anchor-offset) lg:grid-cols-1",
    link: "flex min-h-11 items-center rounded-[9px] px-3 not-aria-[current]:hover:bg-fg/7 lg:min-h-9 lg:aria-[current]:bg-accent/11 lg:aria-[current]:text-accent max-lg:aria-[current]:font-medium",
    inner: "pl-7",
  },
};

export function TableOfContents({
  headings,
  current,
  label,
  placement,
}: ContentsProps & { placement: keyof typeof places }) {
  const { list, link, inner } = places[placement];
  return (
    <nav className={`grid content-start font-medium text-fg-muted ${list}`} aria-label={label}>
      {headings.map((heading) => (
        <a
          key={heading.id}
          className={`leading-[1.4] focus-visible:-outline-offset-2 aria-[current]:font-[560] ${link} ${heading.level === "h3" ? inner : ""}`}
          href={"#" + heading.id}
          aria-current={heading.id === current ? "location" : undefined}
        >
          {heading.label}
        </a>
      ))}
    </nav>
  );
}
