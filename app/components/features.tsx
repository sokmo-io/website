import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "./icons";
import { Lead, Pill, SectionTitle } from "./section";

const quiet = "font-mono text-fg-subtle";

function Cell({
  title,
  text,
  wide,
  children,
}: {
  title: string;
  text: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      className={`flex flex-col gap-4.5 bg-canvas p-5 sm:gap-6 sm:p-7 lg:min-h-62.5 ${wide ? "lg:col-span-2" : ""}`}
    >
      <h3 className="max-w-[46ch] text-base leading-[1.55] font-[450] tracking-[-0.025em] text-pretty text-fg-subtle">
        <strong className="font-semibold text-fg">{title}</strong> {text}
      </h3>
      {children}
    </article>
  );
}

function Example({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="mt-auto grid gap-2.5">
      <figcaption className="text-[12px] text-fg-subtle">{caption}</figcaption>
      {children}
    </figure>
  );
}

const found = [
  ["Laravel", "13"],
  ["PHP", "8.5"],
  ["Inertia with React", "npm"],
  ["Queue and scheduler", "found"],
] as const;

function Repository() {
  return (
    <ul className="grid gap-2.5 text-[14px] text-fg-muted">
      {found.map(([what, value]) => (
        <li key={what} className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5">
          <Icon name="check" size={15} className="text-accent" />
          <span>{what}</span>
          <span className={quiet}>{value}</span>
        </li>
      ))}
    </ul>
  );
}

// The end of security fixes, from php.net. The bar goes from the end of 2025 to the end of 2030.
const phpVersions = [
  ["8.6", 2030, "w-full"],
  ["8.5", 2029, "w-4/5"],
  ["8.4", 2028, "w-3/5"],
  ["8.3", 2027, "w-2/5"],
] as const;

function PhpVersions() {
  return (
    <ul className="grid gap-2.5 text-[14px] text-fg-muted">
      {phpVersions.map(([version, year, width]) => (
        <li key={version} className="grid min-h-6 grid-cols-[max-content_1fr_max-content] items-center gap-3">
          <span className="font-mono">PHP {version}</span>
          <span className="h-2.5 overflow-hidden rounded-[5px] bg-panel" aria-hidden="true">
            <span className={`block h-full rounded-[5px] bg-accent/55 ${width}`} />
          </span>
          <span className={quiet}>Dec {year}</span>
        </li>
      ))}
    </ul>
  );
}

// Who asks, for what, and whether Protection refuses it.
const requests = [
  ["A visitor", "/products", false],
  ["A scanner", "/.env", true],
  ["Too many sign-ins in a minute", "/login", true],
  ["A script that says it is a photo", "/avatar", true],
] as const;

function Requests() {
  return (
    <ul className="grid gap-2.5 text-[14px] text-fg-muted">
      {requests.map(([who, what, refused]) => (
        <li
          key={who}
          className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5 sm:grid-cols-[auto_1fr_110px_80px]"
        >
          <Icon
            name={refused ? "close" : "check"}
            size={15}
            className={refused ? "text-fg-subtle" : "text-accent"}
          />
          <span>{who}</span>
          <span className={`${quiet} max-sm:hidden`}>{what}</span>
          <span className="text-right">{refused ? "Refused" : "Let through"}</span>
        </li>
      ))}
    </ul>
  );
}

const wayOfABackup = [
  { icon: "database", title: "shop", note: "84 MB" },
  { icon: "lock", title: "Encrypted" },
  { icon: "bucket", title: "Your bucket" },
  { icon: "shield", title: "Restored", note: "every table is there", tested: true },
] as const;

function Backups() {
  return (
    <div>
      <ol className="mb-4.5 grid grid-cols-2 gap-4 text-[14px] text-fg sm:grid-cols-4 sm:gap-6.5">
        {wayOfABackup.map((step) => (
          <li
            key={step.title}
            className="relative grid content-start gap-0.5 border-line-strong sm:not-last:after:absolute sm:not-last:after:top-2.25 sm:not-last:after:-right-3.5 sm:not-last:after:left-7.5 sm:not-last:after:border-t sm:not-last:after:border-dashed sm:not-last:after:border-inherit"
          >
            <Icon
              name={step.icon}
              size={18}
              className={`mb-1.5 ${"tested" in step ? "text-accent" : "text-fg-muted"}`}
            />{" "}
            {step.title} {"note" in step && <small className="text-[12px] text-fg-subtle">{step.note}</small>}
          </li>
        ))}
      </ol>
      <ul
        className="grid grid-cols-7 gap-1.5 sm:grid-cols-14"
        aria-label="A backup on each of 14 nights, two of them restored as a test"
      >
        {Array.from({ length: 14 }, (_, i) => {
          const tested = i % 7 === 6;
          return (
            <li
              key={i}
              className={`grid h-8 place-items-center rounded-lg ${
                tested
                  ? "bg-accent/34 text-accent"
                  : "bg-accent/12 text-[color-mix(in_oklab,var(--accent)_75%,var(--bg))]"
              }`}
            >
              <Icon name={tested ? "shield" : "check"} size={14} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// The days with a failed check, counted from the oldest.
const watched = [
  ["shop.example.com", "99.96%", [31, 67]],
  ["api.example.com", "99.98%", [52]],
] as const;

function Uptime() {
  return (
    <div className="grid gap-5">
      {watched.map(([site, share, failed]) => (
        <div key={site}>
          <p className="mb-2.5 flex items-center gap-3 text-[14px] leading-[1.58] text-fg-muted">
            <strong className="font-semibold text-fg">{site}</strong>
            <Pill>Up</Pill>
            <span className={`${quiet} ml-auto`}>{share}</span>
          </p>
          <div className="grid grid-cols-90 gap-px sm:gap-0.75" aria-hidden="true">
            {Array.from({ length: 90 }, (_, i) => (
              <span
                key={i}
                className={`h-8 rounded-[1px] sm:rounded-xs ${failed.some((day) => day === i) ? "bg-[#e3a13f]" : "bg-accent/60"}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const channels = ["Email", "Slack", "Discord", "Telegram", "Webhooks"];

function Channels() {
  return (
    <ul className="mt-auto flex flex-wrap gap-2">
      {channels.map((channel) => (
        <li
          key={channel}
          className="rounded-lg border border-line bg-panel px-2.75 py-1.5 text-[13px] text-fg-muted"
        >
          {channel}
        </li>
      ))}
    </ul>
  );
}

export function Features() {
  return (
    <section id="features" className="wrap pt-14 sm:pt-[clamp(72px,7vw,104px)]">
      <SectionTitle then="Without a single Dockerfile.">
        Everything a Laravel app needs in production.
      </SectionTitle>
      <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line lg:grid-cols-3">
        <Cell
          title="Sokmo reads your repository."
          text="It sees the framework, its version and what the app needs, so you have less to fill in."
        >
          <Example caption="Example · acme/shop">
            <Repository />
          </Example>
        </Cell>
        <Cell
          wide
          title="Backups that are tested."
          text="Encrypted copies of your databases go to your own S3-compatible bucket. Every week Sokmo restores the newest one as a test."
        >
          <Example caption="Example · the last 14 nights">
            <Backups />
          </Example>
        </Cell>
        <Cell
          wide
          title="Protection for each site."
          text="The web server turns away scanners and endless password tries before they reach your app. Watch first, then turn it on."
        >
          <Example caption="Example · Protection is on, with Nginx">
            <Requests />
          </Example>
        </Cell>
        <Cell
          title="PHP for each site."
          text="Pick a version, and set memory, processes and upload size. Sokmo tries a change beside the running site first."
        >
          <Example caption="Security fixes until">
            <PhpVersions />
          </Example>
        </Cell>
        <Cell
          wide
          title="Status pages for your visitors."
          text="Show uptime and incidents on your own domain, with your own logo and colour."
        >
          <Example caption="Example · last 90 days">
            <Uptime />
          </Example>
        </Cell>
        <Cell
          title="Alerts where your team already is."
          text="Failed deploys, sites that are down and disks that fill up."
        >
          <Channels />
        </Cell>
      </div>
      <Lead quiet className="mt-6 max-w-[110ch]">
        Also in Sokmo: Redis and Laravel Horizon, server metrics, logs, queues, environment and one-click
        updates.{" "}
        <Link className="text-fg underline underline-offset-4" to="/docs">
          See the documentation
        </Link>
      </Lead>
    </section>
  );
}
