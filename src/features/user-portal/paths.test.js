import { describe, expect, it } from 'vitest'
import { USER_HOME, USER_PATHS, isUserPortalPath } from './paths'

describe('user portal paths', () => {
  it('builds application detail paths safely', () => {
    expect(USER_PATHS.application('EP-2026-100421')).toBe(
      '/user/applications/EP-2026-100421',
    )
  })

  it('detects user and legacy portal paths', () => {
    expect(isUserPortalPath(USER_HOME)).toBe(true)
    expect(isUserPortalPath('/user/settings')).toBe(true)
    expect(isUserPortalPath('/app')).toBe(true)
    expect(isUserPortalPath('/admin')).toBe(false)
  })
})
