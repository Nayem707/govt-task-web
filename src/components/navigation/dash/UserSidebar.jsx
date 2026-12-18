import { NavLink } from 'react-router'
import { ArrowRightStartOnRectangleIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useLogout } from '../../../features/auth'
import { USER_NAV_GROUPS } from '../../../features/user-portal'

function NavItems({ onNavigate }) {
  return USER_NAV_GROUPS.map((group) => (
    <div key={group.id} className="mb-4">
      <p className="mb-2 hidden px-3 text-xs font-semibold text-slate-400 lg:block">
        {group.label}
      </p>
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
              `flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium transition-colors lg:justify-start lg:px-3 ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  ))
}

export default function UserSidebar({
  mobileOpen = false,
  onClose,
  variant = 'desktop',
}) {
  const onLogout = useLogout()
  const isMobile = variant === 'mobile'

  const shell = (
    <aside
      className={
        isMobile
          ? 'flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-xl'
          : 'fixed inset-y-0 left-0 z-40 hidden h-svh w-16 shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white sm:flex sm:w-20 lg:w-[280px]'
      }
      aria-label={isMobile ? 'মোবাইল নেভিগেশন' : undefined}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-3 py-4 sm:px-4 lg:px-5 lg:py-5">
        <div
          className={`flex min-w-0 items-center gap-3 ${
            isMobile ? 'flex-1' : 'w-full justify-center lg:justify-start'
          }`}
        >
          <img
            src="/images/logo-left-sm.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            decoding="async"
          />
          <div className={isMobile ? 'min-w-0' : 'hidden min-w-0 lg:block'}>
            <h2 className="truncate text-base font-bold text-slate-900">
              ই-পাসপোর্ট
            </h2>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              ব্যবহারকারী পোর্টাল
            </p>
          </div>
        </div>
        {isMobile ? (
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="মেনু বন্ধ করুন"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav
        aria-label="ব্যবহারকারী নেভিগেশন"
        className="min-h-0 flex-1 overflow-y-auto p-2 sm:p-3"
      >
        <NavItems onNavigate={isMobile ? onClose : undefined} />
      </nav>

      <div className="shrink-0 border-t border-slate-100 p-2 sm:p-3">
        <button
          type="button"
          aria-label="লগ আউট"
          title="লগ আউট"
          onClick={() => {
            onClose?.()
            onLogout()
          }}
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 lg:justify-start lg:px-3"
        >
          <ArrowRightStartOnRectangleIcon
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <span className={isMobile ? 'inline' : 'hidden lg:inline'}>লগ আউট</span>
        </button>
      </div>
    </aside>
  )

  if (!isMobile) return shell

  if (!mobileOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/40"
        aria-label="মেনু বন্ধ করুন"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0">{shell}</div>
    </div>
  )
}
