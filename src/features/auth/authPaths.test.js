import { describe, expect, it } from 'vitest'
import { homeFor, resolvePostLoginPath } from './authPaths'

describe('homeFor', () => {
  it('sends admins to /admin', () => {
    expect(homeFor({ role: 'admin' })).toBe('/admin')
  })

  it('sends users and missing roles to /user/dashboard', () => {
    expect(homeFor({ role: 'user' })).toBe('/user/dashboard')
    expect(homeFor({})).toBe('/user/dashboard')
    expect(homeFor(null)).toBe('/user/dashboard')
  })
})

describe('resolvePostLoginPath', () => {
  const user = { role: 'user' }
  const admin = { role: 'admin' }

  it('returns role home when from is missing or unsafe', () => {
    expect(resolvePostLoginPath(user, undefined)).toBe('/user/dashboard')
    expect(resolvePostLoginPath(user, '//evil.com')).toBe('/user/dashboard')
    expect(resolvePostLoginPath(user, 'https://evil.com')).toBe('/user/dashboard')
    expect(resolvePostLoginPath(admin, null)).toBe('/admin')
  })

  it('ignores guest auth routes as destinations', () => {
    expect(resolvePostLoginPath(user, '/login')).toBe('/user/dashboard')
    expect(resolvePostLoginPath(user, '/register')).toBe('/user/dashboard')
  })

  it('blocks non-admins from admin destinations', () => {
    expect(resolvePostLoginPath(user, '/admin')).toBe('/user/dashboard')
    expect(resolvePostLoginPath(user, '/admin/settings')).toBe('/user/dashboard')
  })

  it('blocks non-users from user portal destinations', () => {
    expect(resolvePostLoginPath(admin, '/user/dashboard')).toBe('/admin')
    expect(resolvePostLoginPath(admin, '/app')).toBe('/admin')
  })

  it('maps legacy /app bookmarks to the canonical dashboard', () => {
    expect(resolvePostLoginPath(user, '/app')).toBe('/user/dashboard')
    expect(resolvePostLoginPath(user, '/app/profile')).toBe('/user/dashboard')
  })

  it('honors a safe in-app from path for the matching role', () => {
    expect(resolvePostLoginPath(user, '/user/applications')).toBe(
      '/user/applications',
    )
    expect(resolvePostLoginPath(admin, '/admin')).toBe('/admin')
  })
})
