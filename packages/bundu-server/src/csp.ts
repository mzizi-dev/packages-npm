/**
 * Canonical Content-Security-Policy string for every app in the
 * Bundu Ecosystem (nyuchi, bundu, mukoko).
 *
 * Vercel serves these as static headers via each app's `vercel.json`,
 * which means the value must be literally present in the JSON. The
 * sync flow:
 *   1. This module is the canonical source.
 *   2. `scripts/sync-csp.mjs` writes the string into each
 *      app's vercel.json under headers[].value when invoked.
 *   3. `scripts/sync-csp.mjs --check` is wired into CI; it
 *      compares the on-disk values against this constant and exits
 *      non-zero on drift. New CSP changes land here, then `npm run
 *      sync-csp` propagates them.
 *
 * Allowlist rationale (per source):
 *   - script-src: 'self' for first-party JS; GA/GTM for analytics;
 *     Vercel scripts for Insights/Speed Insights; Sentry CDN + ingest;
 *     Vercel Live for preview comments; Cloudflare Turnstile for
 *     newsletter form challenges; Intercom for chat widget.
 *   - style-src: 'unsafe-inline' covers Tailwind's runtime-injected
 *     styles and Astro's view-transition shims; Google Fonts.
 *   - img-src: Sanity CDN for editorial imagery; GA pixels; Vercel
 *     blob storage for uploads; Intercom CDN for static avatars +
 *     downloads.
 *   - font-src: Google Fonts; Intercom font CDN.
 *   - connect-src: Sentry transports (incl. *.ingest); Vercel
 *     Insights/Live; GA; Sanity API; Pusher (Vercel Live); Intercom
 *     REST + WebSocket transports for the messenger; the Bundu
 *     standards register, read by bundu.org's WebMCP tools.
 *   - frame-src: Vercel Live preview; Cloudflare Turnstile iframe;
 *     Intercom sheets (forms-in-messenger).
 *   - form-action: 'self' + Formspree for the newsletter forms.
 *   - frame-ancestors: 'none' — clickjacking guard, never embed
 *     these sites in a frame.
 *
 * NOTE: When adding a new third-party, prefer the most specific
 * subdomain. Wildcards are tolerated only where the vendor's
 * infrastructure rotates subdomains internally (Sentry, GA).
 */
export const CSP_HEADER_VALUE = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://va.vercel-scripts.com",
    "https://browser.sentry-cdn.com",
    "https://*.sentry.io",
    "https://vercel.live",
    "https://challenges.cloudflare.com",
    "https://widget.intercom.io",
    "https://js.intercomcdn.com",
  ].join(" "),
  [
    "style-src 'self' 'unsafe-inline'",
    "https://fonts.googleapis.com",
    "https://vercel.live",
  ].join(" "),
  [
    "img-src 'self' data: blob:",
    "https://cdn.sanity.io",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://*.public.blob.vercel-storage.com",
    "https://js.intercomcdn.com",
    "https://static.intercomassets.com",
    "https://downloads.intercomcdn.com",
    "https://uploads.intercomusercontent.com",
  ].join(" "),
  [
    "font-src 'self' data:",
    "https://fonts.gstatic.com",
    "https://js.intercomcdn.com",
  ].join(" "),
  [
    "connect-src 'self'",
    "https://*.sentry.io",
    "https://*.ingest.sentry.io",
    "https://va.vercel-scripts.com",
    "https://vitals.vercel-insights.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://cdn.sanity.io",
    "https://*.api.sanity.io",
    "https://standards.bundu.org",
    "https://vercel.live",
    "wss://ws-us3.pusher.com",
    "https://api-iam.intercom.io",
    "https://nexus-websocket-a.intercom.io",
    "https://nexus-websocket-b.intercom.io",
    "wss://nexus-websocket-a.intercom.io",
    "wss://nexus-websocket-b.intercom.io",
    "https://uploads.intercomcdn.com",
  ].join(" "),
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "media-src 'self' https://js.intercomcdn.com",
  [
    "frame-src 'self'",
    "https://vercel.live",
    "https://challenges.cloudflare.com",
    "https://intercom-sheets.com",
  ].join(" "),
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self' https://formspree.io",
  "upgrade-insecure-requests",
].join("; ");
