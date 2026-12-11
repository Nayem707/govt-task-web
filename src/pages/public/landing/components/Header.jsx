import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { OFFICIAL, nav } from '../constants'
import { Svg } from '../icons'

function navClass({ isActive }) {
  return [
    'rounded-lg px-2.5 py-2 whitespace-nowrap transition',
    isActive
      ? 'bg-brand-50 font-semibold text-brand-800'
      : 'hover:bg-brand-50 hover:text-brand-800',
  ].join(' ')
}

function mobileNavClass({ isActive }) {
  return [
    'rounded-lg px-3 py-2.5 transition',
    isActive
      ? 'bg-brand-50 font-semibold text-brand-800'
      : 'hover:bg-brand-50 hover:text-brand-800',
  ].join(' ')
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" onClick={closeMenu}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-800 text-white">
            <Svg className="h-5 w-5">
              <rect x="5" y="2.5" width="14" height="19" rx="2" />
              <circle cx="12" cy="10" r="3" />
              <path d="M8.5 17h7" />
            </Svg>
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold">E-Passport Portal</span>
            <span className="block text-[11px] text-ink-500">ই-পাসপোর্ট অনলাইন সেবা</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 text-[13px] font-medium text-ink-700 xl:flex"
          aria-label="Main"
        >
          {nav.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden items-center gap-1 rounded-lg border border-ink-300 px-3 py-1.5 text-sm font-semibold hover:bg-ink-100 lg:inline-flex"
            aria-label="Language"
          >
            <Svg className="h-4 w-4">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
            </Svg>
            EN | বাংলা
          </button>
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-brand-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-900 sm:inline-flex"
          >
            Apply now
          </a>
          <button
            id="menuBtn"
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-ink-300 xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Svg className="h-5 w-5">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </Svg>
          </button>
        </div>
      </div>
      <div
        id="mobileNav"
        className={`${menuOpen ? '' : 'hidden'} border-t border-ink-100 bg-white xl:hidden`}
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-4 py-3 text-sm font-medium">
          {nav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={mobileNavClass}
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-lg bg-brand-800 px-4 py-3 text-center font-semibold text-white hover:bg-brand-900"
            onClick={closeMenu}
          >
            Apply now
          </a>
        </div>
      </div>
    </header>
  )
}
