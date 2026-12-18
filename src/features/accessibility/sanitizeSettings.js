import { COLOR_SWATCHES, DEFAULT_SETTINGS, FONT_SIZE_STEPS } from './constants'

const ALLOWED_KEYS = new Set(Object.keys(DEFAULT_SETTINGS))

const HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/
const ALLOWED_COLORS = new Set(['', 'inherit', ...COLOR_SWATCHES])

/** Allow only safe CSS color tokens for a11y custom properties. */
export function sanitizeCssColor(value) {
  if (value == null || value === '') return ''
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (ALLOWED_COLORS.has(trimmed)) return trimmed
  if (HEX_COLOR.test(trimmed)) return trimmed
  return ''
}

function sanitizeFontSizeLevel(value) {
  const level = Number(value)
  const allowed = FONT_SIZE_STEPS.map((step) => step.level)
  return allowed.includes(level) ? level : DEFAULT_SETTINGS.fontSizeLevel
}

/**
 * Whitelist + normalize persisted accessibility settings.
 * Drops unknown keys (prototype pollution / unexpected fields).
 */
export function sanitizeSettings(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ...DEFAULT_SETTINGS }
  }

  const next = { ...DEFAULT_SETTINGS }

  for (const key of ALLOWED_KEYS) {
    if (!(key in input)) continue
    next[key] = input[key]
  }

  next.fontSizeLevel = sanitizeFontSizeLevel(next.fontSizeLevel)
  next.textColor = sanitizeCssColor(next.textColor)
  next.headingColor = sanitizeCssColor(next.headingColor)
  next.backgroundColor = sanitizeCssColor(next.backgroundColor)

  if (typeof next.language !== 'string') next.language = DEFAULT_SETTINGS.language
  if (typeof next.widgetPosition !== 'string') {
    next.widgetPosition = DEFAULT_SETTINGS.widgetPosition
  }
  if (next.profile != null && typeof next.profile !== 'string') {
    next.profile = null
  }

  // Coerce known booleans so corrupt storage cannot inject odd types into class toggles.
  for (const key of ALLOWED_KEYS) {
    if (typeof DEFAULT_SETTINGS[key] === 'boolean') {
      next[key] = Boolean(next[key])
    }
  }

  return next
}
