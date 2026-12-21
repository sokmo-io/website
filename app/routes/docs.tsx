import { Link, NavLink, Outlet, useParams } from "react-router";
import { Header } from "~/components/header";
import { Footer } from "~/components/sections";
import { groups, pages } from "~/docs/library";
import "./docs.css";

function Sidebar({ label = "Documentation" }: { label?: string }) {
  const { slug } = useParams();
  return (
    <nav aria-label={label}>
      <Link to="/docs" aria-current={slug ? undefined : "page"}>
        All guides
      </Link>
      {groups.map((group) => (
        <div key={group.id}>
          <strong>{group.section}</strong>
          {group.pages.map((p) => (
            <NavLink key={p.slug} to={p.path}>
              {p.title}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}

export default function Docs() {
  const { slug } = useParams();
  const headings =
    pages.find((p) => p.slug === slug)?.headings ??
    groups.map((g) => ({ id: g.id, label: g.section, level: "h2" }));
  const links = headings.map((h) => (
    <a key={h.id} className={h.level} href={"#" + h.id}>
      {h.label}
    </a>
  ));
  return (
    <>
      <Header sidebar={<Sidebar label="Documentation menu" />} />
      <div className="docs-layout">
        <aside aria-label="Guide list">
          <Sidebar />
        </aside>
        <main id="main">
          {links.length > 0 && (
            <details className="mobile-toc" key={slug}>
              <summary>On this page</summary>
              <nav
                className="toc"
                aria-label="On this page, compact"
                onClick={(event) => {
                  if ((event.target as Element).closest("a"))
                    event.currentTarget.closest("details")?.removeAttribute("open");
                }}
              >
                {links}
              </nav>
            </details>
          )}
          <Outlet />
        </main>
        <nav className="toc" aria-label="On this page">
          <strong>On this page</strong>
          {links}
        </nav>
      </div>
      <Footer />
    </>
  );
}
