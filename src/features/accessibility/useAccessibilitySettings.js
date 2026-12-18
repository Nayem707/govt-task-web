import { useCallback, useEffect, useMemo, useState } from 'react'
import { applyAccessibilitySettings } from './applySettings'
import {
  DEFAULT_SETTINGS,
  FONT_SIZE_STEPS,
  PROFILES,
  STORAGE_KEY,
} from './constants'

function readStoredSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function useAccessibilitySettings() {
  const [settings, setSettings] = useState(readStoredSettings)

  useEffect(() => {
    applyAccessibilitySettings(settings)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings])

  const fontPercent = useMemo(() => {
    const step =
      FONT_SIZE_STEPS.find((item) => item.level === settings.fontSizeLevel) ||
      FONT_SIZE_STEPS[0]
    return step.label
  }, [settings.fontSizeLevel])

  const updateSetting = useCallback((key, value) => {
    setSettings((current) => ({
      ...current,
      profile: null,
      [key]: value,
    }))
  }, [])

  const toggleSetting = useCallback((key) => {
    setSettings((current) => ({
      ...current,
      profile: null,
      [key]: !current[key],
    }))
  }, [])

  const setProfile = useCallback((profileId) => {
    const profile = PROFILES.find((item) => item.id === profileId)
    if (!profile) return

    setSettings((current) => {
      if (current.profile === profileId) {
        return { ...DEFAULT_SETTINGS, widgetPosition: current.widgetPosition }
      }
      return {
        ...DEFAULT_SETTINGS,
        ...profile.patch,
        profile: profileId,
        widgetPosition: current.widgetPosition,
        language: current.language,
        largeWidget: current.largeWidget,
      }
    })
  }, [])

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS)
  }, [])

  return {
    settings,
    fontPercent,
    updateSetting,
    toggleSetting,
    setProfile,
    resetSettings,
  }
}
