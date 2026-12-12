import { useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router'
import { LogoutButton } from '../../../../features/auth'

function navClass({ isActive }) {
  return isActive ? 'text-white' : 'text-amber-200/70 hover:text-white'
}

export default function AdminLayout() {
  const user = useSelector((state) => state.auth.user)

  return (
    <div className="min-h-svh bg-slate-950 text-slate-100">
      <header className="border-b border-amber-900/60">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <NavLink to="/admin" className="font-semibold tracking-tight">
              Boilerplate
            </NavLink>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-300">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <NavLink to="/admin" className={navClass}>
              Overview
            </NavLink>
            <span className="text-slate-400">{user.name}</span>
            <LogoutButton />
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
