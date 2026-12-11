import { createI18n } from 'vue-i18n'
import en from './locales/en.js'
import pl from './locales/pl.js'

export const SUPPORTED_LOCALES = ['pl', 'en']

const isPolishPath = (pathname) => /\/pl\/?(index\.html)?$/.test(pathname)

// Keeps the address bar on the URL that matches the language: <base>/ for English, <base>/pl/ for Polish.
export function syncLocalePath(locale) {
  if (typeof window === 'undefined') return
  const { pathname, hash } = window.location
  const base = pathname.replace(/pl\/?(index\.html)?$/, '').replace(/index\.html$/, '')
  const target = locale === 'pl' ? `${base}pl/` : base
  if (target !== pathname) window.history.replaceState(null, '', target + hash)
}

const STORAGE_KEY = 'locale'

// Priority: ?lang= query param, then the visitor's saved choice, then the browser language.
function detectLocale() {
  // The build-time prerender has no browser: it renders English.
  if (typeof window === 'undefined') return 'en'

  // The Polish page lives under /pl/; its locale is fixed by the URL.
  if (isPolishPath(window.location.pathname)) return 'pl'

  const fromQuery = new URLSearchParams(window.location.search).get('lang')
  if (SUPPORTED_LOCALES.includes(fromQuery)) return fromQuery

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED_LOCALES.includes(saved)) return saved
  } catch {
    // Storage can be blocked (e.g. private mode); fall through to the browser language.
  }

  return (navigator.language || '').toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

// Polish typography: a one-letter word (a, i, o, u, w, z) never ends a line, so it is tied
// to the next word with a no-break space.
function tieOrphans(value) {
  if (typeof value === 'string') return value.replace(/(^|\s)([aiouwzAIOUWZ])\s+/g, '$1$2\u00a0')
  if (Array.isArray(value)) return value.map(tieOrphans)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, tieOrphans(item)]))
  }
  return value
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'en',
  messages: { en, pl: tieOrphans(pl) },
})

export function rememberLocale(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Not critical: the choice simply won't persist.
  }
}
