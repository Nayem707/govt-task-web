import { describe, expect, it } from 'vitest'
import reducer, { login, logout } from './authSlice'

describe('authSlice', () => {
  it('starts logged out', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ user: null })
  })

  it('stores the demo user on login', () => {
    const user = { email: 'a@b.com', role: 'user', name: 'a' }
    expect(reducer({ user: null }, login(user))).toEqual({ user })
  })

  it('clears the user on logout', () => {
    const state = { user: { email: 'a@b.com', role: 'admin' } }
    expect(reducer(state, logout())).toEqual({ user: null })
  })
})
