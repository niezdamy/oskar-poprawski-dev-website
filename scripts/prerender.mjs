// Injects the server-rendered markup into dist/index.html, then removes the SSR bundle.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const appHtml = await render('en')

const template = await readFile(indexPath, 'utf8')
const placeholder = '<div id="app"></div>'
if (!template.includes(placeholder)) throw new Error(`Placeholder ${placeholder} not found in dist/index.html`)

await writeFile(indexPath, template.replace(placeholder, `<div id="app">${appHtml}</div>`))
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${appHtml.length} characters into dist/index.html`)
