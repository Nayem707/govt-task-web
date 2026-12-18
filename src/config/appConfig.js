/**
 * Public frontend configuration only.
 * Never put secrets, API keys, or private tokens in VITE_* variables —
 * anything prefixed with VITE_ is embedded in the client bundle.
 */

function readPublicString(key, fallback) {
  const value = import.meta.env[key]
  if (typeof value !== 'string') return fallback
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : fallback
}

/** Official Bangladesh e-Passport portal (public URL). */
export const OFFICIAL_PORTAL_URL = readPublicString(
  'VITE_OFFICIAL_PORTAL_URL',
  'https://www.epassport.gov.bd/landing',
)

/** Official contact page (public URL). */
export const OFFICIAL_CONTACT_URL = readPublicString(
  'VITE_OFFICIAL_CONTACT_URL',
  'https://www.epassport.gov.bd/contact',
)

/**
 * Application mode for UI messaging.
 * "demo" = client-only session; not production authentication.
 */
export const APP_MODE = readPublicString('VITE_APP_MODE', 'demo')

export const IS_DEMO_AUTH = APP_MODE === 'demo'

export const appConfig = Object.freeze({
  officialPortalUrl: OFFICIAL_PORTAL_URL,
  officialContactUrl: OFFICIAL_CONTACT_URL,
  appMode: APP_MODE,
  isDemoAuth: IS_DEMO_AUTH,
})
