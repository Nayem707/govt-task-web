import { beforeEach, describe, expect, it } from 'vitest'
import { applyAccessibilitySettings, clearAccessibilitySettings } from './applySettings'
import { DEFAULT_SETTINGS } from './constants'

describe('applyAccessibilitySettings', () => {
  beforeEach(() => {
    document.documentElement.className = ''
    document.documentElement.removeAttribute('style')
    delete document.documentElement.dataset.a11yProfile
  })

  it('toggles root classes and CSS variables from settings', () => {
    applyAccessibilitySettings({
      ...DEFAULT_SETTINGS,
      fontSizeLevel: 3,
      darkMode: true,
      contrast: true,
      stopAnimations: true,
      profile: 'motor',
    })

    const root = document.documentElement
    expect(root.classList.contains('a11y-font-scaled')).toBe(true)
    expect(root.classList.contains('a11y-dark-mode')).toBe(true)
    expect(root.classList.contains('a11y-contrast')).toBe(true)
    expect(root.classList.contains('a11y-stop-animations')).toBe(true)
    expect(root.dataset.a11yProfile).toBe('motor')
    expect(root.style.getPropertyValue('--a11y-font-scale')).toBe('1.25')
  })

  it('clearAccessibilitySettings removes applied flags', () => {
    applyAccessibilitySettings({
      ...DEFAULT_SETTINGS,
      darkMode: true,
      readingGuide: true,
    })
    clearAccessibilitySettings()
    expect(document.documentElement.classList.contains('a11y-dark-mode')).toBe(
      false,
    )
    expect(
      document.documentElement.classList.contains('a11y-reading-guide'),
    ).toBe(false)
  })
})
