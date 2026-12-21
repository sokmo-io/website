# sokmo.io

The website for [Sokmo](https://github.com/sokmo-io/sokmo), the open-source, self-hosted server panel for Laravel apps. User documentation will live here too, under `/docs` (see [sokmo-io/sokmo#82](https://github.com/sokmo-io/sokmo/issues/82)).

The marketing page uses plain HTML, CSS and JavaScript. It has no build step, framework, third-party requests or web fonts. It uses local fonts, with Inter and Georgia first in the sans and italic font stacks.

```
.
├── index.html        the page
├── css/style.css     all styles
├── js/main.js        the navigation menu and deploy simulator
├── images/           panel screenshots, contours.svg, banners, og.png and icons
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

Also check by hand.

- **Keyboard** — Follow the skip link. On narrow screens, open the menu and press Escape to return focus. Use Enter or Space on “Push a good release” and “Push a broken release”. Check the result in the live region. Switch releases during a run and check that only the new run finishes.
- **Reduced motion** — Set `prefers-reduced-motion` to `reduce`. Both choices should show the result immediately.
- **Phone widths** — Try 320, 390 and 430 CSS pixels. Check for sideways scrolling, visible focus, readable command wrapping and room for both simulator buttons.
- **Image selection** — Check both colour schemes on each side of 700 px. The single preloaded screenshot should match the opening image. On phones, the site detail reuses the same file.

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

Use the [Sokmo README](https://github.com/sokmo-io/sokmo#readme) for product wording, the [changelog](https://github.com/sokmo-io/sokmo/blob/main/CHANGELOG.md) for changes and the README roadmap for plans. The deploy simulator follows the README’s [deploy sequence](https://github.com/sokmo-io/sokmo#how-a-deploy-works). Step duration is illustrative. The MCP conversation and Diary entry illustrate the documented actions. The local setup groups the commands into three steps and marks the seed command as optional.

- When [the docs](https://github.com/sokmo-io/sokmo/issues/82) land, change “Read the guide” in `index.html` to `/docs/`.
- When v0.2 ships, revisit the development notice, supported runtimes and installation instructions.

## Images

The hero uses lossless WebP copies of approved demo screenshots from `design/banner/shots/` in the Sokmo repository. Use `cwebp -lossless` when replacing them. The desktop image is 2880 × 1800. At 700 px and below the hero shows the rollback notice from the 1170 × 2532 phone view. The site section crops the same phone view to the tabs and health chart. Check both CSS crops when updating images. The server diagram lives in `index.html`, separate from the screenshots.

Dark is the default. Keep the preload media conditions in sync with the hero picture sources for light mode and phone widths. The share card uses the full dark composition, scaled to 1260 × 630 and centre-cropped to 1200 × 630. Update both social tags and the JSON-LD image URL together when replacing it.

The header and footer use the `#logo-mark` and `#logo-word` symbols in `index.html`. The favicons and manifest icons come from `design/logo/` in the Sokmo repository.

## Contributing

Changes go through pull requests. Read the [contributing guide](https://github.com/sokmo-io/.github/blob/main/CONTRIBUTING.md); report security problems privately as the [security policy](https://github.com/sokmo-io/sokmo/security/policy) explains.

## License

MIT, like Sokmo. See [LICENSE](LICENSE).
