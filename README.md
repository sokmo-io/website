# sokmo.io

The website for [Sokmo](https://github.com/sokmo-io/sokmo), the open-source, self-hosted server panel for Laravel apps. User documentation will live here too, under `/docs` (see [sokmo-io/sokmo#82](https://github.com/sokmo-io/sokmo/issues/82)).

The marketing page uses plain HTML, CSS and JavaScript. It has no build step, framework, third-party requests or web fonts. It uses Inter when installed and the system font otherwise.

```
.
├── index.html        the page
├── css/style.css     all styles
├── js/main.js        the deploy simulator
├── images/           dark and light hero banners, og.png and manifest icons
├── .github/          workflows/ci.yml and check_links.py
├── _headers          security and cache headers for Cloudflare Pages / Netlify
├── robots.txt, sitemap.xml, site.webmanifest, favicons
```

## Preview

Serve the repository with any static server and open the page:

```bash
python3 -m http.server 4173
# or
npx http-server . -p 4173
```

Then open <http://localhost:4173/>. Use a server rather than opening `index.html` from disk: browsers can refuse the manifest over `file://`.

## Check it before you publish

The `website` job in GitHub Actions validates HTML and checks internal links, including fragments and image sources, on pushes and pull requests. Run the same checks from the project root with Node.js 24 and Python 3.

```bash
npx --yes html-validate@11.29.0 "**/*.html"
python3 .github/check_links.py
```

With the preview server running, check mobile and desktop performance.

```bash
# Lighthouse (performance, accessibility, best practices, SEO), mobile and desktop
npx lighthouse http://localhost:4173/ --view
npx lighthouse http://localhost:4173/ --preset=desktop --view
```

Also check by hand:

- **Keyboard:** Tab through the page. "Ship a good release" and "Ship a broken release" run the simulator with Enter or Space; the result is announced in a polite live region.
- **Reduced motion:** turn on "Reduce motion" in the OS (or DevTools → Rendering → `prefers-reduced-motion: reduce`). The simulator jumps straight to its final state and the step spinner and log animation are off.
- **Phone width:** 390 px wide, no sideways scrolling.

## Deploy

Upload the contents of this repository to any static host, with `index.html` at the root of `https://sokmo.io/`. Nothing needs building.

- **Cloudflare Pages or Netlify:** build command empty, output directory `.` (repository root). Both read `_headers`.
- **GitHub Pages, S3 + CloudFront, Caddy, nginx, anything else:** copy the files, then set the headers from `_headers` in that host's config (a Content-Security-Policy, `nosniff`, and a long cache lifetime for `images/`). Enable gzip or Brotli for HTML, CSS and JS.

`README.md`, `_headers` and `.gitignore` are harmless if they end up published.

After a deploy:

- Bump `<lastmod>` in `sitemap.xml` when the content changes.
- The file names are not hashed. If you change `css/style.css` or `js/main.js`, the one-hour cache in `_headers` means visitors get it within the hour. If you replace an image or font, give it a new file name.
- Check the share card with a social preview tool: `images/og.png` is 1200 × 630.

## When things change

Use the [Sokmo README](https://github.com/sokmo-io/sokmo#readme) for product wording, the [changelog](https://github.com/sokmo-io/sokmo/blob/main/CHANGELOG.md) for changes and the [roadmap](https://github.com/orgs/sokmo-io/projects/2) for planned features. The deploy simulator follows the README’s [deploy sequence](https://github.com/sokmo-io/sokmo#how-a-deploy-works). Its logs and timings are examples.

- When [the docs](https://github.com/sokmo-io/sokmo/issues/82) land, change “Read the docs” in `index.html` to `/docs/`.
- When v0.2 ships, revisit the development notice, supported runtimes and installation instructions.

## Images

The hero uses the approved 2400 × 1200 PNGs from `docs/images/` in the Sokmo repository and lossless WebP copies. CSS shows the panel side of each banner alongside an HTML headline. Dark is the default, with a light variant selected by `prefers-color-scheme`. The share card uses the full dark composition, scaled to 1260 × 630 and centre-cropped to 1200 × 630. Update both social tags and the JSON-LD image URL together when replacing it.

The header and footer use the `#logo-mark` and `#logo-word` symbols in `index.html`. The favicons and manifest icons come from `design/logo/` in the Sokmo repository.

## Contributing

Changes go through pull requests. Read the [contributing guide](https://github.com/sokmo-io/.github/blob/main/CONTRIBUTING.md); report security problems privately as the [security policy](https://github.com/sokmo-io/sokmo/security/policy) explains.

## License

MIT, like Sokmo. See [LICENSE](LICENSE).
