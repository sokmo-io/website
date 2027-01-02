import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { logos, marks, pictures, pitu, zip, type Logo } from "~/brand";
import { TableOfContents, useCurrentHeading } from "~/components/docs/toc";
import { Header } from "~/components/header";
import { Icon, type IconName } from "~/components/icons";
import { Footer } from "~/components/sections";
import { image } from "~/images";
import { breadcrumbs, pageMeta, repo } from "~/seo";
import { themes } from "~/theme";
import "./brand.css";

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

type Copier = (text: string, name?: string) => void;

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

type Last = ReturnType<typeof useCopy>["last"];

function CopyValue({ value, last, copy }: { value: string; last: Last; copy: Copier }) {
  const done = last.text === value;
  const failed = last.text === "failed:" + value;
  return (
    <button type="button" className="kit-value" data-done={done || undefined} onClick={() => copy(value)}>
      {!done && !failed && <span className="sr-only">Copy </span>}
      <span>{done ? "Copied" : failed ? "Copy failed" : value}</span>
      <Icon name={done ? "check" : "copy"} size={15} />
    </button>
  );
}

/** The real file for the light or dark theme of the reader. */
function Themed({ file, size, alt = "" }: { file: "logo" | "mark"; size: [number, number]; alt?: string }) {
  return (
    <span className="themed">
      {themes.map((theme) => (
        <img
          key={theme}
          className={"only-" + theme}
          src={`/brand/sokmo-${file}-on-${theme}.svg`}
          width={size[0]}
          height={size[1]}
          alt={alt}
        />
      ))}
    </span>
  );
}

function Download({ href, name, type, what }: { href: string; name?: string; type: string; what: string }) {
  return (
    <a className="kit-file" href={href} download={name ?? true}>
      <Icon name="download" size={15} />
      <span className="sr-only">Download {what} as </span>
      {type}
    </a>
  );
}

/** "wide": two large ones. "marks": four beside each other, rows on a phone. "rows": always rows. */
function Tiles({ items, kind }: { items: Logo[]; kind: "wide" | "marks" | "rows" }) {
  return (
    <ul className={"kit-tiles " + kind}>
      {items.map(({ file, title, text, label, on }) => (
        <li key={file}>
          <div className={"kit-art on-" + on}>
            <img src={`/brand/${file}.svg`} width={kind === "wide" ? 281 : 96} height={kind === "wide" ? 64 : 96} alt="" />
          </div>
          <div className="kit-caption">
            <p>
              <strong>{title}</strong>
              <span>{text}</span>
            </p>
            <div className="kit-files">
              {["svg", "png"].map((type) => (
                <Download
                  key={type}
                  href={`/brand/${file}.${type}`}
                  type={type.toUpperCase()}
                  what={label}
                />
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, text, children }: { id: string; title: string; text?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {text && <p className="kit-lede">{text}</p>}
      {children}
    </section>
  );
}

function ClearSpace() {
  return (
    <figure className="kit-card kit-space">
      <div className="kit-measured" aria-hidden="true">
        <div className="kit-side">
          <i>½</i>
          <i>1</i>
          <i>½</i>
        </div>
        <div className="kit-zone">
          <div>
            <Themed file="logo" size={[369, 84]} />
          </div>
        </div>
        <div className="kit-base">
          <i>½</i>
          <i>½</i>
        </div>
        <div className="kit-beside">
          <b />
          <b />
          <b />
          <b />
          <b />
        </div>
      </div>
      <figcaption>
        <strong>Clear space</strong>
        <span>On every side, keep at least half the height of the mark empty. Text and pictures start outside it.</span>
      </figcaption>
    </figure>
  );
}

function SmallestSize() {
  return (
    <figure className="kit-card kit-sizes">
      <ul>
        {[32, 24, 16].map((size) => (
          <li key={size} className={"size-" + size}>
            <Themed file="logo" size={[(184.37 / 42) * size, size].map(Math.round) as [number, number]} />
            <Themed file="mark" size={[size, size]} />
            <span>
              <span className="sr-only">The logo and the mark at </span>
              {size} px
            </span>
          </li>
        ))}
      </ul>
      <figcaption>
        <strong>Smallest size</strong>
        <span>16 px tall. No room for the logo? Use the mark.</span>
      </figcaption>
    </figure>
  );
}

const colours = [
  { name: "Teal", hex: "#2BCCB4", rgb: "43, 204, 180", use: "The mark on dark", id: "teal" },
  { name: "Deep teal", hex: "#028779", rgb: "2, 135, 121", use: "The mark on light, or when unsure", id: "deep" },
  { name: "Near-black", hex: "#171819", rgb: "23, 24, 25", use: "The word on light", id: "black" },
  { name: "White", hex: "#FFFFFF", rgb: "255, 255, 255", use: "The word on dark", id: "white" },
];

function Mark({ children }: { children?: ReactNode }) {
  return (
    <svg className="kit-mark" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">
      {children}
      <path className="top" d="M11 21A18 18 0 0 1 47 21Z" />
      <path className="bottom" d="M1 27H37A18 18 0 0 1 1 27Z" />
    </svg>
  );
}

/** The tick and the cross are read out as words. */
function Verdict({ ok, say = ok ? "Right" : "Wrong", children }: { ok: boolean; say?: string; children: ReactNode }) {
  return (
    <span className={ok ? "kit-verdict ok" : "kit-verdict no"}>
      <Icon name={ok ? "check" : "close"} size={12} />
      <span className="sr-only">{say}: </span>
      <span>{children}</span>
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
];

const wrong: [id: string, text: string][] = [
  ["stretched", "Don’t stretch it"],
  ["mirrored", "Don’t mirror or turn it"],
  ["recoloured", "Don’t change its colours"],
  ["effects", "Don’t add effects"],
  ["retyped", "Don’t retype the word"],
  ["light", "Don’t use teal on white"],
  ["boxed", "Don’t put it in a shape"],
];

function Wrong({ id }: { id: string }) {
  if (id === "stretched") return <Themed file="logo" size={[132, 30]} />;
  if (id === "mirrored") return <Themed file="mark" size={[64, 64]} />;
  if (id === "effects")
    return (
      <Mark>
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
        <Mark />
        <b>Sokmo</b>
      </>
    );
  return <Mark />;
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
  ["Pitu by Sokmo", true, "The first time you name it, for readers who may not know it. After that, Pitu is enough."],
  ["SOKMO, SokMo", false, "Never with more than one capital."],
];

const sentence =
  "Sokmo is an open-source, self-hosted server panel that deploys Laravel apps from GitHub to your own Ubuntu servers and monitors both.";
const paragraph =
  "Sokmo is an open-source, self-hosted server panel for Laravel apps in PHP, Rust and Go. It sets up your Ubuntu servers over SSH, deploys releases from GitHub and checks the health of each one. If the new release is at fault, it goes back to the last good one. It also monitors your sites and servers. Sokmo has the MIT licence and is still in development: the first public release, 1.0, is not out yet.";

function Words({ title, text, last, copy }: { title: string; text: string; last: Last; copy: Copier }) {
  const done = last.text === text;
  const failed = last.text === "failed:" + text;
  return (
    <div className="kit-card kit-words">
      <h3>{title}</h3>
      <p>{text}</p>
      <button type="button" className="kit-file" data-done={done || undefined} onClick={() => copy(text, title)}>
        <Icon name={done ? "check" : "copy"} size={15} />
        {done ? "Copied" : failed ? "Copy failed" : "Copy"}
        <span className="sr-only"> {title.toLowerCase()}</span>
      </button>
    </div>
  );
}

const permissions: [title: string, icon: IconName, items: string[]][] = [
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

function Shots({ theme }: { theme: "light" | "dark" }) {
  const { desktop, phone } = pictures;
  return (
    <li>
      <div className={"kit-shots shots-" + theme}>
        <img
          src={image(`desktop-${theme}-960.webp`)}
          width={desktop.size[0]}
          height={desktop.size[1]}
          alt={`A site in Sokmo on a desktop, ${theme} theme: its answer times, its uptime and its last deploy.`}
          loading="lazy"
          decoding="async"
        />
        <img
          src={image(`phone-${theme}-390.webp`)}
          width={phone.size[0]}
          height={phone.size[1]}
          alt={`The list of sites in Sokmo on a phone, ${theme} theme.`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="kit-caption">
        {(["desktop", "phone"] as const).map((device) => {
          const file = `sokmo-${device}-${theme}`;
          const what = `the ${theme} picture of the ${device} view`;
          return (
            <div key={device}>
              <p>
                <strong>
                  {pictures[device].title}, {theme}
                </strong>
                <span>{pictures[device].size.join(" × ")}</span>
              </p>
              <div className="kit-files">
                <Download href={`/brand/${file}.png`} type="PNG" what={what} />
                <Download href={image(`${device}-${theme}.webp`)} name={file + ".webp"} type="WebP" what={what} />
              </div>
            </div>
          );
        })}
      </div>
    </li>
  );
}

export default function BrandPage() {
  const current = useCurrentHeading(headings);
  const { last, copy } = useCopy();
  return (
    <>
      <Header />
      <main id="main" className="wrap kit">
        <header>
          <div>
            <h1>Brand</h1>
            <p className="lede">{description}</p>
          </div>
          <p className="kit-all">
            <a className="button primary" href={"/brand/" + zip.file} download>
              <Icon name="download" size={18} />
              Download everything
            </a>
            <span>ZIP, {zip.size}, with every logo and picture</span>
          </p>
          <div className="kit-stage">
            <div>
              <Themed file="logo" size={[527, 120]} alt="The logo of Sokmo: the mark and the word sokmo." />
            </div>
            <div className="on-teal">
              <img src="/brand/sokmo-mark-white.svg" width="176" height="176" alt="The mark alone, in white on teal." />
            </div>
          </div>
        </header>
        <div className="kit-body">
          <TableOfContents headings={headings} current={current} label="On this page" />
          <div className="kit-sections">
            <Section
              id="logo"
              title="Logo and mark"
              text="Two half-discs, one step apart: two servers, or the new release beside the last good one. Use the logo where there is room, and the mark where there is not."
            >
              <h3>Logo</h3>
              <Tiles items={logos} kind="wide" />
              <h3>Mark</h3>
              <Tiles items={marks} kind="marks" />
            </Section>

            <Section id="space" title="Space and size">
              <ClearSpace />
              <SmallestSize />
            </Section>

            <Section id="colours" title="Colours" text="Press a value to copy it.">
              <ul className="kit-card kit-palette">
                {colours.map(({ name, hex, rgb, use, id }) => (
                  <li key={id}>
                    <span className={"kit-swatch fill-" + id} aria-hidden="true" />
                    <div>
                      <strong>{name}</strong>
                      <p>{use}</p>
                      <CopyValue value={hex} last={last} copy={copy} />
                      <CopyValue value={rgb} last={last} copy={copy} />
                    </div>
                  </li>
                ))}
              </ul>
              <h3>Teal for the logo, teal for text</h3>
              <p className="kit-lede">
                A logo is clear from a contrast of 3:1, small text needs 4.5:1. So text and links have their own teal:
                darker on white, lighter on dark.
              </p>
              <div className="kit-grounds">
                {grounds.map(({ id, title, marks, text }) => (
                  <div key={id} className={"on-" + id}>
                    <h4>{title}</h4>
                    <ul>
                      {marks.map((one) => (
                        <li key={one.id} className={"ink-" + one.id}>
                          <Mark />
                          <strong>{one.name}</strong>
                          <Verdict ok={one.ok} say="Contrast">
                            {one.ratio}
                          </Verdict>
                        </li>
                      ))}
                    </ul>
                    <div className="kit-ink">
                      <p>
                        <span>Text and links</span>
                        <Verdict ok say="Contrast">
                          {text.ratio}
                        </Verdict>
                      </p>
                      <CopyValue value={text.hex} last={last} copy={copy} />
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="avoid" title="What not to do">
              <ul className="kit-dont">
                <li className="ok">
                  <div className="kit-art" aria-hidden="true">
                    <Themed file="logo" size={[132, 30]} />
                    <Icon name="check" size={13} />
                  </div>
                  <p>Use the file as it is</p>
                </li>
                {wrong.map(([id, text]) => (
                  <li key={id}>
                    <div className={"kit-art wrong-" + id} aria-hidden="true">
                      <Wrong id={id} />
                      <Icon name="close" size={13} />
                    </div>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="name" title="The name">
              <dl className="kit-card kit-names">
                {names.map(([name, ok, text]) => (
                  <div key={name} className={ok ? undefined : "no"}>
                    <dt>
                      <Verdict ok={ok}>{name}</Verdict>
                    </dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="kit-pair">
                <Words title="One sentence" text={sentence} last={last} copy={copy} />
                <Words title="One paragraph" text={paragraph} last={last} copy={copy} />
              </div>
            </Section>

            <Section id="use" title="What you may do" text="With the name and the logo of Sokmo and Pitu.">
              <div className="kit-three">
                {permissions.map(([title, icon, items]) => (
                  <div key={title} className={"kit-card kit-may may-" + icon}>
                    <h3>{title}</h3>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>
                          <Icon name={icon} size={18} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="kit-card kit-ask">
                <p>
                  The code has the <a href={repo + "/blob/main/LICENSE"}>MIT licence</a>. That licence does not cover the
                  name and the logo. The rules are also in our <Link to="/terms#name-and-logo">Terms of use</Link> and{" "}
                  <Link to="/acceptable-use#what-is-not">Acceptable use</Link>.
                </p>
                <a className="button small" href={repo + "/discussions"}>
                  Ask on GitHub
                  <Icon name="external" size={15} />
                </a>
              </div>
            </Section>

            <Section
              id="pitu"
              title="Pitu"
              text="The web server we write in Rust, for Sokmo and on its own. It is still experimental. Around its logo, keep the height of the t empty. Smallest size: 20 px tall, the icon 16 px."
            >
              <Tiles items={pitu} kind="rows" />
              <a className="text-link" href="https://pitu.sokmo.io">
                Visit pitu.sokmo.io <Icon name="arrow" size={16} />
              </a>
            </Section>

            <Section
              id="pictures"
              title="Pictures"
              text="The panel with example sites, on a desktop and on a phone. For articles and talks."
            >
              <ul className="kit-tiles wide shots">
                <Shots theme="light" />
                <Shots theme="dark" />
              </ul>
            </Section>
          </div>
        </div>
        <span role="status" className="sr-only">
          {last.status}
        </span>
      </main>
      <Footer />
    </>
  );
}
