// Writes one static, fully rendered page per language and the sitemap:
//   dist/index.html     English (canonical, x-default)
//   dist/pl/index.html  Polish
//   dist/sitemap.xml
//   dist/llms.txt       Markdown summary for language models
// Then removes the SSR bundle.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import { company } from '../src/config/company.js'
import { llmsTxt, structuredData } from './agent-files.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')
const site = company.siteUrl

const pages = [
  { locale: 'en', ogLocale: 'en_GB', url: site, file: 'index.html', depth: 0 },
  { locale: 'pl', ogLocale: 'pl_PL', url: `${site}pl/`, file: 'pl/index.html', depth: 1 },
]

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function headTags(page, meta) {
  const alternates = pages
    .map((p) => `<link rel="alternate" hreflang="${p.locale}" href="${p.url}" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${site}" />`)
  const others = pages.filter((p) => p !== page).map((p) => `<meta property="og:locale:alternate" content="${p.ogLocale}" />`)
  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${page.url}" />`,
    ...alternates,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${escapeAttr(company.name)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:image" content="${site}og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${page.ogLocale}" />`,
    ...others,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="alternate" type="text/markdown" href="${site}llms.txt" title="Summary for AI agents" />`,
    `<script type="application/ld+json">\n${structuredData(page.locale, page.url)}\n    </script>`,
  ].join('\n    ')
}

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

for (const required of ['<div id="app"></div>', '<!--seo-head-->']) {
  if (!template.includes(required)) throw new Error(`${required} not found in dist/index.html`)
}

for (const page of pages) {
  const meta = await render(page.locale)
  let html = template
    .replace('<html lang="en">', `<html lang="${page.locale}">`)
    .replace('<!--seo-head-->', headTags(page, meta))
    .replace('<div id="app"></div>', `<div id="app">${meta.html}</div>`)

  // Pages in subfolders reach the shared assets one level up.
  if (page.depth > 0) html = html.replace(/(href|src)="\.\//g, `$1="${'../'.repeat(page.depth)}`)

  const target = resolve(dist, page.file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
  console.log(`Prerendered ${page.file} (${page.locale})`)
}

const today = new Date().toISOString().slice(0, 10)
const urls = pages
  .map(
    (page) => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${today}</lastmod>
${pages.map((p) => `    <xhtml:link rel="alternate" hreflang="${p.locale}" href="${p.url}" />`).join('\n')}
  </url>`,
  )
  .join('\n')
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
)

await writeFile(resolve(dist, 'llms.txt'), llmsTxt())
console.log('Wrote llms.txt')

await rm(ssrDir, { recursive: true, force: true })
