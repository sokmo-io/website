# sokmo.io

The Sokmo website uses React 19, React Router 8 in framework mode, Vite 8 and Tailwind CSS 4. It prerenders the homepage, the documentation index and every MDX guide. The deployed site needs no application server.

## Development

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The homepage lives in `app/routes/home.tsx`, its illustrations and interactive examples in `app/components/`, and the shared styles in `app/app.css`. Theme selection follows the operating system.

## Documentation

Add a file to `app/docs/content/` with a lowercase, hyphenated filename. For example, `run-locally.mdx` maps to `/docs/run-locally`. Start each file with YAML frontmatter.

```mdx
---
title: Run Sokmo locally
description: Start the panel from source.
order: 2
section: Getting started
---

## Requirements

<Callout type="note">

The panel installer is coming in v0.2.

</Callout>
```

The layout supplies the page title, description, grouped navigation and edit link. Use a unique numeric order across all guides. Level two and three headings populate the table of contents. Fenced code gets a copy button. Callouts accept `note` and `warning`.

`app/docs/library.ts` imports the MDX modules eagerly. `app/docs/slugs.ts` supplies build paths to `react-router.config.ts`. No manual route or sitemap edits are needed for a new guide.

## Build and verify

```sh
npm run typecheck
npm run build
npx --yes html-validate@11.29.0 "build/client/**/*.html"
python3 .github/check_links.py
```

CI runs the same checks after a clean install. The HTML validator accepts React’s attribute casing, empty attributes, void elements and streaming IDs. The link checker reads local files and fragments without contacting external sites.

The build runs React Router’s prerenderer. If the environment denies its temporary preview socket with `EPERM`, `scripts/build.mjs` renders the same static routes in process. This fallback supports pages without server loaders. The postbuild script creates `sitemap.xml` and adds hashes of the generated inline scripts to the Content Security Policy in `build/client/_headers`.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Framework preset | None |
| Build command | `npm ci && npm run build` |
| Build output directory | `build/client` |
| Node version | `NODE_VERSION=24` |

Publish the whole output directory, including its generated `_headers`. Keep HTML and scripts unchanged after the build so their CSP hashes remain valid. Serve each path’s prerendered HTML directly. A catch-all rewrite to the homepage would hide the documentation pages.
