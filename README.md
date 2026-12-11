# oskar-poprawski-dev-website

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

The language is picked in this order: the `?lang=pl` or `?lang=en` query parameter, the visitor's
previous choice (saved in `localStorage`), then the browser language (Polish for `pl-*`, English otherwise).
Visitors can switch with the PL/EN toggle in the header.

## Prerendering

`npm run build` also renders the page to static HTML (English) with `src/entry-server.js` and
`scripts/prerender.mjs`, so search engines, link previews and AI tools that don't run JavaScript
can read the full content. `index.html` additionally carries schema.org `Person` data; keep it in
sync with the copy in `src/locales/` when the profile changes.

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

Vite uses a relative `base` (`./`), so the site works both under `https://niezdamy.github.io/oskar-poprawski-dev-website/`
and on a custom domain without changes.
