import type { ReactNode } from "react";
import { Link } from "react-router";
import { Header } from "~/components/header";
import { Code } from "~/components/code";
import { OneServer, OwnComputer } from "~/components/diagrams";
import InstallPanel from "~/snippets/install-panel.mdx";
import Push from "~/snippets/push.mdx";
import { Icon } from "~/components/icons";
import { Notice } from "~/components/notice";
import { Footer } from "~/components/sections";
import { TextLink } from "~/components/text-link";
import { breadcrumbs, pageMeta, repo } from "~/seo";

const description =
  "Self-host Sokmo: run the panel, connect an Ubuntu server, link a GitHub repository and ship your first Laravel release.";

export function meta() {
  return pageMeta("/get-started", "Get started · Sokmo", description, [
    breadcrumbs([
      ["Sokmo", "/"],
      ["Get started", "/get-started"],
    ]),
  ]);
}

/** One of the two ways to start: a picture, what it is, and the guide. */
function Way({
  picture,
  title,
  to,
  guide,
  children,
}: {
  picture: ReactNode;
  title: string;
  to: string;
  guide: string;
  children: string;
}) {
  return (
    <article className="rounded-[14px] border border-line px-4 pt-4 pb-3 sm:p-6">
      {picture}
      <h2 className="mt-6 mb-1.5 text-[22px]/[1.1] font-[620] tracking-tight">{title}</h2>
      <p className="mb-2 text-[16px]/[1.58] text-pretty text-fg-muted">{children}</p>
      <TextLink to={to}>{guide}</TextLink>
    </article>
  );
}

/** A step: the words at the left, and what one needs for it beside them. */
function Step({
  number,
  title,
  side,
  children,
}: {
  number: string;
  title: string;
  side: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="grid items-start gap-[clamp(24px,5vw,72px)] border-b border-line py-[clamp(40px,5vw,64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <span className="font-(family-name:--mono) text-[13px] text-accent">{number}</span>
        <h2 className="mt-2.5 mb-3 text-[clamp(24px,2.6vw,30px)]/[1.1] font-[620] tracking-tight">{title}</h2>
        {children}
      </div>
      {side}
    </li>
  );
}

function Words({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3.5 text-[16px]/[1.65] text-pretty text-fg-muted md:text-[18px] [&>a]:underline [&>a]:underline-offset-4">
      {children}
    </p>
  );
}

function Need({ what, step, children }: { what: string; step: number; children: string }) {
  return (
    <li className="grid gap-1 px-5 py-4.5">
      <strong className="flex justify-between gap-3">
        {what} <small className="text-[13px]/6 font-[450] text-fg-subtle">{`Step ${step}`}</small>
      </strong>
      <span className="text-[16px]/[1.55] text-fg-muted sm:text-[15px]">{children}</span>
    </li>
  );
}

const templates = [
  ["deploy-php.yml", "Laravel PHP"],
  ["deploy-rust.yml", "Laravel for Rust"],
  ["deploy-go.yml", "Laravel for Go"],
];

function Templates() {
  return (
    <div className="grid gap-3">
      {templates.map(([file, kind]) => (
        <a
          key={file}
          href={repo + "/blob/main/ops/github-actions/" + file}
          className="flex items-center gap-3.5 rounded-xl border border-line bg-panel px-5 py-4.5 hover:border-line-strong"
        >
          <Icon name="build" />
          <span className="grid">
            <strong className="font-(family-name:--mono) text-[14px]">{file}</strong>
            <small className="text-[15px]/[1.55] text-fg-muted">{kind}</small>
          </span>
        </a>
      ))}
    </div>
  );
}

const next = [
  ["/docs/server-roles", "Server roles", "Give PostgreSQL its own server on a private network."],
  ["/docs/agents-and-mcp", "Agents and MCP", "Let Claude Code or Codex read logs, deploy and roll back."],
  ["/docs/security", "Security model", "What the panel and the agent can and can’t do."],
];

function Next() {
  return (
    <section className="wrap py-12 sm:py-[clamp(64px,8vw,96px)]">
      <h2 className="mb-5 text-[22px]/[1.1] font-[620] tracking-[-0.04em]">Next</h2>
      <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line lg:grid-cols-3">
        {next.map(([to, title, text]) => (
          <Link key={to} to={to} className="grid content-start gap-1.5 bg-canvas p-5 hover:bg-panel sm:p-6">
            <strong>{title}</strong>
            <span className="text-[16px]/[1.55] text-fg-muted sm:text-[15px]">{text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function GetStarted() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="wrap pt-9 pb-6 sm:pt-[clamp(56px,8vw,96px)]">
          <h1 className="text-[clamp(38px,5vw,60px)]/[1.05] font-[680] tracking-[-0.04em]">
            Get started with Sokmo
          </h1>
          <p className="mt-4.5 mb-7 max-w-[60ch] text-[clamp(17px,1.6vw,20px)]/[1.55] text-pretty text-fg-muted">
            {description}
          </p>
          <Notice label="Status" className="max-w-[760px]">
            Sokmo is in development and isn’t ready for production. You can test the candidates on a server
            that you can set up again. The first public release will be 1.0.
          </Notice>
        </section>

        <section
          aria-label="Two ways to start"
          className="wrap grid gap-4 pt-6 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]"
        >
          <Way
            picture={<OwnComputer />}
            title="Look around"
            to="/docs/try-sokmo"
            guide="Try Sokmo on your computer"
          >
            One command opens the panel with example data. You rent nothing.
          </Way>
          <Way
            picture={<OneServer />}
            title="Put an app online"
            to="/docs/empty-server-to-first-site"
            guide="See the whole way"
          >
            The panel, your apps and their database share one server, or each gets its own.
          </Way>
        </section>

        <ol className="wrap mt-10 grid border-t border-line sm:mt-16">
          <Step
            number="01"
            title="Check what you need"
            side={
              <ul className="grid divide-y divide-line rounded-xl border border-line">
                <Need what="To run the panel" step={2}>
                  A new x86-64 server with Ubuntu 24.04 or 26.04 LTS and 2 GB of free disk. 1 GB of memory is
                  enough for the panel. Take 2 GB when your apps run there too.
                </Need>
                <Need what="To use another server" step={3}>
                  The same kind of server, for your apps, their database or both. A full machine with a public
                  address, not a container. You sign in as root with an SSH key.
                </Need>
                <Need what="To deploy" step={4}>
                  A GitHub repository with a Laravel app in PHP, Rust or Go.
                </Need>
              </ul>
            }
          >
            <Words>These five steps put an app online.</Words>
          </Step>

          <Step
            number="02"
            title="Install the panel"
            side={
              <div className="grid min-w-0 gap-4">
                <InstallPanel components={{ pre: Code }} />
                <Notice label="Without a domain">
                  <strong>No domain yet?</strong> Use an address that contains the IP address of your server,
                  such as <code>panel-203-0-113-10.sslip.io</code>.
                </Notice>
              </div>
            }
          >
            <Words>
              Sign in to the server and run this line with the newest tag from the{" "}
              <a href={repo + "/releases"}>releases</a>. The installer asks for the domain of the panel, an
              optional email and the web server. Then it shows a private link, where you make your account.
            </Words>
            <TextLink to="/docs/install">Install the panel</TextLink>
          </Step>

          <Step
            number="03"
            title="Connect a server"
            side={
              <Notice label="Before you start" warning>
                Keep a root shell and your provider’s console open until a second SSH connection with your own
                key works.
              </Notice>
            }
          >
            <Words>
              <strong>Only one server?</strong> Skip this step, and choose the server that runs Sokmo when you
              create the site.
            </Words>
            <Words>
              For another server, first add your public SSH key under <strong>Settings → SSH keys</strong>. If
              you sign in to the server with this key, the setup starts by itself.
            </Words>
            <Words>
              Open <strong>Servers</strong>, choose <strong>Add a server</strong> and pick a role. Run the
              one-time command Sokmo gives you on the server. Setup checks the machine, switches SSH to keys
              only and installs PostgreSQL, Nginx or Caddy, and the signed agent. You can add MySQL or MariaDB
              later, on the server’s <strong>Databases</strong> tab or with a new site.
            </Words>
            <TextLink to="/docs/connect-server">Connect a server</TextLink>
          </Step>

          <Step number="04" title="Create a site" side={<Templates />}>
            <Words>
              Pick a repository and branch from GitHub. Sokmo reads what the app is and fills in the form. A
              Laravel PHP app can be built on its own server, with nothing to add.
            </Words>
            <Words>
              For an app in Rust or Go, or if you prefer GitHub Actions, Sokmo writes a build file. Add it to
              the repository as <code>.github/workflows/sokmo.yml</code>. These are the templates.
            </Words>
            <TextLink to="/docs/first-deploy">Your first site and deploy</TextLink>
          </Step>

          <Step number="05" title="Push" side={<Push components={{ pre: Code }} />}>
            <Words>
              GitHub Actions or your own server builds the release. Sokmo verifies it, runs migrations,
              switches traffic and checks <code>/up</code>. If the check fails, the last good release goes
              back automatically, and the Diary says why.
            </Words>
            <TextLink to="/docs/rollbacks">Rollbacks and health checks</TextLink>
          </Step>
        </ol>

        <Next />
      </main>
      <Footer />
    </>
  );
}
