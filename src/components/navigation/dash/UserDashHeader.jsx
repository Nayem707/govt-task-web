import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline'
import { DEMO_NOTIFICATIONS, USER_PATHS } from '../../../features/user-portal'

export default function UserDashHeader({ onMenuOpen }) {
  const user = useSelector((state) => state.auth.user)
  const unread = DEMO_NOTIFICATIONS.filter((item) => !item.read).length

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="মেনু খুলুন"
            onClick={onMenuOpen}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          <Link
            to={USER_PATHS.dashboard}
            className="flex min-w-0 items-center gap-2 overflow-hidden lg:hidden"
          >
            <img
              src="/images/logo-left-sm.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
              decoding="async"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                ই-পাসপোর্ট
              </p>
              <p className="truncate text-xs text-slate-500">ব্যবহারকারী পোর্টাল</p>
            </div>
          </Link>
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm font-semibold text-slate-900">
              ব্যবহারকারী পোর্টাল
            </p>
            <p className="truncate text-xs text-slate-500">
              ডেমো সেশন · {user?.name || user?.email || 'User'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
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
            title={user?.name || user?.email || 'প্রোফাইল'}
            className="inline-flex max-w-[9rem] items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:max-w-none sm:px-3"
          >
            <span className="bg-brand-100 text-brand-800 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold">
              {(user?.name || user?.email || 'U').slice(0, 1).toUpperCase()}
            </span>
            <span className="hidden truncate sm:inline">প্রোফাইল</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
