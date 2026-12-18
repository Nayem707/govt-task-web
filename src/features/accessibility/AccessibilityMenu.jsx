import {
  AcademicCapIcon,
  ArrowPathIcon,
  ArrowsPointingOutIcon,
  Bars3BottomLeftIcon,
  BoltSlashIcon,
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CursorArrowRaysIcon,
  DocumentTextIcon,
  EyeIcon,
  EyeSlashIcon,
  FlagIcon,
  HandRaisedIcon,
  HashtagIcon,
  LanguageIcon,
  LinkIcon,
  MagnifyingGlassPlusIcon,
  MoonIcon,
  PaintBrushIcon,
  PhotoIcon,
  SwatchIcon,
  UserGroupIcon,
  ViewColumnsIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { OFFICIAL_CONTACT_URL } from '../../config/appConfig.js'
import './accessibility.css'
import {
  COLOR_PICKERS,
  COLOR_SWATCHES,
  COLOR_TOGGLES,
  CONTENT_TOGGLES,
  FONT_SIZE_STEPS,
  PROFILES,
  TOOL_TOGGLES,
} from './constants'
import { useAccessibilitySettings } from './useAccessibilitySettings'

function AccessibilityIcon({ className = 'size-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      data-a11y-keep
    >
      <circle cx="12" cy="4.5" r="2.25" />
      <path d="M4.75 9.25a1.1 1.1 0 0 1 1.1-1.1h12.3a1.1 1.1 0 1 1 0 2.2h-4.05v3.35l3.55 7.05a1.1 1.1 0 1 1-1.98.99L12.75 15.1h-1.5l-2.92 6.64a1.1 1.1 0 1 1-1.98-.99l3.55-7.05V10.35H5.85a1.1 1.1 0 0 1-1.1-1.1Z" />
    </svg>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-ink-900">
        <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
          <Icon className="size-4" aria-hidden="true" data-a11y-keep />
        </span>
        <h3 className="text-sm font-bold tracking-tight">{title}</h3>
      </div>
      {children}
    </section>
  )
}

function ToggleCard({ label, pressed, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="group flex min-w-0 cursor-pointer flex-col items-center gap-1.5 text-center sm:gap-2"
    >
      <span
        className={`inline-flex size-11 items-center justify-center rounded-full border-2 transition sm:size-14 ${
          pressed
            ? 'border-brand-600 bg-brand-800 text-white shadow-md'
            : 'border-brand-200 bg-white text-brand-700 group-hover:border-brand-400 group-hover:bg-brand-50'
        }`}
      >
        {Icon ? (
          <Icon
            className="size-4 sm:size-5"
            aria-hidden="true"
            data-a11y-keep
          />
        ) : null}
      </span>
      <span
        className={`line-clamp-2 max-w-full text-[9px] leading-snug font-semibold break-words sm:text-[11px] ${
          pressed ? 'text-brand-800' : 'text-ink-700'
        }`}
      >
        {label}
      </span>
    </button>
  )
}

function ProfileCard({ profile, active, onSelect, icon: Icon }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onSelect(profile.id)}
      className="group flex min-w-0 cursor-pointer flex-col items-center gap-1.5 text-center sm:gap-2"
    >
      <span
        className={`inline-flex size-11 items-center justify-center rounded-full border-2 transition sm:size-14 ${
          active
            ? 'border-brand-600 bg-brand-800 text-white shadow-md'
            : 'border-brand-200 bg-white text-brand-700 group-hover:border-brand-400 group-hover:bg-brand-50'
        }`}
      >
        {Icon ? (
          <Icon
            className="size-4 sm:size-5"
            aria-hidden="true"
            data-a11y-keep
          />
        ) : null}
      </span>
      <span className="w-full min-w-0">
        <p
          className={`line-clamp-2 text-[9px] leading-snug font-bold sm:text-[11px] ${
            active ? 'text-brand-800' : 'text-ink-900'
          }`}
        >
          {profile.label}
        </p>
        <p className="mt-0.5 hidden text-[10px] leading-relaxed text-ink-500 sm:line-clamp-2 sm:block">
          {profile.description}
        </p>
      </span>
    </button>
  )
}

const PROFILE_ICONS = {
  motor: HandRaisedIcon,
  blind: EyeSlashIcon,
  colorblind: SwatchIcon,
  dyslexia: BookOpenIcon,
  lowVision: MagnifyingGlassPlusIcon,
  cognitive: AcademicCapIcon,
  seizure: BoltSlashIcon,
  adhd: EyeIcon,
}

const CONTENT_ICONS = {
  highlightHeadings: HashtagIcon,
  highlightLinks: LinkIcon,
  dyslexiaFont: LanguageIcon,
  letterSpacing: ArrowsPointingOutIcon,
  lineHeight: Bars3BottomLeftIcon,
  fontWeight: DocumentTextIcon,
}

const COLOR_ICONS = {
  contrast: EyeIcon,
  saturation: SwatchIcon,
  monochrome: PaintBrushIcon,
}

const TOOL_ICONS = {
  textSimplifier: MagnifyingGlassPlusIcon,
  pageStructure: ViewColumnsIcon,
  keyboardNav: CursorArrowRaysIcon,
  darkMode: MoonIcon,
  hideImages: PhotoIcon,
  readingGuide: BookOpenIcon,
  stopAnimations: ArrowPathIcon,
  largeCursor: CursorArrowRaysIcon,
}

export default function AccessibilityMenu() {
  const titleId = useId()
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const previouslyFocused = useRef(null)
  const guideRaf = useRef(0)
  const [open, setOpen] = useState(false)
  const [guideY, setGuideY] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const {
    settings,
    fontPercent,
    updateSetting,
    toggleSetting,
    setProfile,
    resetSettings,
  } = useAccessibilitySettings()

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return undefined

    previouslyFocused.current = document.activeElement
    const node = dialogRef.current
    const focusables = node?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    const first = focusables?.[0]
    first?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== 'Tab' || !focusables?.length) return

      const list = Array.from(focusables)
      const firstEl = list[0]
      const lastEl = list[list.length - 1]

      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault()
        lastEl.focus()
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault()
        firstEl.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (
        previouslyFocused.current &&
        typeof previouslyFocused.current.focus === 'function'
      ) {
        previouslyFocused.current.focus()
      } else {
        triggerRef.current?.focus()
      }
    }
  }, [open, close])

  useEffect(() => {
    if (!settings.readingGuide) return undefined

    const onMove = (event) => {
      const y = event.clientY
      if (guideRaf.current) return
      guideRaf.current = window.requestAnimationFrame(() => {
        guideRaf.current = 0
        setGuideY(y)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (guideRaf.current) window.cancelAnimationFrame(guideRaf.current)
    }
  }, [settings.readingGuide])

  const triggerSize = settings.largeWidget
    ? 'size-14 sm:size-16'
    : 'size-11 sm:size-12'

  return (
    <>
      {settings.readingGuide ? (
        <div
          className="a11y-reading-guide"
          style={{ top: guideY }}
          aria-hidden="true"
        />
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="accessibility-menu-dialog"
        onClick={() => setOpen(true)}
        className={`fixed right-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[70] inline-flex ${triggerSize} shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/20 bg-brand-600 text-white shadow-[0_8px_24px_rgba(6,95,70,0.3)] transition hover:bg-brand-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:right-5 sm:bottom-5 ${
          open ? 'pointer-events-none opacity-0' : ''
        }`}
        title="অ্যাক্সেসিবিলিটি মেনু"
        tabIndex={open ? -1 : 0}
      >
        <AccessibilityIcon
          className={
            settings.largeWidget ? 'size-7 sm:size-8' : 'size-5 sm:size-6'
          }
        />
        <span className="sr-only">অ্যাক্সেসিবিলিটি মেনু খুলুন</span>
      </button>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[80] flex justify-end">
            <motion.button
              type="button"
              aria-label="মেনু বন্ধ করুন"
              className="absolute inset-0 bg-ink-950/40"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              onClick={close}
            />

            <motion.div
              ref={dialogRef}
              id="accessibility-menu-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              initial={shouldReduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 380, damping: 36 }
              }
              className="relative flex h-dvh w-full max-w-[100vw] flex-col overflow-hidden border-l border-brand-100 bg-white shadow-2xl sm:max-w-md md:max-w-lg"
            >
              <header className="shrink-0 bg-brand-800 px-3 py-3 text-white sm:px-5 sm:py-4">
                <div className="flex items-center justify-between gap-3">
                  <h2
                    id={titleId}
                    className="text-sm font-bold tracking-tight sm:text-lg"
                  >
                    অ্যাক্সেসিবিলিটি মেনু
                  </h2>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label="বন্ধ করুন"
                  >
                    <XMarkIcon className="size-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 space-y-2 sm:mt-4">
                  <a
                    href={OFFICIAL_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-brand-800 transition hover:bg-brand-50 sm:text-sm"
                  >
                    <FlagIcon className="size-4" aria-hidden="true" />
                    একটি সমস্যা রিপোর্ট করুন
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={settings.language === 'bn'}
                      onClick={() => updateSetting('language', 'bn')}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-2 py-2 text-[11px] font-semibold text-white sm:px-3 sm:text-xs"
                    >
                      <LanguageIcon className="size-3.5" aria-hidden="true" />
                      বাংলা
                    </button>
                    <button
                      type="button"
                      aria-pressed={settings.largeWidget}
                      onClick={() => toggleSetting('largeWidget')}
                      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                        settings.largeWidget
                          ? 'border-white bg-white text-brand-800'
                          : 'border-white/25 bg-white/10 text-white hover:bg-white/15'
                      }`}
                    >
                      <ArrowsPointingOutIcon
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">বড় আকারের উইজেট</span>
                    </button>
                  </div>
                </div>
              </header>

              <div className="a11y-menu-scroll min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-3 py-4 sm:space-y-7 sm:px-5 sm:py-5">
                <Section icon={UserGroupIcon} title="অ্যাক্সেসিবিলিটি প্রোফাইল">
                  <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                    {PROFILES.map((profile) => (
                      <ProfileCard
                        key={profile.id}
                        profile={profile}
                        active={settings.profile === profile.id}
                        onSelect={setProfile}
                        icon={PROFILE_ICONS[profile.id]}
                      />
                    ))}
                  </div>
                </Section>

                <Section icon={BookOpenIcon} title="কন্টেন্ট সমন্বয়">
                  <div className="rounded-2xl border border-ink-300 bg-white p-3 sm:p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-brand-800 sm:text-sm">
                        ফন্ট সাইজ
                      </p>
                      <span className="text-xs font-semibold text-brand-800 sm:text-sm">
                        {fontPercent}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="ফন্ট সাইজ কমান"
                        disabled={settings.fontSizeLevel <= 1}
                        onClick={() =>
                          updateSetting(
                            'fontSizeLevel',
                            Math.max(1, settings.fontSizeLevel - 1),
                          )
                        }
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-brand-800 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeftIcon
                          className="size-5"
                          aria-hidden="true"
                          data-a11y-keep
                        />
                      </button>

                      <input
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        value={settings.fontSizeLevel}
                        aria-label="ফন্ট সাইজ"
                        onChange={(event) =>
                          updateSetting(
                            'fontSizeLevel',
                            Number(event.target.value),
                          )
                        }
                        className="a11y-font-slider h-2 flex-1 cursor-pointer appearance-none rounded-full bg-ink-300 accent-brand-800"
                      />

                      <button
                        type="button"
                        aria-label="ফন্ট সাইজ বাড়ান"
                        disabled={settings.fontSizeLevel >= 5}
                        onClick={() =>
                          updateSetting(
                            'fontSizeLevel',
                            Math.min(5, settings.fontSizeLevel + 1),
                          )
                        }
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-brand-800 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronRightIcon
                          className="size-5"
                          aria-hidden="true"
                          data-a11y-keep
                        />
                      </button>
                    </div>

                    <div
                      role="group"
                      aria-label="ফন্ট সাইজ লেভেল"
                      className="mt-4 flex items-center justify-between px-1"
                    >
                      {FONT_SIZE_STEPS.map((step) => (
                        <button
                          key={step.level}
                          type="button"
                          aria-pressed={settings.fontSizeLevel === step.level}
                          onClick={() =>
                            updateSetting('fontSizeLevel', step.level)
                          }
                          className={`inline-flex min-w-8 cursor-pointer items-center justify-center rounded-md px-2.5 py-1 text-sm font-bold transition ${
                            settings.fontSizeLevel === step.level
                              ? 'bg-brand-800 text-white'
                              : 'bg-transparent text-brand-800 hover:bg-brand-50'
                          }`}
                        >
                          {step.level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                    {CONTENT_TOGGLES.map((item) => (
                      <ToggleCard
                        key={item.key}
                        label={item.label}
                        pressed={Boolean(settings[item.key])}
                        onClick={() => toggleSetting(item.key)}
                        icon={CONTENT_ICONS[item.key]}
                      />
                    ))}
                  </div>
                </Section>

                <Section icon={SwatchIcon} title="রং সমন্বয়">
                  <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                    {COLOR_TOGGLES.map((item) => (
                      <ToggleCard
                        key={item.key}
                        label={item.label}
                        pressed={Boolean(settings[item.key])}
                        onClick={() => toggleSetting(item.key)}
                        icon={COLOR_ICONS[item.key]}
                      />
                    ))}
                  </div>

                  <div className="mt-3 grid gap-2">
                    {COLOR_PICKERS.map((item) => {
                      const selected = (
                        settings[item.key] || ''
                      ).toLowerCase()
                      return (
                        <div
                          key={item.key}
                          role="group"
                          aria-label={item.label}
                          className="flex flex-col gap-2 rounded-2xl border border-ink-300 bg-white px-3 py-2.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between min-[400px]:gap-3"
                        >
                          <span className="shrink-0 text-xs font-semibold text-brand-800">
                            {item.label}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5 min-[400px]:justify-end">
                            {COLOR_SWATCHES.map((color) => {
                              const isActive = selected === color
                              return (
                                <button
                                  key={color}
                                  type="button"
                                  aria-label={`${item.label}: ${color}`}
                                  aria-pressed={isActive}
                                  onClick={() =>
                                    updateSetting(
                                      item.key,
                                      isActive ? '' : color,
                                    )
                                  }
                                  className={`size-5 cursor-pointer rounded-full border border-ink-500 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:size-6 ${
                                    isActive
                                      ? 'ring-2 ring-brand-600 ring-offset-1'
                                      : ''
                                  }`}
                                  style={{ backgroundColor: color }}
                                />
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </Section>

                <Section icon={WrenchScrewdriverIcon} title="টুলস">
                  <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                    {TOOL_TOGGLES.map((item) => (
                      <ToggleCard
                        key={item.key}
                        label={item.label}
                        pressed={Boolean(settings[item.key])}
                        onClick={() => toggleSetting(item.key)}
                        icon={TOOL_ICONS[item.key]}
                      />
                    ))}
                  </div>
                </Section>

              </div>

              <footer className="flex shrink-0 flex-col gap-2 bg-brand-800 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5">
                <p className="text-[10px] text-white/75 sm:text-[11px]">
                  সেটিংস স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়
                </p>
                <button
                  type="button"
                  onClick={resetSettings}
                  className="cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-bold text-brand-800 transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  সব রিসেট করুন
                </button>
              </footer>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
