import { Link } from "react-router";
import { pageTitle, lede } from "~/components/docs/mdx";
import { SearchButton } from "~/components/docs/search";
import { Icon, type IconName } from "~/components/icons";
import panel from "~/docs/art/panel.svg?raw";
import push from "~/docs/art/push.svg?raw";
import server from "~/docs/art/server.svg?raw";
import site from "~/docs/art/site.svg?raw";
import { tasks } from "~/docs/tasks";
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

const sectionTitle =
  "mt-13 mb-4.5 text-[22px]/tight font-[640] tracking-[-0.03em] max-md:mt-9.5 max-md:mb-3.5 max-md:text-[20px]";
const card = "rounded-[14px] border border-line";
const linkedCard = `${card} pointer-fine:hover:border-accent/50`;
const columns = "grid grid-cols-2 gap-3.5 max-md:grid-cols-1";

function Introduction() {
  return (
    <div className="max-w-180">
      <h1 className={pageTitle}>Sokmo documentation</h1>
      <p className={lede}>{description}</p>
      <SearchButton placement="hero">Search the guides</SearchButton>
      <p className="mt-3.5 flex flex-wrap items-center gap-2 text-[14px]">
        <span className="mr-1 text-fg-subtle max-md:w-full">Often needed</span>
        {often.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            className="inline-flex min-h-8 items-center rounded-full px-3 font-[520] text-fg-muted inset-ring inset-ring-line
                pointer-fine:hover:bg-fg/7 pointer-fine:hover:text-fg max-md:min-h-9.5"
          >
            {label}
          </Link>
        ))}
      </p>
    </div>
  );
}

function FirstApp() {
  return (
    <section aria-labelledby="first-app">
      <h2 className={sectionTitle} id="first-app">
        From an empty server to a live app
      </h2>
      <p className="-mt-2 mb-2 text-fg-muted">
        New to Sokmo?{" "}
        <Link className="text-link" to="/docs/empty-server-to-first-site">
          Follow all steps with an example app <Icon className="ml-1" name="arrow" size={16} />
        </Link>
      </p>
      <ol className="grid grid-cols-4 gap-3.5 max-[77.5625rem]:grid-cols-2 max-md:grid-cols-1 max-md:gap-2.5">
        {way.map(([picture, slug, title, text], index) => (
          <li key={slug}>
            <Link
              to={"/docs/" + slug}
              className={`${linkedCard} flex h-full flex-col overflow-clip bg-panel max-md:flex-row max-md:items-center`}
            >
              <span
                className="block border-b border-line px-3 py-2.5 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full
                  max-md:w-31 max-md:flex-none max-md:border-0 max-md:py-1.5 max-md:pr-0 max-md:pl-2.5"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: picture }}
              />
              <span className="grid px-4 pt-3.5 pb-4.25 text-sm/normal text-fg-muted max-md:px-3.5 max-md:py-3.25">
                <span className="text-[13px] font-[580] text-accent">Step {index + 1}</span>
                <strong className="mt-0.5 mb-0.75 text-[16px] font-[620] text-fg">{title}</strong>
                <span>{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Tasks() {
  return (
    <section aria-labelledby="tasks">
      <h2 className={sectionTitle} id="tasks">
        What do you want to do?
      </h2>
      <div className={`${columns} mb-3.5`}>
        {tasks.map(({ title, icon, links }) => (
          <section key={title} className={`${card} bg-panel p-1.5`} aria-label={title}>
            <h3 className="flex items-center gap-2.75 px-2.5 pt-2.5 pb-2 text-[15.5px] font-[640]">
              <span className="grid size-8 place-items-center rounded-[9px] bg-accent/11 text-accent">
                <Icon name={icon} size={18} />
              </span>
              {title}
            </h3>
            {links.map(([to, task, about]) => (
              <Link
                key={to}
                to={to}
                className="group relative block rounded-[9px] pt-2.5 pr-10 pb-2.75 pl-2.5 pointer-fine:hover:bg-fg/7 max-md:pt-2.75"
              >
                <strong className="block text-[15px]/[1.45] font-[580]">{task}</strong>
                <span className="block text-sm/normal text-fg-muted max-md:line-clamp-2">{about}</span>
                <Icon
                  className="absolute inset-e-3 top-[calc(50%-8px)] text-fg-subtle pointer-fine:group-hover:text-accent"
                  name="chevron"
                  size={16}
                />
              </Link>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}

function HelpLink({
  href,
  icon,
  title,
  children,
}: {
  href: string;
  icon: IconName;
  title: string;
  children: string;
}) {
  return (
    <a href={href} className={`${linkedCard} flex gap-3.5 px-4.5 py-4 text-sm/normal`}>
      <Icon name={icon} size={20} className="mt-0.5 text-accent" />
      <span>
        <strong className="block text-[15px] font-semibold">{title}</strong>
        <span className="text-fg-muted">{children}</span>
      </span>
    </a>
  );
}

export default function Guides() {
  return (
    <>
      <Introduction />
      <FirstApp />
      <Tasks />
      <section className={`${columns} max-md:gap-2.5`} aria-label="More help">
        <HelpLink href={repo + "/discussions"} icon="help" title="Ask a question">
          Talk to the people who build and use Sokmo.
        </HelpLink>
        <HelpLink href="/llms.txt" icon="file" title="Guides for AI agents">
          Every guide as plain Markdown, listed in llms.txt.
        </HelpLink>
      </section>
    </>
  );
}
