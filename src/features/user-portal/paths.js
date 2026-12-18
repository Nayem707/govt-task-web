/** Canonical user-portal paths (demo SPA — not production auth). */

export const USER_HOME = '/user/dashboard'

export const USER_PATHS = Object.freeze({
  root: '/user',
  dashboard: '/user/dashboard',
  applications: '/user/applications',
  application: (id) => `/user/applications/${encodeURIComponent(id)}`,
  apply: '/user/apply',
  tracking: '/user/tracking',
  profile: '/user/profile',
  settings: '/user/settings',
  notifications: '/user/notifications',
  support: '/user/support',
})

/** Legacy entry used before Phase 6. */
export const LEGACY_USER_HOME = '/app'

export function isUserPortalPath(pathname) {
  if (typeof pathname !== 'string') return false
  return (
    pathname === LEGACY_USER_HOME ||
    pathname.startsWith(`${LEGACY_USER_HOME}/`) ||
    pathname === USER_PATHS.root ||
    pathname.startsWith(`${USER_PATHS.root}/`)
  )
}
