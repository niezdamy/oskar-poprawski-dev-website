import posthog from 'posthog-js'

// Safe capture helper: a no-op unless PostHog was initialized (token configured) in the browser.
export function track(event, properties) {
  if (typeof window === 'undefined' || !posthog.__loaded) return
  posthog.capture(event, properties)
}

// Structured log line sent to PostHog Logs through the dedicated posthog.logger (no console output).
// Only lines emitted through this helper are exported; the app's own console logging is untouched.
// Keep attributes free of user data, secrets and request bodies.
export function log(level, body, attributes) {
  if (typeof window === 'undefined' || !posthog.__loaded) return
  posthog.logger[level](body, attributes)
}
