// Build-time entry: renders the page to static HTML so crawlers, link previews and AI tools
// that don't run JavaScript still see the full content. The browser then mounts the live app.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { i18n } from './i18n.js'

export async function render(locale = 'en') {
  i18n.global.locale.value = locale
  const app = createSSRApp(App).use(i18n)
  const html = await renderToString(app)
  return {
    html,
    title: i18n.global.t('meta.title'),
    description: i18n.global.t('meta.description'),
  }
}
