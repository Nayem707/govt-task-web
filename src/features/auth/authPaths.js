/** Demo auth helpers — not production security. */

export function homeFor(user) {
  return user?.role === 'admin' ? '/admin' : '/app'
}

/**
 * Resolve where to send the user after demo login.
 * Honors `location.state.from` when it is a safe in-app path
 * compatible with the signed-in role.
 */
export function resolvePostLoginPath(user, from) {
  const home = homeFor(user)
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//')) {
    return home
  }
  if (from === '/login' || from === '/register') {
    return home
  }
  if (from.startsWith('/admin') && user?.role !== 'admin') {
    return home
  }
  if (
    (from === '/app' || from.startsWith('/app/')) &&
    user?.role !== 'user'
  ) {
    return home
  }
  return from
}
