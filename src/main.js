import { createApp } from 'vue'
import posthog from 'posthog-js'
import '@fontsource-variable/archivo/wdth.css'
import './styles/main.css'
import App from './App.vue'
import { i18n, syncLocalePath } from './i18n.js'
import { log } from './analytics.js'

// Leave the client uninitialized when the token is missing rather than passing an empty key.
const posthogToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN?.trim()

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: import.meta.env.VITE_POSTHOG_HOST,
    defaults: '2026-01-30',
    // Logs: only lines sent via posthog.logger are exported; console capture is left off.
    logs: {
      serviceName: 'oskar-poprawski-dev-website',
      environment: import.meta.env.MODE,
    },
  })
} else if (import.meta.env.DEV) {
  console.error(
    'VITE_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_POSTHOG_PROJECT_TOKEN is configured',
  )
}

syncLocalePath(i18n.global.locale.value)
const app = createApp(App).use(i18n)

// Report uncaught Vue errors to PostHog (no-op if PostHog was not initialized).
app.config.errorHandler = (err, instance, info) => {
  if (posthogToken) {
    posthog.captureException(err, { vue_info: info })
    log('error', 'vue_unhandled_error', { vue_info: info, error_name: err?.name })
  }
  console.error(err)
}

app.mount('#app')
log('info', 'app_mounted', { locale: i18n.global.locale.value })
