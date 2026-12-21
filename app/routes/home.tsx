import { useEffect } from "react";
import { Link } from "react-router";
import { Brand, Icon } from "~/components/icons";
import { Header } from "~/components/header";
import { Hero } from "~/components/hero";
import { Pipeline } from "~/components/pipeline";
import { Isolation, Servers, Trust } from "~/components/diagrams";
import { Site, Transcript } from "~/components/examples";
import { Code } from "~/components/code";
import { pageMeta, repo, roadmap } from "~/seo";
import "./home.css";

export function meta() {
  return pageMeta(
    "/",
    "Sokmo · Open-source server panel for Laravel apps",
    "Deploy Laravel for Rust and Go apps on your own Ubuntu servers. Sokmo checks every release, rolls back failed deploys and connects to coding agents over MCP.",
  );
}

function useSectionMotion() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("enter");
          observer.unobserve(entry.target);
        }
    });
    document.querySelectorAll(".split, .isolation .wrap, .deploy").forEach((section) => {
      if (section.getBoundingClientRect().top >= innerHeight) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useSectionMotion();
  return (
    <>
      <Header />
      <main id="main" className="home">
        <Hero />
        <section id="deploy" className="wrap deploy">
          <h2>What happens when you push?</h2>
          <p>
            GitHub Actions builds your release. Sokmo verifies it, runs migrations and switches traffic.
            Try both releases to see how the <code>/up</code> check decides which one stays live.
          </p>
          <Pipeline />
        </section>
        <section id="servers" className="wrap split">
          <div>
            <h2>Where should PostgreSQL run?</h2>
            <p>
              Keep your app and database on one machine or give PostgreSQL its own server on a private
              network. Sokmo runs on x86-64 servers with Ubuntu 24.04 or 26.04 LTS.
            </p>
            <Link className="text-link" to="/docs/server-roles">
              Compare server roles
            </Link>
          </div>
          <Servers />
        </section>
        <Isolation />
        <section id="site" className="wrap split">
          <div>
            <h2>Inside a site</h2>
            <p>
              When a job fails, check the worker logs, inspect configuration and retry the job from the
              same site view.
            </p>
            <Link className="text-link" to="/docs/first-deploy">
              Deploy your first site
            </Link>
          </div>
          <Site />
        </section>
        <section id="agents" className="wrap split reverse">
          <div>
            <h2>Deploy with a coding agent</h2>
            <p>
              Connect Claude Code or Codex to Sokmo over MCP with a browser sign-in. Choose Read, Deploy
              or Admin access. The Diary records every call.
            </p>
            <Link className="text-link" to="/docs/agents-and-mcp">
              Read the MCP guide
            </Link>
          </div>
          <Transcript />
        </section>
        <section id="security" className="wrap split">
          <div>
            <h2>Who gets root access?</h2>
            <p>
              After setup, the panel can request specific actions through a signed agent on each server.
              The agent can restart services and read logs. It can’t run arbitrary root scripts or change
              the firewall for the panel.
            </p>
            <div className="flex gap-6 flex-wrap">
              <Link className="text-link" to="/docs/security">
                Security model
              </Link>
              <a className="text-link" href={repo + "/tree/main/crates/sokmo-agent"}>
                Inspect agent code
              </a>
            </div>
          </div>
          <Trust />
        </section>
        <section id="roadmap" className="wrap split">
          <div>
            <h2>Open source, open roadmap</h2>
            <p>
              Sokmo is available under the <a href={repo + "/blob/main/LICENSE"}>MIT licence</a>. Follow
              each planned feature on GitHub.
            </p>
            <div className="flex gap-6 flex-wrap">
              <a className="text-link" href={roadmap}>
                View roadmap
              </a>
              <a className="text-link" href={repo + "/blob/main/CHANGELOG.md"}>
                Read changelog
              </a>
            </div>
          </div>
          <div className="timeline">
            <h3>
              v0.1 <span>In development</span>
            </h3>
            <p>Laravel for Rust and Go, server setup, automatic rollbacks and MCP.</p>
            <h3>
              v0.2 <span>First public release</span>
            </h3>
            <p>
              Plans include Laravel PHP, backups with restore, a one-line installer and one-click
              updates.
            </p>
          </div>
        </section>
        <section id="cloud" className="wrap split" aria-labelledby="cloud-title">
          <div>
            <h2 id="cloud-title">Sokmo Cloud</h2>
            <p className="text-(--accent) font-medium">Coming soon</p>
            <p>
              The same open-source panel, run for you. Connect your own servers and leave the panel
              itself to us: updates, backups and uptime.
            </p>
          </div>
          <div className="timeline">
            <h3>Your servers</h3>
            <p>Apps and databases stay on servers you own and pay for, with any provider.</p>
            <h3>The same code</h3>
            <p>Cloud runs the open-source panel. Everything it does, you can also run yourself.</p>
            <h3>No lock-in</h3>
            <p>Your servers keep working without the panel, and you can move to self-hosting at any time.</p>
          </div>
        </section>
        <section id="self-host" className="wrap split">
          <div>
            <h2>Try Sokmo locally</h2>
            <p>
              You’ll need Rust 1.99 or later, Node.js with npm and PostgreSQL. Sokmo is in development
              and isn’t ready for production.
            </p>
            <Link className="button primary" to="/docs/run-locally">
              <Icon name="book" />
              Read the setup guide
            </Link>
          </div>
          <div className="setup">
            <h3>Clone the repository</h3>
            <Code>
              <code>{`git clone https://github.com/sokmo-io/sokmo.git
cd sokmo
cp .env.example .env`}</code>
            </Code>
            <h3>Prepare the database</h3>
            <p>
              Set <code>DATABASE_URL</code> in <code>.env</code> to your local PostgreSQL database first.
            </p>
            <Code>
              <code>{`npm install
cargo run -- key:generate
cargo run -- migrate`}</code>
            </Code>
            <h3>Start the panel</h3>
            <p>
              Skip the first line to omit demo data. Open <code>http://localhost:8000</code> once the
              panel starts.
            </p>
            <Code>
              <code>{`cargo run -- db:seed
npm run dev`}</code>
            </Code>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <nav aria-label="Footer">
          <Link to="/docs">Docs</Link>
          <a href={repo}>GitHub</a>
          <a href={roadmap}>Roadmap</a>
          <a href={repo + "/blob/main/CHANGELOG.md"}>Changelog</a>
          <a href={repo + "/blob/main/SECURITY.md"}>Security</a>
          <a href={repo + "/blob/main/LICENSE"}>MIT licence</a>
        </nav>
      </footer>
    </>
  );
}
