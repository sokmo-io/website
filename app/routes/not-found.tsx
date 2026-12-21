import { Link } from "react-router";
import { Header } from "~/components/header";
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
      <main id="main" className="wrap" style={{ minHeight: "60vh", paddingBlock: "8rem" }}>
        <h1>Page not found</h1>
        <p className="lede">This page doesn’t exist or has moved.</p>
        <div className="flex gap-6 flex-wrap mt-8">
          <Link className="button primary" to="/">
            Go to the home page
          </Link>
          <Link className="text-link" to="/docs">
            Read the docs
          </Link>
        </div>
      </main>
    </>
  );
}
