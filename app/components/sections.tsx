import { Link } from "react-router";
import { FromOneServer } from "./diagrams";
import { Brand, Github, Icon } from "./icons";
import { Lead, Pill, SectionTitle, StartButtons } from "./section";
import { Dot, InDevelopment } from "./status";
import { TextLink } from "./text-link";
import { repo, roadmap } from "~/seo";

export function Announcement() {
  return (
    <a
      className="group flex min-h-11 items-center justify-center gap-2.5 border-b border-line bg-panel px-4 py-2 text-center text-[14px] text-fg-muted max-sm:flex-wrap max-sm:gap-x-2 max-sm:gap-y-0.5 max-sm:text-[13px]"
      href={roadmap}
    >
      <Dot />
      <span>
        <strong className="font-semibold text-fg">Sokmo</strong> is in development.
        <span className="max-sm:hidden"> The first public release will be 1.0.</span>
      </span>
      <span className="inline-flex items-center gap-1 font-[550] text-accent">
        <span className="sm:hidden">Roadmap</span>
        <span className="max-sm:hidden">Follow the roadmap</span>
        <Icon
          name="arrow"
          size={15}
          className="transition-transform duration-200 ease-(--ease) motion-safe:group-hover:translate-x-0.75"
        />
      </span>
    </a>
  );
}

function RunsOn({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="border-t border-line pt-5 max-sm:first:border-t-0">
      <h2 className="mb-2.5 text-[15px] leading-[1.4] font-medium tracking-normal text-fg-subtle sm:mb-3.5 sm:text-[13px]">
        {title}
      </h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-fg-muted sm:gap-x-7 sm:gap-y-2.5 sm:text-[17px]">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export function Platforms() {
  return (
    <section className="wrap grid gap-5 sm:grid-cols-2 sm:gap-px sm:pt-10" aria-label="Where Sokmo runs">
      <RunsOn
        title="For your own Ubuntu 24.04 or 26.04 server"
        names={["DigitalOcean", "Hetzner", "AWS", "Your own hardware"]}
      />
      <RunsOn title="Built for Laravel" names={["Laravel PHP", "Laravel for Rust", "Laravel for Go"]} />
    </section>
  );
}

const steps = [
  {
    title: "Connect a server",
    text: "Run one command on a fresh Ubuntu server. Sokmo checks it, switches SSH to keys only and installs a database, Nginx or Caddy, and its signed agent.",
    visual: (
      <>
        <Icon name="server" size={17} />
        <span className="font-mono">sg-prod-1</span>
        <Pill>Ready</Pill>
      </>
    ),
  },
  {
    title: "Link a repository",
    text: "Pick a repository and branch. Sokmo reads what the app is and what it uses, fills in the form and writes a build file if the app needs one.",
    visual: (
      <>
        <Github />
        <span className="font-mono">acme/shop-api</span>
        <span className="ml-auto rounded-md border border-line-strong px-2 py-0.5 font-mono text-[12px] text-fg-muted">
          main
        </span>
      </>
    ),
  },
  {
    title: "Push to deploy",
    text: "GitHub Actions or your own server builds the release. Sokmo verifies it, migrates, switches traffic and checks /up. If the new release is at fault, the last good one comes back.",
    visual: (
      <>
        <Pill>Live</Pill>
        <span className="font-mono text-fg-subtle">/up 200 · 59 ms</span>
      </>
    ),
  },
];

export function Steps() {
  return (
    <section id="how" className="wrap pt-14 sm:pt-[clamp(72px,7vw,104px)]">
      <SectionTitle then="Add more when you need them.">Start with one server.</SectionTitle>
      <FromOneServer />
      <ol className="mb-7 grid overflow-hidden rounded-[14px] border border-line lg:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col gap-2.5 p-5 not-first:border-t not-first:border-line sm:p-7 lg:not-first:border-t-0 lg:not-first:border-l"
          >
            <span className="font-mono text-[13px] text-accent">0{i + 1}</span>
            <h3 className="text-[19px] font-[620] tracking-[-0.025em]">{step.title}</h3>
            <p className="mb-2 max-w-[68ch] leading-[1.6] text-pretty text-fg-muted">{step.text}</p>
            <div className="mt-auto flex min-h-13 items-center gap-2.5 rounded-[10px] border border-line bg-panel px-3.5 text-[14px]">
              {step.visual}
            </div>
          </li>
        ))}
      </ol>
      <TextLink to="/get-started">Read the full guide</TextLink>
    </section>
  );
}

const guards = [
  ["A closed firewall", "Sokmo opens only SSH, HTTP and HTTPS, and fail2ban blocks repeated failed logins."],
  ["One small, signed agent", "The panel's only root access. It accepts a fixed list of actions."],
  ["Keys only, checked first", "Sokmo confirms your key works before it turns password login off."],
  ["Passkeys and second factors", "Owners and admins sign in with a passkey or an authenticator code."],
  [
    "Each site on its own",
    "Its own Unix user unless you choose to share one, with limits on memory and tasks. It cannot connect to the ports of another site.",
  ],
  ["Every action recorded", "People, agents and Sokmo itself, in the Diary."],
] as const;

export function Guards() {
  return (
    <ul className="grid gap-5.5 max-lg:border-t max-lg:border-line max-lg:pt-7">
      {guards.map(([title, text]) => (
        <li key={title} className="flex items-start gap-3">
          <Icon name="check" size={17} className="mt-0.75 text-accent" />
          <div>
            <strong className="mb-1 block font-semibold">{title}</strong>
            <span className="leading-[1.55] text-pretty text-fg-muted">{text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

const faqs = [
  [
    "Is Sokmo ready for production?",
    "Not yet. Sokmo is in active development, and 1.0 will be the first public release. Nobody outside the project has reviewed its security yet. Every change runs through automatic tests, and we try Sokmo on real Ubuntu servers at DigitalOcean.",
  ],
  [
    "Which apps can I deploy?",
    "Laravel PHP, with PHP 8.3 to 8.6, Laravel for Rust and Laravel for Go. Other web apps are planned.",
  ],
  [
    "Which servers can I use?",
    "Any x86-64 server running Ubuntu 24.04 or 26.04 LTS with at least 1 GB of memory, from DigitalOcean, Hetzner, AWS or your own hardware. It has to be a full machine that the panel can reach. Containers don’t work.",
  ],
  [
    "Do I need Docker?",
    "No. Apps run as systemd services behind Nginx or Caddy, with HTTPS certificates that renew automatically.",
  ],
  [
    "Can Sokmo and my sites share one server?",
    "Yes. A server with 2 GB of memory holds the panel, the database and a few small sites. If that server breaks, it takes both. A server of its own for the panel is the safer choice.",
  ],
  [
    "Can the database have its own server?",
    "Yes. Keep the app and the database on one machine, or give the database its own server. The app reaches it over a private network or a checked TLS connection.",
  ],
  [
    "What does it cost?",
    "Sokmo is free and open source under the MIT licence. You pay only your server provider. Sokmo Cloud, a hosted panel, is coming later.",
  ],
  [
    "What happens if the panel goes offline?",
    "Your sites keep running: they are services on your own servers. New deploys and monitoring go on when the panel is back. A deploy that was cut off is marked as failed, and you start it again.",
  ],
] as const;

export function Faq() {
  return (
    <section id="faq" className="wrap pt-14 sm:pt-[clamp(72px,7vw,104px)]">
      <SectionTitle then="Anything else, ask on GitHub.">Questions, answered.</SectionTitle>
      <div className="mb-7 border-t border-line">
        {faqs.map(([q, a]) => (
          <details
            key={q}
            className="group border-b border-line motion-safe:details-content:grid motion-safe:details-content:grid-rows-[0fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-240 motion-safe:details-content:ease-(--ease) motion-safe:open:details-content:grid-rows-[1fr]"
          >
            <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-3.5 text-base font-[560] text-balance sm:text-[17px] [&::-webkit-details-marker]:hidden">
              {q}
              <Icon
                name="plus"
                size={18}
                className="text-fg-subtle transition-transform duration-200 ease-(--ease) group-open:rotate-45"
              />
            </summary>
            <div className="min-h-0 overflow-hidden">
              <p className="mb-5.5 max-w-[68ch] leading-[1.65] text-pretty text-fg-muted">{a}</p>
            </div>
          </details>
        ))}
      </div>
      <TextLink to={repo + "/discussions"}>Ask in GitHub Discussions</TextLink>
    </section>
  );
}

const inText = "text-fg underline underline-offset-4";

export function CtaBand() {
  return (
    <section className="mt-14 border-t border-line py-14 text-center sm:mt-[clamp(72px,8vw,112px)] sm:py-[clamp(80px,9vw,120px)]">
      <div className="wrap">
        <h2 className="mb-9 text-[clamp(34px,5vw,60px)] leading-[1.05] font-[680] tracking-[-0.04em] text-balance">
          Your servers. Your apps.
          <br />
          <span className="text-fg-subtle">Deploys that check themselves.</span>
        </h2>
        <StartButtons />
        <Lead quiet className="mt-7">
          Open source under the{" "}
          <a className={inText} href={repo + "/blob/main/LICENSE"}>
            MIT licence
          </a>
          . See the{" "}
          <a className={inText} href={roadmap}>
            roadmap
          </a>
          .
        </Lead>
      </div>
    </section>
  );
}

const columns = [
  {
    title: "Product",
    links: [
      ["Features", "/#features"],
      ["Deploys", "/#deploy"],
      ["Security", "/#security"],
      ["Sokmo Cloud", "/#cloud"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Get started", "/get-started"],
      ["Documentation", "/docs"],
      ["Agents and MCP", "/docs/agents-and-mcp"],
      ["Changelog", "/changelog"],
    ],
  },
  {
    title: "Project",
    links: [
      ["GitHub", repo],
      ["Roadmap", roadmap],
      ["Discussions", repo + "/discussions"],
      ["Report a problem", repo + "/issues"],
      ["Brand", "/brand"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/privacy"],
      ["Cookies", "/cookies"],
      ["Your data rights", "/data-rights"],
      ["Terms", "/terms"],
      ["Acceptable use", "/acceptable-use"],
      ["Security policy", "/security"],
      ["Licence", repo + "/blob/main/LICENSE"],
    ],
  },
] as const;

const footerLink =
  "inline-flex min-h-11 items-center transition-colors duration-160 ease-out hover:text-fg hover:duration-0 sm:min-h-8.5";

export function Footer() {
  return (
    <footer className="border-t border-line pt-12 pb-8 text-[14px] text-fg-muted lg:pt-16">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:gap-10">
          <div className="col-span-full text-fg lg:col-span-1">
            <Brand />
            <p className="mt-3 max-w-[26ch] leading-[1.6] text-fg-muted">
              The open-source server panel for Laravel apps.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col items-start gap-0.5">
              <h2 className="mb-2 font-semibold text-fg">{col.title}</h2>
              {col.links.map(([label, href]) =>
                href.startsWith("/") && !href.includes("#") ? (
                  <Link key={label} to={href} className={footerLink}>
                    {label}
                  </Link>
                ) : (
                  <a key={label} href={href} className={footerLink}>
                    {label}
                  </a>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] sm:mt-14 sm:flex-row sm:gap-3">
          <span>© 2026–present Sokmo. MIT licence.</span>
          <InDevelopment />
        </div>
      </div>
    </footer>
  );
}
