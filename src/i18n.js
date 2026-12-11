import { createI18n } from 'vue-i18n'
import en from './locales/en.js'
import pl from './locales/pl.js'

export const SUPPORTED_LOCALES = ['pl', 'en']
const STORAGE_KEY = 'locale'

// Priority: ?lang= query param, then the visitor's saved choice, then the browser language.
function detectLocale() {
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

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'en',
  messages: { en, pl },
})

export function rememberLocale(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Not critical: the choice simply won't persist.
  }
}
