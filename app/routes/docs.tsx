import { NavLink, Outlet, useParams } from "react-router";
import { Header } from "~/components/header";
import { Footer } from "~/components/sections";
import { groups, pages } from "~/docs/library";
import "./docs.css";

function Sidebar() {
  return (
    <nav aria-label="Documentation">
      <NavLink end to="/docs">
        All guides
      </NavLink>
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
  return (
    <>
      <Header sidebar={<Sidebar />} />
      <div className="docs-layout">
        <aside aria-label="Guide list">
          <Sidebar />
        </aside>
        <main id="main">
          <Outlet />
        </main>
        <nav className="toc" aria-label="On this page">
          <strong>On this page</strong>
          {headings.map((h) => (
            <a key={h.id} className={h.level} href={"#" + h.id}>
              {h.label}
            </a>
          ))}
        </nav>
      </div>
      <Footer />
    </>
  );
}
