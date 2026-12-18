import { DEFAULT_SETTINGS, STORAGE_KEY } from './constants'
import { sanitizeSettings } from './sanitizeSettings'

/** Read accessibility prefs; corrupted/invalid storage falls back safely. */
export function readStoredSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_SETTINGS }

    const parsed = JSON.parse(raw)
    return sanitizeSettings(parsed)
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

/** Persist settings without throwing if storage is unavailable. */
export function persistSettings(settings) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sanitizeSettings(settings)),
    )
    return true
  } catch {
    return false
  }
}
