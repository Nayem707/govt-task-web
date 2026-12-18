import { describe, expect, it } from 'vitest'
import { homeFor, resolvePostLoginPath } from './authPaths'

describe('homeFor', () => {
  it('sends admins to /admin', () => {
    expect(homeFor({ role: 'admin' })).toBe('/admin')
  })

  it('sends users and missing roles to /app', () => {
    expect(homeFor({ role: 'user' })).toBe('/app')
    expect(homeFor({})).toBe('/app')
    expect(homeFor(null)).toBe('/app')
  })
})

describe('resolvePostLoginPath', () => {
  const user = { role: 'user' }
  const admin = { role: 'admin' }

  it('returns role home when from is missing or unsafe', () => {
    expect(resolvePostLoginPath(user, undefined)).toBe('/app')
    expect(resolvePostLoginPath(user, '//evil.com')).toBe('/app')
    expect(resolvePostLoginPath(user, 'https://evil.com')).toBe('/app')
    expect(resolvePostLoginPath(admin, null)).toBe('/admin')
  })

  it('ignores guest auth routes as destinations', () => {
    expect(resolvePostLoginPath(user, '/login')).toBe('/app')
    expect(resolvePostLoginPath(user, '/register')).toBe('/app')
  })

  it('blocks non-admins from admin destinations', () => {
    expect(resolvePostLoginPath(user, '/admin')).toBe('/app')
    expect(resolvePostLoginPath(user, '/admin/settings')).toBe('/app')
  })

  it('blocks non-users from /app destinations', () => {
    expect(resolvePostLoginPath(admin, '/app')).toBe('/admin')
    expect(resolvePostLoginPath(admin, '/app/profile')).toBe('/admin')
  })

  it('honors a safe in-app from path for the matching role', () => {
    expect(resolvePostLoginPath(user, '/app')).toBe('/app')
    expect(resolvePostLoginPath(user, '/app/profile')).toBe('/app/profile')
    expect(resolvePostLoginPath(admin, '/admin')).toBe('/admin')
    expect(resolvePostLoginPath(admin, '/admin/reports')).toBe('/admin/reports')
  })
})
