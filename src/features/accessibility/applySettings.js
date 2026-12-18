import { FONT_SIZE_STEPS } from './constants'
import { sanitizeCssColor } from './sanitizeSettings'

const ROOT = () => document.documentElement

export function applyAccessibilitySettings(settings) {
  const root = ROOT()
  if (!root) return

  const fontStep =
    FONT_SIZE_STEPS.find((step) => step.level === settings.fontSizeLevel) ||
    FONT_SIZE_STEPS[0]

  const textColor = sanitizeCssColor(settings.textColor) || 'inherit'
  const headingColor = sanitizeCssColor(settings.headingColor) || 'inherit'
  const backgroundColor =
    sanitizeCssColor(settings.backgroundColor) || 'inherit'

  root.style.setProperty('--a11y-font-scale', String(fontStep.scale))
  root.style.setProperty(
    '--a11y-letter-spacing',
    settings.letterSpacing ? '0.08em' : 'normal',
  )
  root.style.setProperty(
    '--a11y-line-height',
    settings.lineHeight ? '1.9' : 'inherit',
  )
  root.style.setProperty(
    '--a11y-font-weight',
    settings.fontWeight ? '700' : 'inherit',
  )
  root.style.setProperty('--a11y-text-color', textColor)
  root.style.setProperty('--a11y-heading-color', headingColor)
  root.style.setProperty('--a11y-bg-color', backgroundColor)
  root.style.setProperty(
    '--a11y-filter',
    [
      settings.contrast ? 'contrast(1.35)' : null,
      settings.saturation ? 'saturate(0.55)' : null,
      settings.monochrome ? 'grayscale(1)' : null,
    ]
      .filter(Boolean)
      .join(' ') || 'none',
  )

  const flags = {
    'a11y-font-scaled': settings.fontSizeLevel > 1,
    'a11y-highlight-headings': settings.highlightHeadings,
    'a11y-highlight-links': settings.highlightLinks,
    'a11y-dyslexia-font': settings.dyslexiaFont,
    'a11y-letter-spacing': settings.letterSpacing,
    'a11y-line-height': settings.lineHeight,
    'a11y-font-weight': settings.fontWeight,
    'a11y-contrast': settings.contrast,
    'a11y-saturation': settings.saturation,
    'a11y-monochrome': settings.monochrome,
    'a11y-text-color': Boolean(sanitizeCssColor(settings.textColor)),
    'a11y-heading-color': Boolean(sanitizeCssColor(settings.headingColor)),
    'a11y-bg-color': Boolean(sanitizeCssColor(settings.backgroundColor)),
    'a11y-text-simplifier': settings.textSimplifier,
    'a11y-page-structure': settings.pageStructure,
    'a11y-keyboard-nav': settings.keyboardNav,
    'a11y-dark-mode': settings.darkMode,
    'a11y-hide-images': settings.hideImages,
    'a11y-reading-guide': settings.readingGuide,
    'a11y-stop-animations': settings.stopAnimations,
    'a11y-large-cursor': settings.largeCursor,
    'a11y-large-widget': settings.largeWidget,
  }

  Object.entries(flags).forEach(([className, enabled]) => {
    root.classList.toggle(className, Boolean(enabled))
  })

  root.dataset.a11yProfile = settings.profile || ''
  root.dataset.a11yWidgetPosition = settings.widgetPosition || 'bottom-right'
}

export function clearAccessibilitySettings() {
  applyAccessibilitySettings({
    profile: null,
    language: 'bn',
    largeWidget: false,
    fontSizeLevel: 1,
    highlightHeadings: false,
    highlightLinks: false,
    dyslexiaFont: false,
    letterSpacing: false,
    lineHeight: false,
    fontWeight: false,
    contrast: false,
    saturation: false,
    monochrome: false,
    textColor: '',
    headingColor: '',
    backgroundColor: '',
    textSimplifier: false,
    pageStructure: false,
    keyboardNav: false,
    darkMode: false,
    hideImages: false,
    readingGuide: false,
    stopAnimations: false,
    largeCursor: false,
    widgetPosition: 'bottom-right',
  })
}
