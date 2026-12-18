import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { NavLink } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRightStartOnRectangleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useLogout } from '../../../features/auth'
import { USER_NAV_GROUPS, USER_PATHS } from '../../../features/user-portal'

function NavItems({ onNavigate, showLabels }) {
  return USER_NAV_GROUPS.map((group) => (
    <div key={group.id} className="mb-4">
      {showLabels ? (
        <p className="mb-2 px-3 text-xs font-semibold text-slate-400">
          {group.label}
        </p>
      ) : null}
      <div className="space-y-1">
        {group.items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            title={label}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                showLabels ? 'justify-start' : 'justify-center'
              } ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {showLabels ? <span>{label}</span> : null}
          </NavLink>
        ))}
      </div>
    </div>
  ))
}

function BrandBlock({ showText, onNavigate }) {
  return (
    <NavLink
      to={USER_PATHS.dashboard}
      onClick={onNavigate}
      className={`flex min-w-0 items-center gap-3 ${
        showText ? 'justify-start' : 'justify-center'
      }`}
    >
      <img
        src="/images/logo-left-sm.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 object-contain"
        decoding="async"
      />
      {showText ? (
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-slate-900">
            ই-পাসপোর্ট
          </h2>
          <p className="mt-0.5 truncate text-xs text-slate-500">
            ব্যবহারকারী পোর্টাল
          </p>
        </div>
      ) : (
        <span className="sr-only">ই-পাসপোর্ট ব্যবহারকারী পোর্টাল</span>
      )}
    </NavLink>
  )
}

function SidebarPanel({
  isMobile,
  onClose,
  onLogout,
  showLabels,
}) {
  return (
    <>
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-4 py-4 lg:px-5 lg:py-5">
        <div className="min-w-0 flex-1">
          <BrandBlock showText onNavigate={isMobile ? onClose : undefined} />
        </div>
        {isMobile ? (
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100"
            aria-label="মেনু বন্ধ করুন"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav
        aria-label="ব্যবহারকারী নেভিগেশন"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3"
      >
        <NavItems
          showLabels={showLabels}
          onNavigate={isMobile ? onClose : undefined}
        />
      </nav>

      <div className="shrink-0 border-t border-slate-100 p-3">
        <button
          type="button"
          aria-label="লগ আউট"
          title="লগ আউট"
          onClick={() => {
            onClose?.()
            onLogout()
          }}
          className="flex w-full cursor-pointer items-center justify-start gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600"
        >
          <ArrowRightStartOnRectangleIcon
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <span>লগ আউট</span>
        </button>
      </div>
    </>
  )
}

export default function UserSidebar({
  mobileOpen = false,
  onClose,
  variant = 'desktop',
}) {
  const onLogout = useLogout()
  const shouldReduceMotion = useReducedMotion()
  const isMobile = variant === 'mobile'

  useEffect(() => {
    if (!isMobile || !mobileOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMobile, mobileOpen, onClose])

  if (!isMobile) {
    return (
      <aside className="fixed inset-y-0 left-0 z-40 hidden h-svh w-[280px] shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white lg:flex">
        <SidebarPanel
          isMobile={false}
          onLogout={onLogout}
          showLabels
        />
      </aside>
    )
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {mobileOpen ? (
        <motion.div
          key="user-mobile-nav-overlay"
          className="fixed inset-0 z-[60] lg:hidden"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-pointer bg-black/40"
            aria-label="মেনু বন্ধ করুন"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="মোবাইল নেভিগেশন"
            className="absolute inset-y-0 left-0 flex h-dvh w-[min(85vw,22rem)] flex-col overflow-hidden bg-white shadow-2xl"
            initial={shouldReduceMotion ? false : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? undefined : { x: '-100%' }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
              ease: 'easeInOut',
            }}
          >
            <SidebarPanel
              isMobile
              onClose={onClose}
              onLogout={onLogout}
              showLabels
            />
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
