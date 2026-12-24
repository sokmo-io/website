import { Link } from "react-router";
import { Header } from "~/components/header";
import { desktopSize, Hero, phoneSize, screenshotSet } from "~/components/hero";
import { Pipeline } from "~/components/pipeline";
import { Isolation, Servers } from "~/components/diagrams";
import { Site, Transcript } from "~/components/examples";
import { useSectionMotion, Announcement, CtaBand, Faq, Features, Footer, Guards, Platforms, Steps } from "~/components/sections";
import { organization, pageMeta, repo, roadmap, site } from "~/seo";
import "./home.css";

// Start the hero screenshot download with the HTML instead of after the CSS.
export function links() {
  const sets = [
    ["phone", "dark", "(max-width: 700px) and (prefers-color-scheme: dark)", phoneSize],
    ["phone", "light", "(max-width: 700px) and (prefers-color-scheme: light)", phoneSize],
    ["desktop", "dark", "(min-width: 701px) and (prefers-color-scheme: dark)", desktopSize],
    ["desktop", "light", "(min-width: 701px) and (prefers-color-scheme: light)", desktopSize],
  ] as const;
  return sets.map(([device, theme, media, sizes]) => ({
    rel: "preload",
    as: "image",
    type: "image/webp",
    imageSrcSet: screenshotSet(device, theme),
    imageSizes: sizes,
    media,
    fetchPriority: "high",
  }));
}

export function meta() {
  return pageMeta(
    "/",
    "Sokmo · Open-source server panel for Laravel apps",
    "Deploy Laravel apps in PHP, Rust and Go to your own Ubuntu servers. Sokmo checks every release, rolls back failed deploys and connects to coding agents over MCP.",
    [
      {
        "@context": "https://schema.org",
        "@graph": [
          organization,
          {
            "@type": "WebSite",
            "@id": site + "/#website",
            url: site + "/",
            name: "Sokmo",
            publisher: { "@id": site + "/#organization" },
          },
          {
            "@type": "SoftwareApplication",
            name: "Sokmo",
            url: site + "/",
            description: "Deploy Laravel apps in PHP, Rust and Go to your own Ubuntu servers. Sokmo checks every release, rolls back failed deploys and connects to coding agents over MCP.",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Ubuntu 24.04, Ubuntu 26.04",
            license: "https://opensource.org/license/mit",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            codeRepository: repo,
            publisher: { "@id": site + "/#organization" },
          },
        ],
      },
    ],
  );
}

export default function Home() {
  useSectionMotion();
  return (
    <>
      <Announcement />
      <Header />
      <main id="main" className="home">
        <Hero />
        <Platforms />
        <Steps />
        <section id="deploy" className="wrap deploy">
          <h2>What happens when you push?</h2>
          <p>
            GitHub Actions builds your release. Sokmo verifies it, runs migrations and switches traffic.
            Try both releases to see how the <code>/up</code> check decides which one stays live.
          </p>
          <Pipeline />
        </section>
        <Features />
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
            <h2 className="duo">
              Secure by default. <span>Your servers stay yours.</span>
            </h2>
            <p>
              Setup locks each server down before your first deploy, and the panel only acts through a
              small, signed agent.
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
          <Guards />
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
              v0.2 <span>First public release, in development</span>
            </h3>
            <p>
              Laravel in PHP, Rust and Go, Caddy or Nginx, backups with restore, status pages, a
              one-line installer and one-click updates.
            </p>
            <h3>
              v0.3 <span>Any repository, more control</span>
            </h3>
            <p>
              Code from any Git provider, builds on your own server, MySQL and MariaDB beside PostgreSQL and more
              settings for each site.
            </p>
          </div>
        </section>
        <section id="cloud" className="wrap split" aria-labelledby="cloud-title">
          <div>
            <h2 id="cloud-title">Sokmo Cloud</h2>
            <span className="soon">Coming soon</span>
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
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
