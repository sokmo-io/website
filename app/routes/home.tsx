import { Header } from "~/components/header";
import { desktopSize, Hero, phoneSize, screenshotSet } from "~/components/hero";
import { Features } from "~/components/features";
import { Push } from "~/components/push";
import { Transcript } from "~/components/examples";
import { Announcement, CtaBand, Faq, Footer, Guards, Platforms, Steps } from "~/components/sections";
import { Lead, SectionTitle, Split } from "~/components/section";
import { TextLink } from "~/components/text-link";
import { organization, pageMeta, repo, site } from "~/seo";

// Start the hero screenshot download with the HTML instead of after the CSS.
export function links() {
  const sets = [
    ["phone", "dark", "(max-width: 767px) and (prefers-color-scheme: dark)", phoneSize],
    ["phone", "light", "(max-width: 767px) and (prefers-color-scheme: light)", phoneSize],
    ["desktop", "dark", "(min-width: 768px) and (prefers-color-scheme: dark)", desktopSize],
    ["desktop", "light", "(min-width: 768px) and (prefers-color-scheme: light)", desktopSize],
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
    "Deploy Laravel apps in PHP, Rust and Go to your own Ubuntu servers. Sokmo checks every release, rolls back a broken one and connects to coding agents over MCP.",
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
            description:
              "Deploy Laravel apps in PHP, Rust and Go to your own Ubuntu servers. Sokmo checks every release, rolls back a broken one and connects to coding agents over MCP.",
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

const heading =
  "text-[clamp(30px,8vw,38px)] leading-[1.1] font-[620] tracking-[-0.04em] text-balance md:text-[clamp(32px,3.2vw,46px)]";

export default function Home() {
  return (
    <>
      <Announcement />
      <Header />
      <main id="main">
        <Hero />
        <Platforms />
        <Steps />
        <Push />
        <Features />
        <Split
          id="agents"
          flip
          text={
            <>
              <h2 className={heading}>Deploy with a coding agent</h2>
              <Lead className="my-5.5">
                Connect Claude Code or Codex to Sokmo over MCP with a browser sign-in. Choose Read, Deploy or
                Admin access. The Diary records every call.
              </Lead>
              <TextLink to="/docs/agents-and-mcp">Read the MCP guide</TextLink>
            </>
          }
          picture={<Transcript />}
        />
        <Split
          id="security"
          text={
            <>
              <SectionTitle then="Your servers stay yours.">Secure by default.</SectionTitle>
              <Lead className="my-5.5">
                Setup locks each server down before your first deploy, and the panel only acts through a
                small, signed agent.
              </Lead>
              <div className="flex flex-wrap gap-x-6">
                <TextLink to="/docs/security">Security model</TextLink>
                <TextLink to={repo + "/tree/main/crates/sokmo-agent"}>Inspect agent code</TextLink>
              </div>
            </>
          }
          picture={<Guards />}
        />
        <section
          id="cloud"
          className="wrap grid items-center gap-x-12 gap-y-4 border-y border-line py-10 lg:grid-cols-[auto_minmax(0,60ch)] lg:justify-between"
          aria-labelledby="cloud-title"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <h2 id="cloud-title" className="text-[24px] leading-[1.1] font-[620] tracking-[-0.04em]">
              Sokmo Cloud
            </h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-[13px] font-[560] text-accent before:size-1.5 before:rounded-full before:bg-current">
              Coming soon
            </span>
          </div>
          <Lead quiet>
            The same open-source panel, run for you. Your apps stay on servers you own, and you can move to
            self-hosting at any time.
          </Lead>
        </section>
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
