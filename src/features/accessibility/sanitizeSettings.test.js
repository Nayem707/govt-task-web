import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS } from './constants'
import { sanitizeCssColor, sanitizeSettings } from './sanitizeSettings'

describe('sanitizeCssColor', () => {
  it('allows empty, inherit, swatches, and hex', () => {
    expect(sanitizeCssColor('')).toBe('')
    expect(sanitizeCssColor('#fff')).toBe('#fff')
    expect(sanitizeCssColor('#ffffff')).toBe('#ffffff')
    expect(sanitizeCssColor('#000000')).toBe('#000000')
  })

  it('rejects unsafe or unknown values', () => {
    expect(sanitizeCssColor('red; } body { background: url(x)')).toBe('')
    expect(sanitizeCssColor('url(javascript:alert(1))')).toBe('')
    expect(sanitizeCssColor(null)).toBe('')
  })
})

describe('sanitizeSettings', () => {
  it('drops unknown keys and clamps font size', () => {
    const cleaned = sanitizeSettings({
      ...DEFAULT_SETTINGS,
      fontSizeLevel: 99,
      __proto__: { polluted: true },
      evil: 'nope',
      darkMode: true,
    })

    expect(cleaned.fontSizeLevel).toBe(DEFAULT_SETTINGS.fontSizeLevel)
    expect(cleaned.darkMode).toBe(true)
    expect(cleaned).not.toHaveProperty('evil')
  })

  it('strips unsafe color fields from storage payloads', () => {
    const cleaned = sanitizeSettings({
      ...DEFAULT_SETTINGS,
      textColor: 'expression(alert(1))',
      backgroundColor: '#ed4c5c',
    })
    expect(cleaned.textColor).toBe('')
    expect(cleaned.backgroundColor).toBe('#ed4c5c')
  })
})
