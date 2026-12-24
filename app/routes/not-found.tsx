import { Link } from "react-router";
import { Header } from "~/components/header";
import { Footer } from "~/components/sections";
import "./home.css";

export function meta() {
  return [
    { title: "Page not found · Sokmo" },
    { name: "robots", content: "noindex" },
  ];
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap min-h-[60vh] py-32">
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-lg text-(--muted)">This page doesn’t exist or has moved.</p>
        <div className="flex gap-6 flex-wrap mt-8">
          <Link className="button primary" to="/">
            Go to the home page
          </Link>
          <Link className="text-link" to="/docs">
            Read the docs
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
