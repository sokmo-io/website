import { Link } from "react-router";
import { Header } from "~/components/header";
import { Code } from "~/components/code";
import { Icon } from "~/components/icons";
import { Footer, useSectionMotion } from "~/components/sections";
import { pageMeta, repo } from "~/seo";
import "./home.css";

const description =
  "Self-host Sokmo: run the panel, connect an Ubuntu server, link a GitHub repository and ship your first Laravel release.";

export function meta() {
  return pageMeta("/get-started", "Get started · Sokmo", description);
}

export default function GetStarted() {
  useSectionMotion();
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
              Sokmo is in development and isn’t ready for production. Today you run the panel from
              source. A one-line installer and self-update come in v0.2.
            </p>
          </aside>
        </section>

        <ol className="wrap start-steps">
          <li className="reveal">
            <div className="start-copy">
              <span className="step-number mono">01</span>
              <h2>Check what you need</h2>
              <p>One machine for the panel, one server for your apps and a repository to deploy.</p>
            </div>
            <ul className="needs">
              <li>
                <strong>The panel</strong>
                <span>Rust 1.99 or later, Node.js with npm, and PostgreSQL.</span>
              </li>
              <li>
                <strong>A server</strong>
                <span>
                  x86-64, Ubuntu 24.04 or 26.04 LTS with systemd, at least 1 GB of memory and 2 GB of
                  free disk. Start with a fresh one.
                </span>
              </li>
              <li>
                <strong>An app</strong>
                <span>A Laravel for Rust or Laravel for Go app in a GitHub repository.</span>
              </li>
            </ul>
          </li>

          <li className="reveal">
            <div className="start-copy">
              <span className="step-number mono">02</span>
              <h2>Run the panel</h2>
              <p>
                Set <code>DATABASE_URL</code> in <code>.env</code> to your PostgreSQL database, then
                start the server, the queue worker and Vite together. Open{" "}
                <code>http://localhost:8000</code> and create the owner account.
              </p>
              <Link className="text-link" to="/docs/run-locally">
                Run Sokmo locally <Icon name="arrow" size={16} />
              </Link>
            </div>
            <Code>
              <code>{`git clone https://github.com/sokmo-io/sokmo.git
cd sokmo
cp .env.example .env
npm install
cargo run -- key:generate
cargo run -- migrate
npm run dev`}</code>
            </Code>
          </li>

          <li className="reveal">
            <div className="start-copy">
              <span className="step-number mono">03</span>
              <h2>Connect a server</h2>
              <p>
                Open <strong>Servers</strong>, choose <strong>Add a server</strong> and pick a role.
                Run the one-time command Sokmo gives you on the server. Setup checks the machine,
                switches SSH to keys only and installs PostgreSQL, Caddy and the signed agent.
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

          <li className="reveal">
            <div className="start-copy">
              <span className="step-number mono">04</span>
              <h2>Create a site</h2>
              <p>
                Pick a repository and branch from GitHub and name the site, for example{" "}
                <code>shop-api</code>. Copy the build workflow for your framework into the repository
                as <code>.github/workflows/sokmo.yml</code>.
              </p>
              <Link className="text-link" to="/docs/first-deploy">
                Your first site and deploy <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="files">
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

          <li className="reveal">
            <div className="start-copy">
              <span className="step-number mono">05</span>
              <h2>Push</h2>
              <p>
                GitHub Actions builds the release. Sokmo verifies it, runs migrations, switches traffic
                and checks <code>/up</code>. If the check fails, the last good release goes back
                automatically, and the Diary says why.
              </p>
              <Link className="text-link" to="/docs/rollbacks">
                Rollbacks and health checks <Icon name="arrow" size={16} />
              </Link>
            </div>
            <Code>
              <code>{`git push origin main`}</code>
            </Code>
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
