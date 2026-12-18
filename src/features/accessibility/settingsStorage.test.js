import { beforeEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_SETTINGS, STORAGE_KEY } from './constants'
import { persistSettings, readStoredSettings } from './settingsStorage'

describe('settingsStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns defaults when storage is empty', () => {
    expect(readStoredSettings()).toEqual(DEFAULT_SETTINGS)
  })

  it('merges valid stored settings over defaults', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ darkMode: true, fontSizeLevel: 3 }),
    )
    expect(readStoredSettings().darkMode).toBe(true)
    expect(readStoredSettings().fontSizeLevel).toBe(3)
    expect(readStoredSettings().language).toBe(DEFAULT_SETTINGS.language)
  })

  it('falls back when JSON is corrupt', () => {
    localStorage.setItem(STORAGE_KEY, '{not-json')
    expect(readStoredSettings()).toEqual(DEFAULT_SETTINGS)
  })

  it('falls back when stored value is not a plain object', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['oops']))
    expect(readStoredSettings()).toEqual(DEFAULT_SETTINGS)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(null))
    expect(readStoredSettings()).toEqual(DEFAULT_SETTINGS)
  })

  it('persists settings and tolerates quota failures', () => {
    expect(persistSettings({ ...DEFAULT_SETTINGS, contrast: true })).toBe(true)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).contrast).toBe(true)

    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(persistSettings(DEFAULT_SETTINGS)).toBe(false)
    spy.mockRestore()
  })
})
