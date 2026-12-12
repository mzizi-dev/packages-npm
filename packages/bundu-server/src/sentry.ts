/**
 * @bundu-labs/sentry-config — shared Sentry init for the Bundu
 * Ecosystem.
 *
 * Each app's `sentry.client.config.js` and `sentry.server.config.js`
 * collapse to two lines: import the matching factory, call it with
 * the app name. The factory returns a plain options object so the
 * caller still does `Sentry.init(makeXyz('nyuchi'))` and the SDK
 * import stays explicit at the call site (helps with tree-shaking
 * and IDE navigation).
 *
 * Policy lives here:
 *   - DSN: one shared Sentry project for all three apps; the
 *     `initialScope.tags.app` partitions signal in the UI.
 *   - PROD gate: caller wraps `Sentry.init()` in
 *     `if (import.meta.env.PROD)` — see the per-app config for the
 *     check. We don't bury that in the factory because consumers
 *     benefit from seeing it at the call site.
 *   - Sample rates: 10% of traces; no Session Replay. These are
 *     static marketing pages: errors are what matter, and replay
 *     shipped rrweb (~140 KB gzip, ~240-320 ms of blocking time on a
 *     mid-range phone) to every visitor while recording sessions.
 *     Cost-vs-signal policy — change here, propagates to every app.
 *   - No default PII: IP addresses and cookies are not sent. Privacy
 *     by design; we do not collect what we do not need.
 *
 * Callers import integrations by name and pass the instances in, so
 * the bundler can drop everything else in the SDK. Passing the whole
 * `import * as Sentry` namespace defeats tree-shaking.
 */

export const SENTRY_DSN =
  "https://98e6a295051222ca7ddc07e11ac4e383@o4510681534824448.ingest.de.sentry.io/4511395885219920";

/**
 * Browser SDK options. The caller passes integration instances it
 * imported by name from @sentry/astro (for example
 * `[browserTracingIntegration()]`), so this package doesn't import the
 * SDK and the app's bundle keeps only what it uses.
 */
export function makeClientConfig(app: string, integrations: unknown[] = []) {
  return {
    dsn: SENTRY_DSN,
    sendDefaultPii: false,
    integrations,
    enableLogs: true,
    tracesSampleRate: 0.1,
    initialScope: { tags: { app } },
  };
}

/** SSR / API-route SDK options. No browser-only integrations. */
export function makeServerConfig(app: string) {
  return {
    dsn: SENTRY_DSN,
    sendDefaultPii: false,
    enableLogs: true,
    tracesSampleRate: 0.1,
    initialScope: { tags: { app } },
  };
}
