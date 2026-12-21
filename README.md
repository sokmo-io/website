<p align="center">
  <a href="https://sokmo.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/images/banner-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/images/banner-light.png">
      <img src="public/images/banner-light.png" alt="Sokmo: the fleet overview on a desktop and a site page on a phone" width="900">
    </picture>
  </a>
</p>

<p align="center">
  The website and documentation for <a href="https://github.com/sokmo-io/sokmo">Sokmo</a>, the open-source server panel for Laravel apps.
</p>

<p align="center">
  <a href="https://github.com/sokmo-io/website/actions/workflows/ci.yml"><img src="https://github.com/sokmo-io/website/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://sokmo.io"><img src="https://img.shields.io/badge/live-sokmo.io-028779.svg" alt="Live at sokmo.io"></a>
</p>

<p align="center">
  <a href="https://sokmo.io">sokmo.io</a> ·
  <a href="https://sokmo.io/get-started/">Get started</a> ·
  <a href="https://sokmo.io/docs/">Documentation</a> ·
  <a href="https://github.com/sokmo-io/sokmo">Sokmo on GitHub</a>
</p>

## What is here

| Path | What it holds |
| --- | --- |
| `app/routes/home.tsx` | The home page |
| `app/routes/get-started.tsx` | The self-hosting guide at `/get-started/` |
| `app/routes/docs.tsx`, `article.tsx`, `docs-index.tsx` | The documentation layout, a guide page and the guide index |
| `app/docs/content/*.mdx` | The guides, one MDX file each |
| `app/snippets/*.mdx` | Code samples used on designed pages, highlighted at build time |
| `app/components/` | Header, footer, sections, diagrams and the interactive examples |
| `app/seo.ts` | Titles, descriptions, canonical URLs, Open Graph, Twitter cards and JSON-LD |
| `app/app.css`, `app/routes/*.css` | Styles, on top of Tailwind CSS 4 |
| `public/` | Images, icons, `robots.txt`, the web manifest and Cloudflare `_headers` |
| `scripts/static.mjs` | Runs after the build: writes `sitemap.xml` and the Content Security Policy hashes |

Built with React 19, React Router 8 (framework mode, every page prerendered to static HTML), Vite 8, Tailwind CSS 4, MDX and Shiki. The deployed site is static files only.

## Run it locally

Use Node.js 24 (see `.node-version`).

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The site follows the operating system's light or dark theme.

## Write a guide

Add `app/docs/content/<slug>.mdx`. The file name is the URL: `connect-server.mdx` is served at `/docs/connect-server/`. Start with frontmatter:

```mdx
---
title: Connect a server
description: Register an Ubuntu machine, follow setup and confirm that your SSH key still works.
section: Infrastructure
order: 3
---

## Check the machine

<Callout type="warning">

Keep a root shell open until a second SSH connection works.

</Callout>
```

- `section` groups guides in the sidebar; `order` sorts them (unique across all guides).
- `##` and `###` headings fill "On this page".
- Fenced code blocks are highlighted and get a copy button. Name the language (`shell`, `rust`, `go`, `yaml`).
- `<Callout type="note">` and `<Callout type="warning">` are available without an import.
- Write only what Sokmo does today. Say "coming in v0.2" for planned features and link the issue.

No route, sitemap or navigation edits are needed: the build picks up every guide.

## Check before a pull request

```sh
npm run typecheck
npm run build
npx --yes html-validate@11.29.0 "build/client/**/*.html"
python3 .github/check_links.py build/client
```

CI runs the same steps on every pull request, and Cloudflare Pages posts a preview link. Before merging, also:

- look at the preview at 390px and 1440px wide, in light and dark;
- keep Lighthouse at 100 for performance, accessibility, best practices and SEO on a phone;
- keep layout shift at zero: give every image its width and height, and reserve space for anything that appears later.

## How it is deployed

Cloudflare Pages builds `main` and serves [sokmo.io](https://sokmo.io).

| Setting | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Build output directory | `build/client` |
| Node version | from `.node-version` |
| Production branch | `main` (protected: pull request and the `website` check required) |

Pages serves each page at its directory URL (`/docs/`) and redirects the bare path there, so canonical URLs and the sitemap use the trailing slash. Unknown paths get `404.html` with a 404 status. `_headers` sets the Content Security Policy, including hashes of the inline scripts in the built HTML: do not edit HTML after the build.

## Contributing

Corrections and new guides are welcome. Read the [contributing guide](https://github.com/sokmo-io/.github/blob/main/CONTRIBUTING.md). Each page has an "Edit this page on GitHub" link. Questions about Sokmo itself go to [Discussions](https://github.com/sokmo-io/sokmo/discussions).

## Licence

The website code is under the [MIT licence](LICENSE), like Sokmo.
