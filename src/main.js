import { createApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import './styles/main.css'
import App from './App.vue'
import { i18n, syncLocalePath } from './i18n.js'
import { initAnalytics, log, trackException } from './analytics.js'

syncLocalePath(i18n.global.locale.value)
initAnalytics()

const app = createApp(App).use(i18n)
// Uncaught Vue errors go to PostHog error tracking as well as the console.
app.config.errorHandler = (error, instance, info) => {
  trackException(error, { vue_info: info })
  log('error', 'vue_unhandled_error', { vue_info: info, error_name: error?.name })
  console.error(error)
}
app.mount('#app')
