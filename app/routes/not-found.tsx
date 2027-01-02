import { Button } from "~/components/button";
import { Header } from "~/components/header";
import { Footer } from "~/components/sections";
import { TextLink } from "~/components/text-link";

export function meta() {
  return [{ title: "Page not found · Sokmo" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap min-h-[60vh] py-32">
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-lg text-fg-muted">This page doesn’t exist or has moved.</p>
        <div className="flex gap-6 flex-wrap mt-8">
          <Button primary to="/">
            Go to the home page
          </Button>
          <TextLink to="/docs">Read the docs</TextLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
