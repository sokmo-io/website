import { Link } from "react-router";
import { Header } from "~/components/header";
import { Code } from "~/components/code";
import { OneServer, OwnComputer } from "~/components/diagrams";
import InstallPanel from "~/snippets/install-panel.mdx";
import Push from "~/snippets/push.mdx";
import { Icon } from "~/components/icons";
import { Footer } from "~/components/sections";
import { breadcrumbs, pageMeta, repo } from "~/seo";
import "./home.css";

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

export default function GetStarted() {
  return (
    <>
      <Header />
      <main id="main" className="home start">
        <section className="wrap start-head">
          <h1>Get started with Sokmo</h1>
          <p className="lede">{description}</p>
          <aside className="notice" aria-label="Status">
            <Icon name="info" />
            <p>
              Sokmo is in development and isn’t ready for production. You can test the candidates on a server
              that you can set up again. The first public release will be 1.0.
            </p>
          </aside>
        </section>

        <section className="wrap ways" aria-label="Two ways to start">
          <article>
            <OwnComputer />
            <h2>Look around</h2>
            <p>One command opens the panel with example data. You rent nothing.</p>
            <Link className="text-link" to="/docs/try-sokmo">
              Try Sokmo on your computer <Icon name="arrow" size={16} />
            </Link>
          </article>
          <article>
            <OneServer />
            <h2>Put an app online</h2>
            <p>The panel, your apps and their database share one server, or each gets its own.</p>
            <Link className="text-link" to="/docs/empty-server-to-first-site">
              See the whole way <Icon name="arrow" size={16} />
            </Link>
          </article>
        </section>

        <ol className="wrap start-steps">
          <li>
            <div className="start-copy">
              <span className="step-number mono">01</span>
              <h2>Check what you need</h2>
              <p>These five steps put an app online.</p>
            </div>
            <ul className="needs">
              <li>
                <strong>
                  To run the panel <small>Step 2</small>
                </strong>
                <span>
                  A new x86-64 server with Ubuntu 24.04 or 26.04 LTS and 2 GB of free disk. 1 GB of memory is enough for
                  the panel. Take 2 GB when your apps run there too.
                </span>
              </li>
              <li>
                <strong>
                  To use another server <small>Step 3</small>
                </strong>
                <span>
                  The same kind of server, for your apps, their database or both. A full machine with a public address,
                  not a container. You sign in as root with an SSH key.
                </span>
              </li>
              <li>
                <strong>
                  To deploy <small>Step 4</small>
                </strong>
                <span>A GitHub repository with a Laravel app in PHP, Rust or Go.</span>
              </li>
            </ul>
          </li>

          <li>
            <div className="start-copy">
              <span className="step-number mono">02</span>
              <h2>Install the panel</h2>
              <p>
                Sign in to the server and run this line with the newest tag from the{" "}
                <a href={repo + "/releases"}>releases</a>. The installer asks for the domain of the panel, an optional
                email and the web server. Then it shows a private link, where you make your account.
              </p>
              <Link className="text-link" to="/docs/install">
                Install the panel <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="start-side">
              <InstallPanel components={{ pre: Code }} />
              <aside className="notice" aria-label="Without a domain">
                <Icon name="info" />
                <p>
                  <strong>No domain yet?</strong> Use an address that contains the IP address of your server, such
                  as <code>panel-203-0-113-10.sslip.io</code>.
                </p>
              </aside>
            </div>
          </li>

          <li>
            <div className="start-copy">
              <span className="step-number mono">03</span>
              <h2>Connect a server</h2>
              <p>
                <strong>Only one server?</strong> Skip this step, and choose the server that runs Sokmo when you create
                the site.
              </p>
              <p>
                For another server, first add your public SSH key under <strong>Settings → SSH keys</strong>. If you sign in to the
                server with this key, the setup starts by itself.
              </p>
              <p>
                Open <strong>Servers</strong>, choose <strong>Add a server</strong> and pick a role.
                Run the one-time command Sokmo gives you on the server. Setup checks the machine,
                switches SSH to keys only and installs PostgreSQL, Nginx or Caddy, and the signed agent.
                You can add MySQL or MariaDB later, on the server’s <strong>Databases</strong> tab or with a new
                site.
              </p>
              <Link className="text-link" to="/docs/connect-server">
                Connect a server <Icon name="arrow" size={16} />
              </Link>
            </div>
            <aside className="notice warn" aria-label="Before you start">
              <Icon name="warning" />
              <p>
                Keep a root shell and your provider’s console open until a second SSH connection with
                your own key works.
              </p>
            </aside>
          </li>

          <li>
            <div className="start-copy">
              <span className="step-number mono">04</span>
              <h2>Create a site</h2>
              <p>
                Pick a repository and branch from GitHub. Sokmo reads what the app is and fills in the
                form. A Laravel PHP app can be built on its own server, with nothing to add.
              </p>
              <p>
                For an app in Rust or Go, or if you prefer GitHub Actions, Sokmo writes a build file. Add it to the repository
                as <code>.github/workflows/sokmo.yml</code>. These are the templates.
              </p>
              <Link className="text-link" to="/docs/first-deploy">
                Your first site and deploy <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="files">
              <a href={repo + "/blob/main/ops/github-actions/deploy-php.yml"}>
                <Icon name="build" />
                <span>
                  <strong>deploy-php.yml</strong>
                  <small>Laravel PHP</small>
                </span>
              </a>
              <a href={repo + "/blob/main/ops/github-actions/deploy-rust.yml"}>
                <Icon name="build" />
                <span>
                  <strong>deploy-rust.yml</strong>
                  <small>Laravel for Rust</small>
                </span>
              </a>
              <a href={repo + "/blob/main/ops/github-actions/deploy-go.yml"}>
                <Icon name="build" />
                <span>
                  <strong>deploy-go.yml</strong>
                  <small>Laravel for Go</small>
                </span>
              </a>
            </div>
          </li>

          <li>
            <div className="start-copy">
              <span className="step-number mono">05</span>
              <h2>Push</h2>
              <p>
                GitHub Actions or your own server builds the release. Sokmo verifies it, runs migrations,
                switches traffic and checks <code>/up</code>. If the check fails, the last good release goes back
                automatically, and the Diary says why.
              </p>
              <Link className="text-link" to="/docs/rollbacks">
                Rollbacks and health checks <Icon name="arrow" size={16} />
              </Link>
            </div>
            <Push components={{ pre: Code }} />
          </li>
        </ol>

        <section className="wrap next">
          <h2>Next</h2>
          <div className="next-links">
            <Link to="/docs/server-roles">
              <strong>Server roles</strong>
              <span>Give PostgreSQL its own server on a private network.</span>
            </Link>
            <Link to="/docs/agents-and-mcp">
              <strong>Agents and MCP</strong>
              <span>Let Claude Code or Codex read logs, deploy and roll back.</span>
            </Link>
            <Link to="/docs/security">
              <strong>Security model</strong>
              <span>What the panel and the agent can and can’t do.</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
