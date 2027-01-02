import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { logos, marks, pictures, pitu, zip, type Logo } from "~/brand";
import { TableOfContents, useCurrentHeading } from "~/components/docs/toc";
import { Header } from "~/components/header";
import { Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { image } from "~/images";
import { breadcrumbs, pageMeta, repo } from "~/seo";
import { themes } from "~/theme";

const title = "Brand · Sokmo";
const description = "The logo, the colours and the name of Sokmo, and how to use them.";

export function meta() {
  return pageMeta("/brand", title, description, [
    breadcrumbs([
      ["Sokmo", "/"],
      ["Brand", "/brand"],
    ]),
  ]);
}

const headings = [
  ["logo", "Logo and mark"],
  ["space", "Space and size"],
  ["colours", "Colours"],
  ["avoid", "What not to do"],
  ["name", "The name"],
  ["use", "What you may do"],
  ["pitu", "Pitu"],
  ["pictures", "Pictures"],
].map(([id, label]) => ({ id, label, level: "h2" }));

/** One thing at a time is "copied"; the same words are read out by screen readers. */
function useCopy() {
  const [last, setLast] = useState({ text: "", status: "" });
  useEffect(() => {
    if (!last.text) return;
    const timeout = window.setTimeout(() => setLast({ text: "", status: "" }), 2200);
    return () => clearTimeout(timeout);
  }, [last]);
  async function copy(text: string, name = text) {
    try {
      await navigator.clipboard.writeText(text);
      setLast({ text, status: name + " copied" });
    } catch {
      // Without access to the clipboard, the text can still be selected on the page.
      setLast({ text: "failed:" + text, status: "Copy failed. Select the text instead." });
    }
  }
  return { last, copy };
}

type CopyState = ReturnType<typeof useCopy>;

const card = "rounded-[14px] bg-(--card) inset-ring inset-ring-line";
const desktopCard = `md:rounded-[14px] md:bg-(--card)
  md:inset-ring md:inset-ring-line`;
const mobileRows = `max-md:grid-cols-1 max-md:gap-0
  max-md:rounded-[14px] max-md:bg-(--card)`;
const rowDivider = "border-line max-md:not-first:border-t";
const subheading = "text-[15.5px] font-[620]";
const link = "text-accent underline decoration-accent/45 underline-offset-4";
const copyFeedback = "data-done:text-accent data-done:[&_svg]:text-accent";
const touchHeight = "pointer-coarse:min-h-11 max-md:min-h-11";

function CopyValue({ value, copy, last }: CopyState & { value: string }) {
  const done = last.text === value;
  const failed = last.text === "failed:" + value;
  return (
    <button
      type="button"
      className={`${touchHeight} ${copyFeedback} -mx-2.25 flex min-h-8.5 items-center justify-between gap-2.5
        rounded-lg px-2.25 text-left font-(family-name:--mono) text-[13.5px] tracking-normal pointer-fine:hover:bg-fg/7`}
      data-done={done || undefined}
      onClick={() => copy(value)}
    >
      {!done && !failed && <span className="sr-only">Copy </span>}
      <span className="min-w-0 wrap-anywhere">{done ? "Copied" : failed ? "Copy failed" : value}</span>
      <Icon className="text-fg-subtle" name={done ? "check" : "copy"} size={15} />
    </button>
  );
}

/** The real file for the light or dark theme of the reader. */
function Themed({
  file,
  size,
  alt = "",
  className,
}: {
  file: "logo" | "mark";
  size: [number, number];
  alt?: string;
  className: string;
}) {
  return (
    <span className="contents">
      {themes.map((theme) => (
        <img
          key={theme}
          className={`only-${theme} ${className}`}
          src={`/brand/sokmo-${file}-on-${theme}.svg`}
          width={size[0]}
          height={size[1]}
          alt={alt}
        />
      ))}
    </span>
  );
}

const fileButton = `${touchHeight} inline-flex min-h-9 items-center justify-center gap-1.75 rounded-[9px]
  bg-fg/6 text-[13.5px] font-[580] whitespace-nowrap text-fg pointer-fine:hover:bg-fg/11`;

type TileKind = "wide" | "marks" | "rows";

const rowDownload = "max-md:min-w-12 max-md:flex-none max-md:px-2.25";
const downloadLayout = {
  wide: `px-3.25 max-md:min-w-0 max-md:grow
    max-md:basis-0 max-md:px-1`,
  marks: `min-w-0 grow basis-0 px-1 ${rowDownload}`,
  rows: `px-3.25 ${rowDownload}`,
  shots: "px-3.25",
};
const hideDownloadIcon = {
  wide: "max-[22.5rem]:hidden",
  marks: "max-md:hidden",
  rows: "max-[67.5rem]:hidden",
  shots: "",
};

function Download({
  href,
  name,
  type,
  what,
  kind,
}: {
  href: string;
  name?: string;
  type: string;
  what: string;
  kind: keyof typeof downloadLayout;
}) {
  return (
    <a className={`${fileButton} ${downloadLayout[kind]}`} href={href} download={name ?? true}>
      <Icon className={`text-fg-subtle ${hideDownloadIcon[kind]}`} name="download" size={15} />
      <span className="sr-only">Download {what} as </span>
      {type}
    </a>
  );
}

function FileLabel({ title, text }: { title: string; text: string }) {
  return (
    <p className="grid grow basis-20 content-start gap-0.5 text-sm/[1.45]">
      <strong className="text-[14.5px] font-semibold">{title}</strong>
      <span className="text-[13.5px] text-fg-subtle">{text}</span>
    </p>
  );
}

const files = "flex flex-wrap gap-2";
const caption = "flex-1 flex-wrap gap-3 px-4 pt-3.5 pb-4 max-md:px-3 max-md:py-2.5";
const captionLayout = {
  wide: `flex items-center justify-between max-md:grid max-md:grid-cols-1
    max-md:grid-rows-[1fr_auto] max-md:items-stretch`,
  marks: `grid grid-cols-1 grid-rows-[1fr_auto] items-stretch justify-between
    max-md:flex max-md:items-center max-md:gap-2`,
  rows: "flex min-w-0 items-center justify-between max-md:gap-2",
};

function TileCaption({ item, kind }: { item: Logo; kind: TileKind }) {
  return (
    <div className={`${caption} ${captionLayout[kind]}`}>
      <FileLabel title={item.title} text={item.text} />
      <div className={files}>
        {["svg", "png"].map((type) => (
          <Download
            key={type}
            kind={kind}
            href={`/brand/${item.file}.${type}`}
            type={type.toUpperCase()}
            what={item.label}
          />
        ))}
      </div>
    </div>
  );
}

// These backgrounds belong to the files, regardless of the reader's theme.
const background = { white: "bg-white", dark: "bg-[#07080a]", teal: "bg-[#028779]" };

const frame = {
  wide: "h-52 rounded-t-[14px] max-md:h-22",
  marks: `h-42 rounded-t-[14px] max-md:h-auto max-md:min-h-17
    max-md:shrink-0 max-md:basis-21 max-md:rounded-none`,
  rows: `min-h-28 shrink-0 basis-39 rounded-s-[14px] max-md:min-h-17
    max-md:rounded-none min-[22.5rem]:max-md:basis-24 max-[22.5rem]:basis-21`,
};
const artwork = {
  wide: "h-auto w-[62%] max-md:w-[74%]",
  marks: "h-19 w-auto max-w-none max-md:h-9",
  rows: "h-10.5 w-auto max-w-none min-[22.5rem]:max-md:h-6.5 max-[22.5rem]:h-5.75",
};

function Artwork({ item, kind }: { item: Logo; kind: TileKind }) {
  return (
    <div
      className={`grid place-items-center inset-ring inset-ring-line ${background[item.on]} ${frame[kind]}`}
    >
      <img
        className={artwork[kind]}
        src={`/brand/${item.file}.svg`}
        width={kind === "wide" ? 281 : 96}
        height={kind === "wide" ? 64 : 96}
        alt=""
      />
    </div>
  );
}

const tile = `${card} flex flex-col overflow-clip`;
const twoColumns = "grid grid-cols-2 gap-4 max-md:gap-3";

// On a phone only the two wide logos stay side by side. Other files become rows of one card.
function Tiles({ items, kind }: { items: Logo[]; kind: TileKind }) {
  const columns = kind === "marks" ? "grid-cols-4" : "grid-cols-2";
  const layout =
    kind === "wide"
      ? twoColumns
      : `grid ${columns} gap-4 ${mobileRows} max-md:overflow-clip
       max-md:ring max-md:ring-line`;
  const direction = kind === "marks" ? "md:flex-col" : "";
  const itemClass = kind === "wide" ? tile : `flex overflow-clip ${direction} ${desktopCard} ${rowDivider}`;
  return (
    <ul className={layout}>
      {items.map((item) => (
        <li key={item.file} className={itemClass}>
          <Artwork item={item} kind={kind} />
          <TileCaption item={item} kind={kind} />
        </li>
      ))}
    </ul>
  );
}

const lede = `-mt-2.5 max-w-[66ch] text-[16.5px] leading-[1.6] text-fg-muted
  max-md:-mt-2 max-md:text-base/normal`;

function Section({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-5 max-md:gap-3.5" aria-labelledby={id}>
      <h2 className="text-[28px] leading-tight font-[640] tracking-[-0.032em] max-md:text-[25px]" id={id}>
        {title}
      </h2>
      {text && <p className={lede}>{text}</p>}
      {children}
    </section>
  );
}

function Figure({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <figure className={`${card} @container grid grid-rows-[1fr_auto]`}>
      {children}
      <figcaption
        className="grid gap-0.5 border-t border-line px-4.5 pt-3.5 pb-4.25 text-[13.5px] leading-normal text-fg-subtle
          max-md:pt-2.75 max-md:pb-3.25"
      >
        <strong className="text-[14.5px] font-semibold text-fg">{title}</strong>
        <span>{text}</span>
      </figcaption>
    </figure>
  );
}

function ClearSpace() {
  // The logo is 4.39 times as wide as the mark, with half a mark free on each side.
  const side = "grid w-8 items-center justify-items-end border-t border-e pe-2.25 not-italic last:border-b";
  const base = "w-(--half) border-x border-t pt-2.25 pb-1 text-center not-italic";
  const line = "h-3 rounded-sm bg-fg/11";
  return (
    <Figure
      title="Clear space"
      text="On every side, keep at least half the height of the mark empty. Text and pictures start outside it."
    >
      <div
        className="[--h:min(80px,(100cqi-80px)/5.4)] [--half:calc(var(--h)/2)]
          grid grid-cols-[auto_auto_auto] justify-center gap-3 pt-8.5 pe-3.5 pb-6.5 text-[13px] leading-none font-semibold text-accent
          max-md:pt-6 max-md:pb-4
          @min-[720px]:[--h:min(104px,(100cqi-260px)/5.4)] @min-[720px]:grid-cols-[auto_auto_minmax(0,1fr)]
          @min-[720px]:px-11 @min-[720px]:pt-11 @min-[720px]:pb-8 @min-[720px]:ps-6"
        aria-hidden="true"
      >
        <div className="grid grid-rows-[var(--half)_var(--h)_var(--half)]">
          <i className={side}>½</i>
          <i className={side}>1</i>
          <i className={side}>½</i>
        </div>
        <div className="rounded-xs bg-accent/13 p-(--half) outline-1 -outline-offset-1 outline-dashed outline-accent/65">
          <div className="bg-(--card)">
            <Themed file="logo" size={[369, 84]} className="h-(--h) w-auto max-w-none" />
          </div>
        </div>
        <div className="col-start-2 row-start-2 flex justify-between">
          <i className={base}>½</i>
          <i className={base}>½</i>
        </div>
        <div className="col-start-3 row-start-1 hidden content-between @min-[720px]:grid">
          <b className="h-5.5 w-[62%] rounded-sm bg-fg/20" />
          <b className={line} />
          <b className={line} />
          <b className={line} />
          <b className={`${line} w-[78%]`} />
        </div>
      </div>
    </Figure>
  );
}

const measures = [
  { size: 32, line: "before:h-8" },
  { size: 24, line: "before:h-6" },
  { size: 16, line: "before:h-4" },
];

function SmallestSize() {
  return (
    <Figure title="Smallest size" text="16 px tall. No room for the logo? Use the mark.">
      <ul
        className="grid gap-6 px-5.5 py-6.5 max-[22.5rem]:px-4 max-md:gap-4 max-md:py-4.5
          @min-[800px]:flex @min-[800px]:justify-between @min-[800px]:px-8 @min-[800px]:py-7"
      >
        {measures.map(({ size, line }) => (
          <li
            key={size}
            className={`grid grid-cols-[minmax(0,1fr)_32px_56px] items-center gap-3.5 text-[13.5px] text-fg-subtle
              max-[22.5rem]:grid-cols-[minmax(0,1fr)_32px_50px] @min-[800px]:flex @min-[800px]:gap-5
              ${size === 16 ? "*:font-[620] *:text-accent" : ""}`}
          >
            <Themed file="logo" className="max-w-none" size={[Math.round((184.37 / 42) * size), size]} />
            <Themed file="mark" className="max-w-none justify-self-center" size={[size, size]} />
            <span
              className={`relative ps-3.5 whitespace-nowrap before:absolute before:inset-s-0 before:top-1/2
                before:w-1.5 before:-translate-y-1/2 before:border-y before:border-s before:border-accent
                ${line}`}
            >
              <span className="sr-only">The logo and the mark at </span>
              {size} px
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

const colours = [
  { name: "Teal", hex: "#2BCCB4", rgb: "43, 204, 180", use: "The mark on dark", swatch: "bg-[#2bccb4]" },
  {
    name: "Deep teal",
    hex: "#028779",
    rgb: "2, 135, 121",
    use: "The mark on light, or when unsure",
    swatch: background.teal,
  },
  { name: "Near-black", hex: "#171819", rgb: "23, 24, 25", use: "The word on light", swatch: "bg-[#171819]" },
  { name: "White", hex: "#FFFFFF", rgb: "255, 255, 255", use: "The word on dark", swatch: background.white },
];

function Palette(props: CopyState) {
  return (
    <ul
      className="relative grid grid-cols-4 overflow-clip rounded-[14px] bg-(--card) max-md:grid-cols-1
        after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-line"
    >
      {colours.map(({ name, hex, rgb, use, swatch }) => (
        <li
          key={hex}
          className="grid grid-cols-1 grid-rows-[148px_auto] border-line md:not-first:border-s
            max-md:grid-cols-[56px_minmax(0,1fr)] max-md:grid-rows-none
            max-md:not-first:border-t"
        >
          <span
            className={`${swatch} inset-shadow-[0_-1px_var(--edge)] max-md:inset-shadow-[-1px_0_var(--edge)]`}
            aria-hidden="true"
          />
          <div
            className="grid min-w-0 grid-rows-[auto_1fr_auto_auto] gap-0.5 px-4 pt-4 pb-3 wrap-anywhere
              max-md:grid-rows-none max-md:items-baseline
              max-md:gap-x-5.5 max-md:pt-2.75 max-md:pb-0.5
              min-[23.75rem]:max-md:grid-cols-[96px_minmax(0,1fr)] max-[23.75rem]:grid-cols-1"
          >
            <strong className={subheading}>{name}</strong>
            <p className="text-[13.5px] leading-[1.45] text-fg-subtle md:mb-2">{use}</p>
            <CopyValue value={hex} {...props} />
            <CopyValue value={rgb} {...props} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Mark({ className, children }: { className: string; children?: ReactNode }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="currentColor"
    >
      {children}
      <path className="top" d="M11 21A18 18 0 0 1 47 21Z" />
      <path d="M1 27H37A18 18 0 0 1 1 27Z" />
    </svg>
  );
}

const negative = "bg-(--no) text-(--on-no)";
const positive = "bg-accent text-(--tick)";

/** The tick and the cross are read out as words. */
function Verdict({ ok, contrast, children }: { ok: boolean; contrast?: boolean; children: ReactNode }) {
  const layout = contrast
    ? "items-start gap-2 text-[13.5px] leading-5 max-md:self-start"
    : `items-center gap-3.25 text-[21px] leading-7 font-[640] tracking-tight
       max-md:text-[19px] max-md:leading-6.5`;
  const strike = !ok && !contrast ? "text-fg-subtle line-through decoration-1" : "";
  return (
    <span className={`inline-flex ${layout}`}>
      <Icon
        className={`size-4.5 rounded-full stroke-[3.4] p-1 ${contrast ? "mt-px" : ""} ${ok ? positive : negative}`}
        name={ok ? "check" : "close"}
        size={12}
      />
      <span className={`sr-only ${strike}`}>{contrast ? "Contrast" : ok ? "Right" : "Wrong"}: </span>
      <span className={strike}>{children}</span>
    </span>
  );
}

const grounds = [
  {
    id: "white",
    title: "On white",
    marks: [
      { id: "deep", name: "Deep teal", ratio: "4.4:1", ok: true },
      { id: "teal", name: "Teal", ratio: "2.0:1, too light", ok: false },
    ],
    text: { hex: "#006E61", ratio: "6.2:1" },
  },
  {
    id: "dark",
    title: "On the dark panel",
    marks: [
      { id: "teal", name: "Teal", ratio: "9.9:1", ok: true },
      { id: "deep", name: "Deep teal", ratio: "4.5:1", ok: true },
    ],
    text: { hex: "#5ADDC7", ratio: "12.0:1" },
  },
] as const;

// Each contrast example keeps its own foreground, edge and link colours in both themes.
const contrastColours = {
  white: `${background.white} [--ink:#171819] [--quiet:#596775] [--edge:#1522371c]
    [--accent:#006e61] [--no:#c23a30] [--on-no:white] [--tick:white]`,
  dark: `${background.dark} [--ink:#f4f6f8] [--quiet:#929ca9] [--edge:#ffffff17]
    [--accent:#5addc7] [--tick:#07080a]`,
};

function ContrastExamples(props: CopyState) {
  return (
    <div className="grid grid-cols-2 overflow-clip rounded-[14px] ring ring-line max-md:grid-cols-1">
      {grounds.map(({ id, title, marks, text }) => (
        <div key={id} className={`text-fg ${contrastColours[id]}`}>
          <h4 className="px-5 pt-4.5 text-[13.5px] font-[560] text-fg-subtle max-md:px-4 max-md:pt-3.5">
            {title}
          </h4>
          <ul
            className="grid grid-cols-2 gap-3 px-5 pt-5.5 pb-6.5 max-[22.5rem]:grid-cols-1
              max-md:gap-x-0.5 max-md:px-4 max-md:pt-3.5 max-md:pb-4"
          >
            {marks.map((one) => (
              <li
                key={one.id}
                className="grid justify-items-start gap-1.25 text-[14px] max-md:grid-cols-[auto_minmax(0,1fr)]
                  max-md:items-center max-md:gap-x-4 max-md:gap-y-px"
              >
                <Mark
                  className={`size-12 max-md:row-span-2 max-md:size-9
                  ${one.id === "teal" ? "text-[#2bccb4]" : "text-[#028779]"}`}
                />
                <strong className="font-semibold md:mt-3.5 max-md:self-end">{one.name}</strong>
                <Verdict ok={one.ok} contrast>
                  {one.ratio}
                </Verdict>
              </li>
            ))}
          </ul>
          <div
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-5 py-3.25
              max-md:px-4 max-md:py-1 [&>button]:min-w-29"
          >
            <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[14px]">
              <span className={`${link} font-semibold`}>Text and links</span>
              <Verdict ok contrast>
                {text.ratio}
              </Verdict>
            </p>
            <CopyValue value={text.hex} {...props} />
          </div>
        </div>
      ))}
    </div>
  );
}

const wrong = [
  ["stretched", "Don’t stretch it"],
  ["mirrored", "Don’t mirror or turn it"],
  ["recoloured", "Don’t change its colours"],
  ["effects", "Don’t add effects"],
  ["retyped", "Don’t retype the word"],
  ["light", "Don’t use teal on white"],
  ["boxed", "Don’t put it in a shape"],
] as const;

type Mistake = (typeof wrong)[number][0];
const exampleLogo = "max-w-[78%]";

function Wrong({ id }: { id: Mistake }) {
  if (id === "stretched")
    return <Themed file="logo" size={[132, 30]} className={`${exampleLogo} scale-x-95 scale-y-210`} />;
  if (id === "mirrored")
    return <Themed file="mark" size={[64, 64]} className={`${exampleLogo} -scale-x-100`} />;
  if (id === "recoloured")
    return (
      <Mark className="size-16 text-(--brand) [&>path:first-child]:fill-[#f2743d] [&>path:last-child]:fill-[#7a5cf0]" />
    );
  if (id === "effects")
    return (
      <Mark className="size-16 overflow-visible text-(--brand) drop-shadow-[0_9px_7px_#0009] [&>path]:fill-[url(#wrong-shine)]">
        <defs>
          <linearGradient id="wrong-shine" x2="0" y2="1">
            <stop stopColor="#8ff5e4" />
            <stop offset="1" stopColor="#01564d" />
          </linearGradient>
        </defs>
      </Mark>
    );
  if (id === "retyped")
    return (
      <>
        <Mark className="size-9 text-(--brand)" />
        <b className="min-w-0 overflow-clip font-[Georgia,'Times_New_Roman',serif] text-[clamp(25px,7.5vw,32px)] font-normal tracking-normal whitespace-nowrap">
          Sokmo
        </b>
      </>
    );
  if (id === "light") return <Mark className="size-16 text-[#2bccb4]" />;
  return (
    <Mark
      className="size-21 rounded-[20px] border-2 p-4.75 text-(--brand)
        max-md:size-17.5 max-md:rounded-[17px] max-md:p-3.75"
    />
  );
}

function LogoExample({ id, text }: { id?: Mistake; text: string }) {
  return (
    <li>
      <div
        className={`relative mb-2.75 flex h-34.5 items-center justify-center gap-2.25 rounded-[14px] inset-ring
          ${id ? "inset-ring-(--no)" : "inset-ring-accent"}
          max-md:mb-1.5 max-md:h-20.5 ${id === "light" ? background.white : "bg-(--card)"}`}
        aria-hidden="true"
      >
        {id ? <Wrong id={id} /> : <Themed file="logo" size={[132, 30]} className={exampleLogo} />}
        <Icon
          className={`absolute -inset-s-2.5 -top-2.5 size-7.5 rounded-full border-3 border-canvas stroke-[3.4] p-1.75
            ${id ? negative : positive}`}
          name={id ? "close" : "check"}
          size={13}
        />
      </div>
      <p className="px-0.5 text-sm/[1.45] font-[560] max-md:text-[13.5px]">{text}</p>
    </li>
  );
}

const names: [name: string, ok: boolean, text: ReactNode][] = [
  ["Sokmo", true, "In text, always with a capital S."],
  [
    "sokmo",
    true,
    <>
      Only in the logo, in commands and in addresses, such as <code>sokmo.io</code>.
    </>,
  ],
  ["Pitu", true, "Our web server, with a capital P."],
  [
    "Pitu by Sokmo",
    true,
    "The first time you name it, for readers who may not know it. After that, Pitu is enough.",
  ],
  ["SOKMO, SokMo", false, "Never with more than one capital."],
];

function Names() {
  return (
    <dl className={card}>
      {names.map(([name, ok, text]) => (
        <div
          key={name}
          className="grid grid-cols-[minmax(0,250px)_minmax(0,1fr)] items-center gap-x-5 gap-y-1 border-line px-5 py-3.75
            not-first:border-t max-md:grid-cols-1 max-md:px-4 max-md:py-2.25"
        >
          <dt>
            <Verdict ok={ok}>{name}</Verdict>
          </dt>
          <dd className="text-[15px] leading-normal text-fg-muted max-md:ps-7.75">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

const sentence =
  "Sokmo is an open-source, self-hosted server panel that deploys Laravel apps from GitHub to your own Ubuntu servers and monitors both.";
const paragraph =
  "Sokmo is an open-source, self-hosted server panel for Laravel apps in PHP, Rust and Go. It sets up your Ubuntu servers over SSH, deploys releases from GitHub and checks the health of each one. If the new release is at fault, it goes back to the last good one. It also monitors your sites and servers. Sokmo has the MIT licence and is still in development: the first public release, 1.0, is not out yet.";

function Words({ title, text, last, copy }: CopyState & { title: string; text: string }) {
  const done = last.text === text;
  const failed = last.text === "failed:" + text;
  return (
    <div
      className={`${card} grid grid-rows-[auto_1fr_auto] justify-items-start gap-2.5 p-5
        max-md:grid-cols-[minmax(0,1fr)_auto] max-md:grid-rows-[auto_auto]
        max-md:items-center max-md:gap-2 max-md:p-2.5
        max-md:ps-4 max-md:pb-3.5`}
    >
      <h3 className={subheading}>{title}</h3>
      <p
        className="text-[15px] leading-[1.65] text-fg-muted max-md:col-span-full
        max-md:row-start-2 max-md:pe-1.5 max-md:leading-[1.55]"
      >
        {text}
      </p>
      <button
        type="button"
        className={`${fileButton} ${copyFeedback} min-w-24 px-3.25 md:mt-1.5
          max-md:col-start-2 max-md:row-start-1`}
        data-done={done || undefined}
        onClick={() => copy(text, title)}
      >
        <Icon className="text-fg-subtle" name={done ? "check" : "copy"} size={15} />
        {done ? "Copied" : failed ? "Copy failed" : "Copy"}
        <span className="sr-only"> {title.toLowerCase()}</span>
      </button>
    </div>
  );
}

const permissions: [title: string, icon: "check" | "help" | "close", items: string[]][] = [
  [
    "Fine without asking",
    "check",
    [
      "In an article, a talk or a video about Sokmo",
      "As a link to sokmo.io or to our code",
      "To say that something works with Sokmo or is built on it, if it is true",
    ],
  ],
  [
    "Please ask first",
    "help",
    [
      "On things that are for sale",
      "On anything that could look as if we made or approved it",
      "If you are not sure",
    ],
  ],
  [
    "Please don’t",
    "close",
    [
      "Name your own product or company Sokmo",
      "Put our name or logo in the logo or the address of your product",
      "Pretend to be Sokmo or somebody who maintains it",
    ],
  ],
];

function Permissions() {
  const iconColour = { check: "text-accent", help: "text-fg-subtle", close: "text-(--no)" };
  return (
    <div
      className={`grid grid-cols-3 gap-4 ${mobileRows}
        max-md:inset-ring max-md:inset-ring-line`}
    >
      {permissions.map(([title, icon, items]) => (
        <div
          key={title}
          className={`${desktopCard} ${rowDivider} px-5 pt-5 pb-5.5
            max-md:px-4 max-md:pt-3.25 max-md:pb-3.75`}
        >
          <h3 className={subheading}>{title}</h3>
          <ul className="mt-3.5 grid gap-3 max-md:mt-2.5 max-md:gap-2">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-normal text-fg-muted">
                <Icon className={`mt-0.5 ${iconColour[icon]}`} name={icon} size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Licence() {
  return (
    <div
      className={`${card} flex items-center justify-between gap-x-7 gap-y-4 p-4 md:ps-5
        max-md:flex-col max-md:items-stretch`}
    >
      <p className="text-[15px] leading-[1.6] text-fg-muted">
        The code has the{" "}
        <a className={link} href={repo + "/blob/main/LICENSE"}>
          MIT licence
        </a>
        . That licence does not cover the name and the logo. The rules are also in our{" "}
        <Link className={link} to="/terms#name-and-logo">
          Terms of use
        </Link>{" "}
        and{" "}
        <Link className={link} to="/acceptable-use#what-is-not">
          Acceptable use
        </Link>
        .
      </p>
      <a className="button small flex-none" href={repo + "/discussions"}>
        Ask on GitHub
        <Icon name="external" size={15} />
      </a>
    </div>
  );
}

function Shots({ theme }: { theme: "light" | "dark" }) {
  const { desktop, phone } = pictures;
  const shot = "h-auto w-full rounded-[7px] ring ring-line";
  return (
    <li className={tile}>
      <div className="grid grid-cols-[2880fr_832fr] items-start gap-3 px-4.5 pt-4.5 pb-0.5">
        <img
          className={shot}
          src={image(`desktop-${theme}-960.webp`)}
          width={desktop.size[0]}
          height={desktop.size[1]}
          alt={`A site in Sokmo on a desktop, ${theme} theme: its answer times, its uptime and its last deploy.`}
          loading="lazy"
          decoding="async"
        />
        <img
          className={shot}
          src={image(`phone-${theme}-390.webp`)}
          width={phone.size[0]}
          height={phone.size[1]}
          alt={`The list of sites in Sokmo on a phone, ${theme} theme.`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={`${caption} grid items-center justify-stretch`}>
        {(["desktop", "phone"] as const).map((device) => {
          const file = `sokmo-${device}-${theme}`;
          const what = `the ${theme} picture of the ${device} view`;
          return (
            <div key={device} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <FileLabel
                title={`${pictures[device].title}, ${theme}`}
                text={pictures[device].size.join(" × ")}
              />
              <div className={files}>
                <Download kind="shots" href={`/brand/${file}.png`} type="PNG" what={what} />
                <Download
                  kind="shots"
                  href={image(`${device}-${theme}.webp`)}
                  name={file + ".webp"}
                  type="WebP"
                  what={what}
                />
              </div>
            </div>
          );
        })}
      </div>
    </li>
  );
}

function BrandHeader() {
  return (
    <header
      className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-10
        max-md:grid-cols-1 max-md:gap-5"
    >
      <div>
        <h1 className="text-[clamp(34px,4.4vw,52px)] leading-[1.08] font-[660] tracking-[-0.045em]">Brand</h1>
        <p className="mt-3.5 text-[18.5px] leading-[1.55] text-fg-muted">{description}</p>
      </div>
      <p
        className="grid justify-items-end gap-2.5 text-[13.5px] text-fg-subtle
          max-md:justify-items-stretch max-md:text-center"
      >
        <a className="button primary" href={"/brand/" + zip.file} download>
          <Icon name="download" size={18} />
          Download everything
        </a>
        <span>ZIP, {zip.size}, with every logo and picture</span>
      </p>
      <div
        className="col-span-full grid h-85 grid-cols-[minmax(0,1fr)_32%] overflow-clip rounded-[18px] ring ring-line
          max-md:h-34"
      >
        <div className="grid place-items-center bg-(--card)">
          <Themed
            className="h-auto w-[min(527px,68%)]"
            file="logo"
            size={[527, 120]}
            alt="The logo of Sokmo: the mark and the word sokmo."
          />
        </div>
        <div className={`grid place-items-center ${background.teal}`}>
          <img
            className="h-auto w-[min(176px,48%)]"
            src="/brand/sokmo-mark-white.svg"
            width="176"
            height="176"
            alt="The mark alone, in white on teal."
          />
        </div>
      </div>
    </header>
  );
}

// The shared table of contents is sticky and highlights the current section only on wide screens.
const toc = `[&>.toc]:-ml-3 [&>.toc]:grid [&>.toc]:self-start [&>.toc]:gap-0.5 [&>.toc]:text-[14.5px]
  min-[67.5rem]:[&>.toc]:sticky min-[67.5rem]:[&>.toc]:top-(--anchor-offset)
  md:max-[67.5rem]:[&>.toc]:grid-cols-4 max-md:[&>.toc]:grid-cols-2`;
const tocLinks = `[&>.toc_a]:rounded-[9px] [&>.toc_a]:px-3 [&>.toc_a]:min-h-11
  min-[67.5rem]:[&>.toc_a]:min-h-9 min-[67.5rem]:[&>.toc_a[aria-current]]:bg-accent/11
  min-[67.5rem]:[&>.toc_a[aria-current]]:text-accent
  max-[67.5rem]:[&>.toc_a[aria-current]]:text-inherit max-[67.5rem]:[&>.toc_a[aria-current]]:[font-weight:inherit]
  [&>.toc_a:not([aria-current])]:pointer-fine:hover:bg-fg/7`;

const sectionHeading = `${subheading} -mb-1.5 max-md:-mb-0.5`;
const laterHeading = `${sectionHeading} mt-5 max-md:mt-2.5`;

export default function BrandPage() {
  const current = useCurrentHeading(headings);
  const clipboard = useCopy();
  return (
    <>
      <Header />
      <main
        id="main"
        className="wrap pt-14 pb-27.5 max-md:pt-6.5 max-md:pb-10
          [--card:var(--panel)] [--tick:var(--bg)] [--no:#f47c74] [--on-no:#2a0705]
          light:[--card:var(--raised)] light:[--no:#c23a30] light:[--on-no:white]"
      >
        <BrandHeader />
        <div
          className={`${toc} ${tocLinks} mt-18 grid grid-cols-[150px_minmax(0,1fr)] gap-14
            max-[67.5rem]:grid-cols-1 md:max-[67.5rem]:mt-6
            max-md:mt-2 max-md:gap-8`}
        >
          <TableOfContents headings={headings} current={current} label="On this page" />
          <div className="grid gap-22 max-md:gap-8.5">
            <Section
              id="logo"
              title="Logo and mark"
              text="Two half-discs, one step apart: two servers, or the new release beside the last good one. Use the logo where there is room, and the mark where there is not."
            >
              <h3 className={`${sectionHeading} mt-1`}>Logo</h3>
              <Tiles items={logos} kind="wide" />
              <h3 className={laterHeading}>Mark</h3>
              <Tiles items={marks} kind="marks" />
            </Section>

            <Section id="space" title="Space and size">
              <ClearSpace />
              <SmallestSize />
            </Section>

            <Section id="colours" title="Colours" text="Press a value to copy it.">
              <Palette {...clipboard} />
              <h3 className={laterHeading}>Teal for the logo, teal for text</h3>
              <p className={lede}>
                A logo is clear from a contrast of 3:1, small text needs 4.5:1. So text and links have their
                own teal: darker on white, lighter on dark.
              </p>
              <ContrastExamples {...clipboard} />
            </Section>

            <Section id="avoid" title="What not to do">
              <ul
                className="grid grid-cols-4 gap-x-5 gap-y-7.5 max-md:grid-cols-2
                  max-md:gap-x-4 max-md:gap-y-4.5 max-md:pt-1.5"
              >
                <LogoExample text="Use the file as it is" />
                {wrong.map(([id, text]) => (
                  <LogoExample key={id} id={id} text={text} />
                ))}
              </ul>
            </Section>

            <Section id="name" title="The name">
              <Names />
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] gap-4 max-md:grid-cols-1 max-md:gap-3">
                <Words title="One sentence" text={sentence} {...clipboard} />
                <Words title="One paragraph" text={paragraph} {...clipboard} />
              </div>
            </Section>

            <Section id="use" title="What you may do" text="With the name and the logo of Sokmo and Pitu.">
              <Permissions />
              <Licence />
            </Section>

            <Section
              id="pitu"
              title="Pitu"
              text="The web server we write in Rust, for Sokmo and on its own. It is still experimental. Around its logo, keep the height of the t empty. Smallest size: 20 px tall, the icon 16 px."
            >
              <Tiles items={pitu} kind="rows" />
              <a className="text-link justify-self-start gap-1.75" href="https://pitu.sokmo.io">
                Visit pitu.sokmo.io <Icon name="arrow" size={16} />
              </a>
            </Section>

            <Section
              id="pictures"
              title="Pictures"
              text="The panel with example sites, on a desktop and on a phone. For articles and talks."
            >
              <ul className={`${twoColumns} max-md:grid-cols-1`}>
                <Shots theme="light" />
                <Shots theme="dark" />
              </ul>
            </Section>
          </div>
        </div>
        <span role="status" className="sr-only">
          {clipboard.last.status}
        </span>
      </main>
      <Footer />
    </>
  );
}
