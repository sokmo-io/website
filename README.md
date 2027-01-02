<p align="center">
  <a href="https://sokmo.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/sokmo-io/sokmo/main/docs/images/banner-dark.png">
      <img src="https://raw.githubusercontent.com/sokmo-io/sokmo/main/docs/images/banner-light.png" alt="Sokmo: your servers, your apps, one panel. Deploy Laravel apps in PHP, Rust and Go. Free and open source." width="900">
    </picture>
  </a>
</p>

<h3 align="center">sokmo.io</h3>

<p align="center">
  The website and documentation for <a href="https://github.com/sokmo-io/sokmo">Sokmo</a>, the open-source, self-hosted server panel for Laravel apps.
</p>

<p align="center">
  <a href="https://github.com/sokmo-io/website/actions/workflows/ci.yml"><img src="https://github.com/sokmo-io/website/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://sokmo.io"><img src="https://img.shields.io/badge/live-sokmo.io-028779.svg" alt="Live at sokmo.io"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-028779.svg" alt="MIT licence"></a>
</p>

<p align="center">
  <a href="https://sokmo.io">sokmo.io</a> ·
  <a href="https://sokmo.io/get-started/">Get started</a> ·
  <a href="https://sokmo.io/docs/">Documentation</a> ·
  <a href="https://github.com/sokmo-io/sokmo">Sokmo on GitHub</a>
</p>

## What the site does

- **Home page** with an interactive deploy pipeline, the server roles and site isolation diagrams, and an example of the site tabs.
- **Get started** at `/get-started/`: run the panel, connect a server, link a repository and push.
- **Documentation** at `/docs/`, written in MDX with a search that runs in the browser, a grouped list of guides, "On this page", copy buttons and build-time syntax highlighting. Each guide is also plain Markdown (`/docs/<slug>.md`), listed in `/llms.txt`.
- **Static and fast:** every page is prerendered HTML on Cloudflare Pages, with no analytics or third-party scripts, a strict Content Security Policy, Open Graph and JSON-LD on every page, and zero layout shift.
- **Phone first:** tested at 360 to 1440 pixels wide, in light and dark, with reduced motion respected.

## What is here

| Path | What it holds |
| --- | --- |
| `app/routes/home.tsx` | The home page |
| `app/routes/get-started.tsx` | The self-hosting guide at `/get-started/` |
| `app/routes/docs.tsx`, `article.tsx`, `docs-index.tsx` | The documentation layout, a guide page and the guide index |
| `app/docs/content/*.mdx` | The guides, one MDX file each |
| `app/docs/search.ts`, `scripts/docs.mjs` | The search, and what the build reads from the guides for it (`npm test`) |
| `app/policies/*.mdx` | Privacy (English and Malay), terms and security. Change `updated` with the text |
| `app/changelog.json` | The entries of `/changelog`, newest first. The RSS feed is made from it |
| `app/routes/brand.tsx`, `app/brand.ts` | The page `/brand`, and the list of the files it offers |
| `public/brand/` | The logos, unchanged from `design/logo/` of the sokmo and the pitu repository, and the ZIP of everything. Run `npm run brand` after a change. `npm test` compares them. After new pictures of the panel, make each PNG again first: `dwebp public/images/desktop-light.webp -o x.png`, then `pngquant --quality 90-100 --speed 1 --strip -o public/brand/sokmo-desktop-light.png x.png`, and set `pictureSum` in `app/brand.ts` |
| `app/snippets/*.mdx` | Code samples used on designed pages, highlighted at build time |
| `app/components/` | Header, footer, sections, diagrams and the interactive examples |
| `app/seo.ts` | Titles, descriptions, canonical URLs, Open Graph, Twitter cards and JSON-LD |
| `app/app.css` | The theme for Tailwind CSS 4 and the defaults of plain elements. All other styles are classes next to the markup |
| `public/` | Images, icons, `robots.txt`, the web manifest and Cloudflare `_headers` |
| `public/install.sh` | What `curl -fsSL https://sokmo.io/install.sh \| sudo bash` runs. It finds the newest panel release and starts the installer of that release. `npm test` tries it |
| `scripts/static.mjs` | Runs after the build: writes `sitemap.xml`, `llms.txt`, the Markdown of each guide and the Content Security Policy hashes |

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
- `<Screenshot name="deploy" alt="…" size={[1720, 376]} phone={[700, 650]} />` shows a panel image from `public/images/docs/`. Each one needs four WebP files: `<name>` and `<name>-phone`, each at full and half width. Crop to the part the step is about, and use invented data. What to press has a red frame, with the number of its step in the text.
- Write only what Sokmo does today. Say "coming in v0.2" for planned features and link the issue.

No route, sitemap or navigation edits are needed: the build picks up every guide.

## Check before a pull request

```sh
npm run typecheck
npm test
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
