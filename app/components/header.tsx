import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { Brand, Github, Icon } from "./icons";
import { repo, roadmap } from "~/seo";

export function Sheet({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="sheet-trigger"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
      >
        <Icon name="menu" size={22} />
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        aria-label={label}
        onClick={(event) => {
          if (event.target === ref.current || (event.target as Element).closest("a"))
            ref.current?.close();
        }}
      >
        <div className="sheet-body">
          <div className="flex justify-between items-center mb-6">
            <Brand />
            <button type="button" aria-label="Close menu" onClick={() => ref.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          {open && children}
        </div>
      </dialog>
    </>
  );
}

const links = (
  <nav aria-label="Main">
    <a href="/#features">Features</a>
    <a href="/#deploy">Deploys</a>
    <a href="/#security">Security</a>
    <a href="/#faq">FAQ</a>
    <Link to="/docs">Docs</Link>
    <a href={roadmap}>Roadmap</a>
  </nav>
);

export function Header({ sidebar }: { sidebar?: ReactNode }) {
  return (
    <header className={sidebar ? "top docs-top" : "top"}>
      <div className="wrap flex items-center justify-between">
        <Brand />
        {sidebar ? (
          <>
            <Link to="/docs" className="docs-name">
              Documentation
            </Link>
            <a href={repo} className="repo-link" aria-label="View Sokmo on GitHub">
              <Github />
              <span>GitHub</span>
            </a>
          </>
        ) : (
          <>
            {links}
            <a href={repo} className="repo-link header-gh" aria-label="Sokmo on GitHub">
              <Github />
            </a>
            <Link className="button primary small" to="/get-started">
              Get started
            </Link>
          </>
        )}
        <Sheet label={sidebar ? "Documentation menu" : "Main menu"}>{sidebar ?? links}</Sheet>
      </div>
    </header>
  );
}
