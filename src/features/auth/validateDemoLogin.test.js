import { describe, expect, it } from 'vitest'
import { validateDemoLogin } from './validateDemoLogin'

describe('validateDemoLogin', () => {
  it('requires email and password', () => {
    expect(validateDemoLogin({ email: '', password: '' }).ok).toBe(false)
    expect(validateDemoLogin({ email: 'a@b.com', password: '' }).ok).toBe(false)
    expect(validateDemoLogin({ email: '', password: 'x' }).ok).toBe(false)
  })

  it('rejects invalid email formats', () => {
    const result = validateDemoLogin({ email: 'not-an-email', password: 'secret' })
    expect(result.ok).toBe(false)
    expect(result.message).toMatch(/ইমেইল/)
  })

  it('accepts trimmed valid credentials', () => {
    const result = validateDemoLogin({
      email: '  user@example.com ',
      password: 'secret',
    })
    expect(result).toEqual({
      ok: true,
      email: 'user@example.com',
      password: 'secret',
    })
  })
})
