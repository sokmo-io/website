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

const link =
  "block min-h-0 leading-[1.4] focus-visible:-outline-offset-2 aria-[current]:text-accent aria-[current]:font-[560]";

export function TableOfContents({
  headings,
  current,
  label,
  placement,
}: ContentsProps & { placement?: "sidebar" | "sheet" }) {
  const sheet = placement === "sheet";
  const layout = sheet ? "text-[15.5px]" : "border-l border-line text-[14px]";
  const item = sheet
    ? "rounded-[9px] px-3 py-2.75 [&.h3]:pl-7 aria-[current]:bg-accent/11"
    : "-ml-px border-l border-transparent py-1.25 pl-4 [&.h3]:pl-7.5 aria-[current]:border-accent";
  return (
    <nav className={placement ? `grid content-start gap-0 ${layout}` : "toc"} aria-label={label}>
      {headings.map((heading) => (
        <a
          key={heading.id}
          className={placement ? `${heading.level} ${link} ${item}` : heading.level}
          href={"#" + heading.id}
          aria-current={heading.id === current ? "location" : undefined}
        >
          {heading.label}
        </a>
      ))}
    </nav>
  );
}
