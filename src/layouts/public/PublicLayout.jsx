import { NavLink, Outlet } from 'react-router'

function navClass({ isActive }) {
  return isActive ? 'text-white' : 'text-slate-400 hover:text-white'
}

export default function PublicLayout() {
  return (
    <div className="min-h-svh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <NavLink to="/" className="font-semibold tracking-tight">
            Boilerplate
          </NavLink>
          <div className="flex items-center gap-6 text-sm">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
            <NavLink
              to="/login"
              className="rounded-lg bg-sky-600 px-3 py-1.5 text-white hover:bg-sky-500"
            >
              Log in
            </NavLink>
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
