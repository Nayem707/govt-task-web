import { NavLink } from "react-router";
import {
  ArrowLeftOnRectangleIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  HomeIcon,
  IdentificationIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const sidebarNav = [
  { to: "/user", label: "ড্যাশবোর্ড", icon: HomeIcon, end: true },
  { to: "/user/profile", label: "প্রোফাইল", icon: UserCircleIcon },
  {
    to: "/user/applications",
    label: "আবেদনসমূহ",
    icon: ClipboardDocumentListIcon,
  },
  {
    to: "/user/passport",
    label: "পাসপোর্ট তথ্য",
    icon: IdentificationIcon,
  },
  { to: "/user/payments", label: "পেমেন্ট", icon: BanknotesIcon },
  { to: "/user/security", label: "নিরাপত্তা", icon: ShieldCheckIcon },
  { to: "/user/settings", label: "সেটিংস", icon: Cog6ToothIcon },
];

export default function UserSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex h-svh w-16 shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white sm:w-20 lg:w-[280px]">
      <div className="hidden shrink-0 border-b border-slate-100 px-5 py-5 lg:block">
        <h2 className="text-base font-bold text-slate-900">ই-পাসপোর্ট</h2>
        <p className="mt-1 text-xs text-slate-500">ব্যবহারকারী পোর্টাল</p>
      </div>

      <nav
        aria-label="ব্যবহারকারী নেভিগেশন"
        className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2 sm:p-3"
      >
        <p className="mb-3 hidden px-3 text-xs font-semibold text-slate-400 lg:block">
          মেনু
        </p>

        {sidebarNav.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            title={label}
            className={({ isActive }) =>
              `flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium transition-colors lg:justify-start lg:px-3 ${
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 border-t border-slate-100 p-2 sm:p-3">
        <button
          type="button"
          aria-label="লগ আউট"
          title="লগ আউট"
          className="flex w-full items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 lg:justify-start lg:px-3"
        >
          <ArrowLeftOnRectangleIcon className="h-5 w-5 shrink-0" />
          <span className="hidden lg:inline">লগ আউট</span>
        </button>
      </div>
    </aside>
  );
}
