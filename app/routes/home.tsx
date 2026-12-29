import { Link } from "react-router";
import { Header } from "~/components/header";
import { desktopSize, Hero, phoneSize, screenshotSet } from "~/components/hero";
import { Pipeline } from "~/components/pipeline";
import { Transcript } from "~/components/examples";
import { Announcement, CtaBand, Faq, Features, Footer, Guards, Platforms, Steps } from "~/components/sections";
import { organization, pageMeta, repo, site } from "~/seo";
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
            Try both releases. The <code>/up</code> check decides which one stays live.
          </p>
          <Pipeline />
        </section>
        <Features />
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
        <section id="cloud" className="wrap cloud" aria-labelledby="cloud-title">
          <div>
            <h2 id="cloud-title">Sokmo Cloud</h2>
            <span className="soon">Coming soon</span>
          </div>
          <p>
            The same open-source panel, run for you. Your apps stay on servers you own, and you can move
            to self-hosting at any time.
          </p>
        </section>
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
