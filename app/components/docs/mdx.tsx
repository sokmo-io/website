import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { Code } from "~/components/code";
import { Icon, type IconName } from "~/components/icons";
import { image } from "~/images";

function Callout({ type = "note", children }: { type?: "note" | "warning"; children: ReactNode }) {
  const warning = type === "warning";
  return (
    <div role="note" className={"callout " + type}>
      <Icon name={warning ? "warning" : "info"} size={19} />
      <div>
        <strong>{warning ? "Warning" : "Note"}</strong>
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
  const set = (base: string, full: number) => `${image(`${base}-${full / 2}.webp`)} ${full / 2}w, ${image(`${base}-${full}.webp`)} ${full}w`;
  return (
    <picture className="screenshot">
      <source
        media="(max-width: 700px)"
        srcSet={set(path + "-phone", phoneWidth)}
        sizes="93vw"
        width={phoneWidth}
        height={phoneHeight}
      />
      <img
        src={image(`${path}-${width}.webp`)}
        srcSet={set(path, width)}
        sizes={`(max-width: 700px) 93vw, ${Math.min(width / 2, 690)}px`}
        width={width / 2}
        height={height / 2}
        loading="lazy"
        decoding="async"
        alt={alt}
      />
    </picture>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-scroll" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

const states: [words: RegExp, icon: IconName][] = [
  [/^Works$/, "check"],
  [/^Coming /, "clock"],
  [/^(An idea for later|Not planned)$/, "minus"],
];

/** A cell that says whether something works gets an icon, so that the eye finds it. */
function Cell({ children, ...props }: ComponentProps<"td">) {
  const icon = typeof children === "string" && states.find(([words]) => words.test(children))?.[1];
  return (
    <td {...props}>
      {icon ? (
        <span className={"state state-" + icon}>
          <Icon name={icon} size={16} />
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
    <Link to={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function Steps({ start = 1, ...props }: ComponentProps<"ol">) {
  return <ol start={start} {...props} style={{ "--before": Number(start) - 1 } as React.CSSProperties} />;
}

/** A heading with a link to itself, to send to somebody. */
function heading(Level: "h2" | "h3") {
  return function Heading({ id, children }: ComponentProps<"h2">) {
    return (
      <Level id={id}>
        {children}
        <a className="heading-link" href={"#" + id} aria-label="Link to this section">
          <Icon name="hash" size={16} />
        </a>
      </Level>
    );
  };
}

/** What a guide or a policy is made of. */
export const components = {
  pre: Code,
  Callout,
  Screenshot,
  a: Anchor,
  table: Table,
  td: Cell,
  ol: Steps,
  h2: heading("h2"),
  h3: heading("h3"),
};
