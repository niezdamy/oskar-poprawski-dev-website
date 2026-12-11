# oskar-poprawski-dev-website

https://oskarpoprawski.dev

Company website of Oskar Poprawski (sole proprietorship): DevOps and cloud engineering.
Built with Vue 3 and Vite, available in Polish and English, and deployed to GitHub Pages.

## Project structure

```
src/
  config/company.js   Language-independent details: e-mail, phone, tax IDs, address, profile links
  locales/en.js       English copy
  locales/pl.js       Polish copy
  i18n.js             vue-i18n setup and language detection
  components/         One component per page section
  styles/main.css     Design tokens and all styles
```

## Editing content

- Text shown on the page lives in `src/locales/en.js` and `src/locales/pl.js`. Keep both files in the same shape.
- Contact and legal details live in `src/config/company.js`. Empty fields are hidden on the page.

## Languages

English lives at the site root and Polish at `/pl/`. On the root page the language is picked in this order:
the `?lang=pl` or `?lang=en` query parameter, the visitor's previous choice (saved in `localStorage`),
then the browser language. The PL/EN toggle switches in place and moves the address bar to the matching URL.

## Prerendering and SEO

`npm run build` renders each language to static HTML (`src/entry-server.js`, `scripts/prerender.mjs`):
`dist/index.html` (English, canonical) and `dist/pl/index.html` (Polish), each with its own title, description,
canonical URL, hreflang alternates and Open Graph tags, plus `dist/sitemap.xml`. Search engines, link previews
and AI tools that don't run JavaScript therefore see the full content. `index.html` also carries schema.org
`Person` data; keep it in sync with `src/locales/` when the profile changes. The public URL is `siteUrl` in
`src/config/company.js`; the social preview image is `public/og-image.png`.

## Local development

```bash
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repository settings (Settings → Pages) the source must be set to **GitHub Actions**.

The site is served at `https://oskarpoprawski.dev/` (custom domain set in Settings → Pages; DNS at Cloudflare).
Vite uses a relative `base` (`./`), so the build also works under `https://niezdamy.github.io/oskar-poprawski-dev-website/`.
