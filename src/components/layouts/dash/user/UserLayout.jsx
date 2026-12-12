import { useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router'
import { LogoutButton } from '../../../../features/auth'

function navClass({ isActive }) {
  return isActive ? 'text-white' : 'text-slate-400 hover:text-white'
}

export default function UserLayout() {
  const user = useSelector((state) => state.auth.user)

  return (
    <div className="min-h-svh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <NavLink to="/app" className="font-semibold tracking-tight">
            Boilerplate
          </NavLink>
          <div className="flex items-center gap-6 text-sm">
            <NavLink to="/app" className={navClass}>
              Dashboard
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
