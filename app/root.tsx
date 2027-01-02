import { useEffect } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { useSectionLinks } from "./components/anchors";
import { TextLink } from "./components/text-link";
import { followChoice, themeScript } from "./theme";

export const meta: Route.MetaFunction = () => [{ title: "Sokmo" }];

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "icon", href: "/favicon-32.png", sizes: "32x32" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useSectionLinks();
  useEffect(followChoice, []);
  return (
    <>
      <a
        className="fixed top-3 left-3 z-5 -translate-y-[160%] bg-raised px-4.5 py-3 focus:translate-y-0"
        href="#main"
      >
        Skip to content
      </a>
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main id="main" className="wrap py-24">
      <h1 className="text-4xl mb-6">{missing ? "Page not found" : "Unable to load this page"}</h1>
      <TextLink to="/">Return to Sokmo</TextLink>
    </main>
  );
}
