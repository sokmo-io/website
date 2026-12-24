import { useState } from "react";
import { Header } from "~/components/header";
import { Icon, type IconName } from "~/components/icons";
import { Footer } from "~/components/sections";
import entries from "~/changelog.json";
import { image } from "~/images";
import { breadcrumbs, pageMeta, repo, roadmap } from "~/seo";
import "./changelog.css";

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
    { tagName: "link", rel: "alternate", type: "application/rss+xml", title: "Sokmo changelog", href: "/changelog.xml" },
  ];
}

const kinds: Record<string, IconName> = { New: "plus", Better: "up", Fixed: "check" };
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Picture({ name, alt, size, phone }: NonNullable<Entry["image"]>) {
  const file = (theme: string, phone = "") => image(`changelog/${name}${phone}-${theme}.webp`);
  const light = "(prefers-color-scheme: light)";
  const small = "(max-width: 600px)";
  return (
    <picture>
      <source media={`${small} and ${light}`} srcSet={file("light", "-phone")} width={phone[0]} height={phone[1]} />
      <source media={small} srcSet={file("dark", "-phone")} width={phone[0]} height={phone[1]} />
      <source media={light} srcSet={file("light")} width={size[0]} height={size[1]} />
      <img src={file("dark")} width={size[0]} height={size[1]} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

function Release({ entry }: { entry: Entry }) {
  const { id, date, part, version, title, text, changes, link } = entry;
  return (
    <article className="release" aria-labelledby={id}>
      <div className="release-when">
        <a href={"#" + id}>
          <time dateTime={date}>{day.format(new Date(date))}</time>
        </a>
        <span className={"release-part " + part.toLowerCase()}>
          <Icon name={part === "Agent" ? "server" : "panel"} size={15} />
          {part}
          {version && <b>{version}</b>}
        </span>
      </div>
      <div className="release-what">
        <h2 id={id}>{title}</h2>
        {text && <p>{text}</p>}
        {entry.image && <Picture {...entry.image} />}
        {changes.length > 0 && (
          <ul>
            {changes.map(([kind, words, pull]) => (
              <li key={words}>
                <span className={"kind kind-" + kind.toLowerCase()}>
                  <Icon name={kinds[kind]} size={13} />
                  {kind}
                </span>
                <span>
                  {words}
                  {pull && (
                    <>
                      {" "}
                      <a href={`${repo}/pull/${pull}`} aria-label={"Pull request " + pull}>
                        #{pull}
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
        {link && (
          <a className="release-more" href={link}>
            Full notes on GitHub
            <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

const parts = ["All", "Panel", "Agent"];

export default function Changelog() {
  const [part, setPart] = useState("All");
  return (
    <>
      <Header />
      <main id="main" className="wrap changelog">
        <header>
          <h1>Changelog</h1>
          <p className="lede">{description}</p>
          <div className="changelog-bar">
            <div role="group" aria-label="Show" className="changelog-parts">
              {parts.map((one) => (
                <button key={one} type="button" aria-pressed={one === part} onClick={() => setPart(one)}>
                  {one}
                </button>
              ))}
            </div>
            <a href={repo + "/blob/main/CHANGELOG.md"}>
              Every change
              <Icon name="external" size={15} />
            </a>
            <a href="/changelog.xml">
              <Icon name="pulse" size={15} />
              RSS
            </a>
          </div>
        </header>
        {part !== "Agent" && (
          <p className="changelog-note">
            <Icon name="info" size={19} />
            <span>
              The first release of the panel, <a href={roadmap}>v0.2</a>, is still in development. What stands under Panel
              is done and will be in it. The agent is out already.
            </span>
          </p>
        )}
        <div className="releases">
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
