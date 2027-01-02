import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router";
import { Code } from "~/components/code";
import { Icon, type IconName } from "~/components/icons";
import { image } from "~/images";

export const mainText = "min-w-0 text-[16.5px]/[1.72] wrap-anywhere max-md:text-base/[1.68]";
export const pageTitle = "text-[clamp(30px,3vw,40px)]/[1.12] font-[660] tracking-[-0.04em]";
export const lede = "mt-3 max-w-[62ch] text-lg/[1.55] text-fg-muted max-md:mt-2.25 max-md:text-[16.5px]";
export const articleLink = "font-[520] text-accent underline decoration-accent/45 underline-offset-4";
export const articleCode = "[&>.code:not(.code-named)]:my-[1.1em] [&>.code-named]:my-[1.3em]";

export function ArticleEnd({ children, links }: { children: ReactNode; links?: ReactNode }) {
  return (
    <footer className="mt-14 max-md:mt-10">
      <p
        className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line py-4 text-[14px] text-fg-subtle
        [&>span]:mr-auto max-md:[&>span]:w-full
        [&>a]:inline-flex [&>a]:min-h-8 [&>a]:items-center [&>a]:gap-1.75 [&>a]:font-[540] [&>a]:text-fg-muted
        [&>a]:pointer-fine:hover:text-fg max-md:[&>a]:min-h-10"
      >
        {children}
      </p>
      {links}
    </footer>
  );
}

const strong = "font-[620] text-fg";

function Callout({ type = "note", children }: { type?: "note" | "warning"; children: ReactNode }) {
  const warning = type === "warning";
  return (
    <div
      role="note"
      className={`my-6 flex gap-3.25 rounded-xl border px-4.5 py-4 text-[15.5px]/[1.62]
        max-md:gap-2.75 max-md:px-3.75 max-md:py-3.5 max-md:text-[15px]
        ${warning ? "border-(--warn)/32 bg-(--warn)/7" : "border-accent/26 bg-accent/6"}`}
    >
      <Icon
        name={warning ? "warning" : "info"}
        size={19}
        className={`mt-0.75 ${warning ? "text-(--warn)" : "text-accent"}`}
      />
      <div className="min-w-0 [&>p]:mt-0.75 [&>p+p]:mt-2.25">
        <strong className={strong}>{warning ? "Warning" : "Note"}</strong>
        {children}
      </div>
    </div>
  );
}

/** A panel screenshot from public/images/docs, with a closer crop for phones. Sizes are the largest file's pixels. */
function Screenshot({
  name,
  alt,
  size: [width, height],
  phone: [phoneWidth, phoneHeight],
}: {
  name: string;
  alt: string;
  size: [number, number];
  phone: [number, number];
}) {
  const path = "docs/" + name;
  const set = (base: string, full: number) =>
    `${image(`${base}-${full / 2}.webp`)} ${full / 2}w, ${image(`${base}-${full}.webp`)} ${full}w`;
  return (
    <picture>
      <source
        media="(max-width: 767px)"
        srcSet={set(path + "-phone", phoneWidth)}
        sizes="93vw"
        width={phoneWidth}
        height={phoneHeight}
      />
      <img
        className="my-6 block h-auto max-w-full rounded-xl shadow-[0_14px_34px_-18px_#0007] ring ring-line"
        src={image(`${path}-${width}.webp`)}
        srcSet={set(path, width)}
        sizes={`(max-width: 767px) 93vw, ${Math.min(width / 2, 690)}px`}
        width={width / 2}
        height={height / 2}
        loading="lazy"
        decoding="async"
        alt={alt}
      />
    </picture>
  );
}

const cell = "min-w-[13ch] px-4 py-2.75 align-top max-md:min-w-[9ch] max-md:px-2.5";

// On phones, a three-column policy table reads as a list.
const policyTable = `group/policy max-md:has-[th:nth-child(3)]:block
  max-md:has-[th:nth-child(3)]:[&>thead]:hidden
  max-md:has-[th:nth-child(3)]:[&>tbody]:block
  max-md:has-[th:nth-child(3)]:[&_tr]:block
  max-md:has-[th:nth-child(3)]:[&_tr]:px-4 max-md:has-[th:nth-child(3)]:[&_tr]:py-3.75
  max-md:has-[th:nth-child(3)]:[&_tr+tr]:border-t max-md:has-[th:nth-child(3)]:[&_tr+tr]:border-line`;

const policyCell = `max-md:group-has-[th:nth-child(3)]/policy:block
  max-md:group-has-[th:nth-child(3)]/policy:border-0 max-md:group-has-[th:nth-child(3)]/policy:p-0
  max-md:group-has-[th:nth-child(3)]/policy:first:text-fg max-md:group-has-[th:nth-child(3)]/policy:first:font-semibold
  max-md:group-has-[th:nth-child(3)]/policy:nth-2:my-1.25`;

const cellLabels = `max-md:before:text-fg-subtle
  max-md:in-[[data-page=privacy]:not(:lang(ms))]:nth-2:before:content-['Seen_by:_']
  max-md:in-[[data-page=privacy]:lang(ms)]:nth-2:before:content-['Dilihat_oleh:_']
  max-md:in-data-[page=data-rights]:nth-2:before:content-['Who_answers:_']
  max-md:in-data-[page=cookies]:nth-3:before:content-['Stays:_']`;

function Table({ policy, ...props }: ComponentProps<"table"> & { policy?: boolean }) {
  return (
    <div
      className="my-[1.4em] overflow-x-auto overscroll-x-contain rounded-xl border border-line"
      tabIndex={0}
    >
      <table
        {...props}
        className={`w-full text-left text-[15px]/[1.55] max-md:text-[14.5px] ${policy ? policyTable : ""}`}
      />
    </div>
  );
}

const states: [words: RegExp, icon: IconName][] = [
  [/^Works$/, "check"],
  [/^Coming /, "clock"],
  [/^(An idea for later|Not planned)$/, "minus"],
];

/** A cell that says whether something works gets an icon, so that the eye finds it. */
function Cell({ children, className = "", ...props }: ComponentProps<"td">) {
  const icon = typeof children === "string" && states.find(([words]) => words.test(children))?.[1];
  return (
    <td
      {...props}
      className={`${cell} border-t border-line text-prose first:[&>code]:whitespace-nowrap ${className}`}
    >
      {icon ? (
        <span className="flex gap-1.75 wrap-normal">
          <Icon
            name={icon}
            size={16}
            className={`mt-[0.22em] ${icon === "check" ? "text-accent" : "text-fg-subtle"}`}
          />
          {children}
        </span>
      ) : (
        children
      )}
    </td>
  );
}

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link to={href} className={articleLink} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} className={articleLink} {...props}>
      {children}
    </a>
  );
}

const block = "[article>&]:my-[1.1em]";
const listItems = {
  bullet: "my-[0.5em] pl-1",
  step: `relative my-[0.75em] pl-10.5 [counter-increment:step] max-md:pl-9.5
    before:absolute before:inset-s-0 before:top-px before:grid before:size-6.75 before:place-items-center
    before:rounded-full before:bg-accent/11 before:text-[13.5px]/none before:font-[640] before:text-accent before:content-[counter(step)]`,
  summary: `relative pl-7 text-[15.5px]/[1.6]
    before:absolute before:inset-s-0.5 before:top-[0.52em] before:h-1.75 before:w-3.25
    before:-rotate-45 before:border-b-2 before:border-l-2 before:border-accent`,
};

const ListKind = createContext<keyof typeof listItems>("bullet");

function ListItem(props: ComponentProps<"li">) {
  const kind = use(ListKind);
  return <li {...props} className={`text-prose marker:text-fg-subtle ${listItems[kind]}`} />;
}

function Bullets(props: ComponentProps<"ul">) {
  const summary = use(ListKind) === "summary";
  return (
    <ListKind value={summary ? "summary" : "bullet"}>
      <ul
        {...props}
        className={summary ? "mt-2.5 grid list-none gap-2.25 p-0" : `${block} list-disc pl-[1.35em]`}
      />
    </ListKind>
  );
}

function InShort({ title = "In short", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="mt-7 mb-9 rounded-[14px] border border-line bg-panel px-6 py-5 max-md:px-4.5 max-md:py-4.25">
      <strong className={`${strong} text-[15px]`}>{title}</strong>
      <ListKind value="summary">{children}</ListKind>
    </div>
  );
}

function Steps({ start = 1, ...props }: ComponentProps<"ol">) {
  return (
    <ListKind value="step">
      <ol
        className={`${block} list-none [counter-reset:step_var(--before,0)]`}
        start={start}
        {...props}
        style={{ "--before": Number(start) - 1 } as React.CSSProperties}
      />
    </ListKind>
  );
}

/** A heading with a link to itself, to send to somebody. */
function heading(Level: "h2" | "h3") {
  const size =
    Level === "h2"
      ? "mt-[1.9em] text-[25px] tracking-[-0.03em] [header+&]:mt-8 max-md:text-[22px] max-md:[header+&]:mt-6.5"
      : "mt-[1.7em] text-[19px] tracking-[-0.02em] max-md:text-[18px]";
  return function Heading({ id, children }: ComponentProps<"h2">) {
    return (
      <Level id={id} className={`group mb-[0.6em] leading-tight font-[640] ${size}`}>
        {children}
        <a
          className="ml-1.5 inline-grid size-7 place-items-center rounded-[7px] align-middle text-fg-subtle opacity-0
          transition-opacity duration-120 ease-[ease] pointer-fine:group-hover:opacity-100 focus-visible:opacity-100"
          href={"#" + id}
          aria-label="Link to this section"
        >
          <Icon name="hash" size={16} />
        </a>
      </Level>
    );
  };
}

/** What a guide or a policy is made of. */
export const components = {
  p: (props: ComponentProps<"p">) => <p {...props} className={`${block} text-prose`} />,
  strong: (props: ComponentProps<"strong">) => <strong {...props} className={strong} />,
  code: (props: ComponentProps<"code">) => (
    <code
      {...props}
      className="[:not(pre)>&]:rounded-md [:not(pre)>&]:bg-fg/7 [:not(pre)>&]:px-[0.38em] [:not(pre)>&]:py-[0.14em] [:not(pre)>&]:text-[0.86em] [:not(pre)>&]:text-fg"
    />
  ),
  pre: Code,
  ul: Bullets,
  li: ListItem,
  th: (props: ComponentProps<"th">) => (
    <th {...props} className={`${cell} bg-panel text-[13.5px] font-[620]`} />
  ),
  Callout,
  Screenshot,
  a: Anchor,
  table: Table,
  td: Cell,
  ol: Steps,
  h2: heading("h2"),
  h3: heading("h3"),
};

export const policyComponents = {
  ...components,
  InShort,
  td: (props: ComponentProps<"td">) => <Cell {...props} className={`${policyCell} ${cellLabels}`} />,
  table: (props: ComponentProps<"table">) => <Table {...props} policy />,
};
