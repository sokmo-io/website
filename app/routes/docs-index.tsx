import { Link } from "react-router";
import { SearchButton, Shortcut } from "~/components/docs/search";
import { Icon } from "~/components/icons";
import panel from "~/docs/art/panel.svg?raw";
import push from "~/docs/art/push.svg?raw";
import server from "~/docs/art/server.svg?raw";
import site from "~/docs/art/site.svg?raw";
import { groups } from "~/docs/library";
import { breadcrumbs, pageMeta, repo } from "~/seo";

const description =
  "Install the panel, connect an Ubuntu server and put a Laravel app online. Then keep it running, backed up and safe.";
export function meta() {
  return pageMeta("/docs", "Documentation · Sokmo", description, [
    breadcrumbs([
      ["Sokmo", "/"],
      ["Documentation", "/docs"],
    ]),
  ]);
}

const way = [
  [panel, "install", "Install the panel", "One command on a server of its own."],
  [server, "connect-server", "Connect a server", "Any Ubuntu machine you can reach."],
  [site, "first-deploy", "Create your first site", "Pick a repository and a domain."],
  [push, "push-to-deploy", "Push to deploy", "Every push goes live by itself."],
];

const often = [
  ["/docs/rollbacks#roll-back-by-hand", "Roll back"],
  ["/docs/backups#restore-a-backup", "Restore a backup"],
  ["/docs/environment#connect-from-your-computer", "Open the database"],
  ["/docs/laravel-php#change-the-php-version", "Change the PHP version"],
];

export default function Guides() {
  return (
    <>
      <div className="docs-hero">
        <h1>Sokmo documentation</h1>
        <p className="lede">{description}</p>
        <SearchButton className="search-field search-large">
          <span>What do you want to do?</span>
          <Shortcut />
        </SearchButton>
        <p className="docs-often">
          <span>Often needed</span>
          {often.map(([to, label]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </p>
      </div>
      <section aria-labelledby="first-app">
        <h2 id="first-app">From an empty server to a live app</h2>
        <p className="way-intro">
          New to Sokmo?{" "}
          <Link className="text-link" to="/docs/empty-server-to-first-site">
            Follow all steps with an example app <Icon name="arrow" size={16} />
          </Link>
        </p>
        <ol className="way">
          {way.map(([picture, slug, title, text], index) => (
            <li key={slug}>
              <Link to={"/docs/" + slug}>
                <span className="way-picture" aria-hidden="true" dangerouslySetInnerHTML={{ __html: picture }} />
                <span className="way-text">
                  <span className="way-step">Step {index + 1}</span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="all-guides">
        <h2 id="all-guides">All guides</h2>
        <div className="guide-cards">
          {groups.map((group) => (
            <section key={group.id} className="guide-card" aria-labelledby={group.id}>
              <h3 id={group.id}>
                <span>
                  <Icon name={group.icon} size={18} />
                </span>
                {group.section}
              </h3>
              {group.pages.map((page) => (
                <Link key={page.slug} to={page.path}>
                  <strong>{page.title}</strong>
                  <span>{page.description}</span>
                  <Icon name="chevron" size={16} />
                </Link>
              ))}
            </section>
          ))}
        </div>
      </section>
      <section className="docs-more" aria-label="More help">
        <a href={repo + "/discussions"}>
          <Icon name="help" size={20} />
          <span>
            <strong>Ask a question</strong>
            <span>Talk to the people who build and use Sokmo.</span>
          </span>
        </a>
        <a href="/llms.txt">
          <Icon name="file" size={20} />
          <span>
            <strong>Guides for AI agents</strong>
            <span>Every guide as plain Markdown, listed in llms.txt.</span>
          </span>
        </a>
      </section>
    </>
  );
}
