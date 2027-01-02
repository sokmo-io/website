import { useState } from "react";
import { Header } from "~/components/header";
import { Icon, type IconName } from "~/components/icons";
import { Footer } from "~/components/sections";
import entries from "~/changelog.json";
import { image } from "~/images";
import { breadcrumbs, pageMeta, repo, roadmap } from "~/seo";
import { shownIn, themes } from "~/theme";

type Change = [kind: string, text: string, pull?: number];
interface Entry {
  id: string;
  date: string;
  part: string;
  version?: string;
  title: string;
  text?: string;
  image?: { name: string; alt: string; size: number[]; phone: number[] };
  changes: Change[];
  link?: string;
}
const list = entries as Entry[];

const title = "Changelog · Sokmo";
const description = "What is new, better and fixed in the Sokmo panel and its agent.";

export function meta() {
  return [
    ...pageMeta("/changelog", title, description, [
      breadcrumbs([
        ["Sokmo", "/"],
        ["Changelog", "/changelog"],
      ]),
    ]),
    {
      tagName: "link",
      rel: "alternate",
      type: "application/rss+xml",
      title: "Sokmo changelog",
      href: "/changelog.xml",
    },
  ];
}

const kinds: Record<string, IconName> = { New: "plus", Better: "up", Fixed: "check" };
const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Picture({ name, alt, size, phone }: NonNullable<Entry["image"]>) {
  const file = (theme: string, phone = "") => image(`changelog/${name}${phone}-${theme}.webp`);
  return themes.map((theme) => (
    <picture key={theme} className={shownIn[theme]}>
      <source media="(max-width: 600px)" srcSet={file(theme, "-phone")} width={phone[0]} height={phone[1]} />
      <img
        className="mt-6 block h-auto w-full rounded-xl ring ring-line shadow-[0_14px_34px_-18px_#0007]"
        src={file(theme)}
        width={size[0]}
        height={size[1]}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  ));
}

const noteLink = "inline-flex min-h-10 items-center gap-1.75 text-[14.5px] font-[540]";
const barLink = `${noteLink} text-fg-muted pointer-fine:hover:text-fg max-md:min-h-11`;

function ReleaseDate({ entry }: { entry: Entry }) {
  const { id, date, part, version } = entry;
  const agent = part === "Agent";
  return (
    <div
      className="grid self-start justify-items-start gap-2.5 text-[14.5px]
        md:sticky md:top-(--anchor-offset) md:pt-11
        max-md:mb-3.5 max-md:flex max-md:items-center
        max-md:justify-between"
    >
      <a
        className="pointer-fine:hover:text-fg max-md:inline-flex
          max-md:min-h-11 max-md:items-center"
        href={"#" + id}
      >
        <time className="font-[540] text-fg-muted" dateTime={date}>
          {day.format(new Date(date))}
        </time>
      </a>
      <span className="inline-flex min-h-7 items-center gap-1.75 rounded-lg bg-panel px-2.5 text-[13px] font-[560] text-fg-muted inset-ring inset-ring-line">
        <Icon name={agent ? "server" : "panel"} size={15} className={agent ? "text-accent" : undefined} />
        {part}
        {version && <b className="font-semibold text-fg">{version}</b>}
      </span>
    </div>
  );
}

function Changes({ changes }: { changes: Change[] }) {
  return (
    <ul className="mt-6 grid max-w-[76ch] gap-3.25">
      {changes.map(([kind, words, pull]) => (
        <li
          key={words}
          className="grid grid-cols-[76px_minmax(0,1fr)] items-start gap-3.5 text-base/[1.6]
            text-[color-mix(in_srgb,var(--ink)_62%,var(--muted))]
            max-md:block max-md:text-[15.5px]"
        >
          <span
            className={`inline-flex h-6 items-center justify-self-start gap-1.25 rounded-[7px] ps-2 pe-2.25
              text-[12.5px] leading-none font-semibold md:mt-px
              max-md:mr-2 max-md:align-[1px]
              ${kind === "New" ? "bg-accent/13 text-accent" : "bg-fg/7 text-fg-muted"}`}
          >
            <Icon name={kinds[kind]} size={13} />
            {kind}
          </span>
          <span>
            {words}
            {pull && (
              <>
                {" "}
                <a
                  className="text-[14px] text-fg-subtle pointer-fine:hover:text-fg"
                  href={`${repo}/pull/${pull}`}
                  aria-label={"Pull request " + pull}
                >
                  #{pull}
                </a>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Release({ entry }: { entry: Entry }) {
  const { id, title, text, changes, link } = entry;
  return (
    <article
      className="group grid grid-cols-[200px_minmax(0,1fr)] max-md:block
        max-md:border-t max-md:border-line max-md:py-8.5
        max-md:first:border-0 max-md:first:pt-6"
      aria-labelledby={id}
    >
      <ReleaseDate entry={entry} />
      <div
        className="relative border-line md:border-s md:pt-10
          md:pb-11 md:ps-12 md:group-last:pb-2
          before:absolute before:top-12.5 before:-inset-s-1.5 before:size-2.75 before:rounded-full before:bg-accent
          max-md:before:hidden"
      >
        <h2
          className="scroll-mt-[calc(var(--anchor-offset)+10px)] text-[25px] leading-[1.28]
            font-[640] tracking-[-0.03em] max-md:text-[23px]"
          id={id}
        >
          {title}
        </h2>
        {text && <p className="mt-2.5 max-w-[68ch] text-[16.5px] leading-[1.65] text-fg-muted">{text}</p>}
        {entry.image && <Picture {...entry.image} />}
        {changes.length > 0 && <Changes changes={changes} />}
        {link && (
          <a
            className={`${noteLink} mt-4.5 text-accent pointer-fine:hover:underline pointer-fine:hover:underline-offset-4`}
            href={link}
          >
            Full notes on GitHub
            <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

const parts = ["All", "Panel", "Agent"] as const;
type Part = (typeof parts)[number];

function ReleaseFilter({ part, setPart }: { part: Part; setPart: (part: Part) => void }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-5.5 gap-y-2">
      <div
        role="group"
        aria-label="Show"
        className="flex gap-0.75 rounded-[11px] bg-panel p-0.75 inset-ring inset-ring-line max-md:w-full"
      >
        {parts.map((one) => (
          <button
            key={one}
            type="button"
            className="min-h-9 rounded-lg px-4 text-[14.5px] font-[560] text-fg-muted
              aria-pressed:bg-accent/13 aria-pressed:text-accent
              max-md:min-h-10.5 max-md:flex-1"
            aria-pressed={one === part}
            onClick={() => setPart(one)}
          >
            {one}
          </button>
        ))}
      </div>
      <a className={`${barLink} md:ml-auto`} href={repo + "/blob/main/CHANGELOG.md"}>
        Every change
        <Icon name="external" size={15} />
      </a>
      <a className={barLink} href="/changelog.xml">
        <Icon name="pulse" size={15} />
        RSS
      </a>
    </div>
  );
}

export default function Changelog() {
  const [part, setPart] = useState<Part>("All");
  return (
    <>
      <Header />
      <main id="main" className="wrap pt-14 pb-27.5 max-md:pt-8 max-md:pb-18">
        <header className="pb-7">
          <h1 className="text-[clamp(34px,4.4vw,52px)] leading-[1.08] font-[660] tracking-[-0.045em]">
            Changelog
          </h1>
          <p className="mt-3.5 max-w-[56ch] text-[18.5px] leading-[1.55] text-fg-muted">{description}</p>
          <ReleaseFilter part={part} setPart={setPart} />
        </header>
        {part !== "Agent" && (
          <p className="mb-3 flex gap-3.25 rounded-xl border border-line bg-panel px-4.5 py-3.75 text-[15px] leading-[1.6] text-fg-muted">
            <Icon className="mt-0.5 text-accent" name="info" size={19} />
            <span>
              The first public release of the panel,{" "}
              <a
                className="font-[540] text-accent underline decoration-accent/45 underline-offset-4"
                href={roadmap}
              >
                1.0
              </a>
              , is still in development. What stands under Panel is done and will be in it. A version with{" "}
              <b>rc</b> is a test version, so don’t use it for sites that matter yet. The agent is out
              already.
            </span>
          </p>
        )}
        <div>
          {list
            .filter((entry) => part === "All" || entry.part === part)
            .map((entry) => (
              <Release key={entry.id} entry={entry} />
            ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
