// PostHog and Google Analytics 4, behind a consent choice.
//
// Both are configured at build time and stay off when their variable is empty:
//   VITE_POSTHOG_KEY        PostHog project token (phc_...); VITE_POSTHOG_PROJECT_TOKEN also works
//   VITE_POSTHOG_HOST       PostHog ingestion host, EU cloud by default
//   VITE_GA_MEASUREMENT_ID  GA4 measurement ID (G-...)
//
// Before the visitor chooses, and after they decline, PostHog runs in cookieless mode
// (no cookies, no local storage; cookieless mode must be switched on in the PostHog project
// settings) and Google Analytics is not loaded at all. Accepting switches PostHog to its usual
// persistence with session replay and loads GA4.
import { ref } from 'vue'

const POSTHOG_KEY = (import.meta.env.VITE_POSTHOG_KEY || import.meta.env.VITE_POSTHOG_PROJECT_TOKEN || '').trim()
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://eu.i.posthog.com'
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || ''

const STORAGE_KEY = 'analytics-consent'

export const analyticsEnabled = Boolean(POSTHOG_KEY || GA_ID)

// 'granted', 'denied' or 'pending'. Drives the consent banner.
export const consent = ref('pending')

let posthog = null
let gaLoaded = false

function readConsent() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'granted' || saved === 'denied' ? saved : 'pending'
  } catch {
    return 'pending'
  }
}

function saveConsent(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage blocked: the banner will simply ask again on the next visit.
  }
}

async function startPostHog(initial) {
  const { default: client } = await import('posthog-js')
  client.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    defaults: '2026-01-30',
    person_profiles: 'identified_only',
    cookieless_mode: 'on_reject',
    opt_out_capturing_by_default: true,
    // PostHog Logs: only lines sent through log() below are exported, never the console.
    logs: {
      serviceName: 'oskar-poprawski-dev-website',
      environment: import.meta.env.MODE,
    },
  })
  if (initial === 'granted') client.opt_in_capturing()
  posthog = client
}

function loadGoogleAnalytics() {
  if (gaLoaded || !GA_ID) return
  gaLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)
}

// Removes the GA cookies (_ga, _ga_<id>) set on this domain and its parent domains.
function clearGoogleAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid')
  const parts = window.location.hostname.split('.')
  const domains = ['']
  for (let i = 0; i < parts.length - 1; i += 1) domains.push(`; domain=.${parts.slice(i).join('.')}`)
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

export function initAnalytics() {
  if (!analyticsEnabled || typeof window === 'undefined') return
  consent.value = readConsent()
  if (POSTHOG_KEY) startPostHog(consent.value)
  if (consent.value === 'granted') loadGoogleAnalytics()
}

export function setConsent(value) {
  const previous = consent.value
  consent.value = value
  saveConsent(value)
  if (value === 'granted') {
    posthog?.opt_in_capturing()
    loadGoogleAnalytics()
  } else {
    posthog?.opt_out_capturing()
    if (window.gtag) window['ga-disable-' + GA_ID] = true
    clearGoogleAnalyticsCookies()
    // GA's script is already running if consent is withdrawn: a reload drops it.
    if (previous === 'granted' && gaLoaded) window.location.reload()
  }
}

// Sends a custom event. Does nothing until PostHog has loaded, or when it isn't configured.
export function track(event, properties) {
  posthog?.capture(event, properties)
}

// Reports an uncaught error to PostHog error tracking.
export function trackException(error, properties) {
  posthog?.captureException(error, properties)
}

// Sends a structured log line to PostHog Logs. Keep attributes free of personal data.
export function log(level, body, attributes) {
  posthog?.logger[level](body, attributes)
}

// Shows the banner again from the footer link.
export function reopenConsent() {
  consent.value = 'pending'
}
