import { Link } from "react-router";
import { groups } from "~/docs/library";
import { breadcrumbs, pageMeta } from "~/seo";

const description =
  "Start with a local panel, connect an Ubuntu server and follow a Laravel release from GitHub to its first health check.";
export function meta() {
  return pageMeta("/docs", "Documentation · Sokmo", description, [
    breadcrumbs([
      ["Sokmo", "/"],
      ["Documentation", "/docs"],
    ]),
  ]);
}

export default function Guides() {
  return (
    <>
      <h1>Sokmo documentation</h1>
      <p className="lede">{description}</p>
      {groups.map((group) => (
        <section key={group.id} className="guides">
          <h2 id={group.id}>{group.section}</h2>
          {group.pages.map((p) => (
            <Link key={p.slug} to={p.path}>
              <strong>{p.title}</strong>
              <p>{p.description}</p>
            </Link>
          ))}
        </section>
      ))}
      <a
        className="text-link mt-10"
        href="https://github.com/sokmo-io/website/edit/main/app/routes/docs-index.tsx"
      >
        Edit this page on GitHub
      </a>
    </>
  );
}
