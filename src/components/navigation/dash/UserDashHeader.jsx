import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline'
import { DEMO_NOTIFICATIONS, USER_PATHS } from '../../../features/user-portal'

export default function UserDashHeader({ onMenuOpen }) {
  const user = useSelector((state) => state.auth.user)
  const unread = DEMO_NOTIFICATIONS.filter((item) => !item.read).length

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 sm:hidden"
            aria-label="মেনু খুলুন"
            onClick={onMenuOpen}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              ব্যবহারকারী পোর্টাল
            </p>
            <p className="truncate text-xs text-slate-500">
              ডেমো সেশন · {user?.name || user?.email || 'User'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={USER_PATHS.notifications}
            className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label={`নোটিফিকেশন${unread ? `, ${unread}টি অপঠিত` : ''}`}
          >
            <BellIcon className="h-5 w-5" />
            {unread > 0 ? (
              <span className="bg-brand-700 absolute top-1.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-bold text-white">
                {unread}
              </span>
            ) : null}
          </Link>
          <Link
            to={USER_PATHS.profile}
            className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex"
          >
            <span className="bg-brand-100 text-brand-800 grid h-7 w-7 place-items-center rounded-full text-xs font-bold">
              {(user?.name || 'U').slice(0, 1).toUpperCase()}
            </span>
            প্রোফাইল
          </Link>
        </div>
      </div>
    </header>
  )
}
