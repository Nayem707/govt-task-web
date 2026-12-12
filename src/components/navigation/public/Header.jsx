import { useState } from "react";
import { Link, NavLink } from "react-router";
import { OFFICIAL, nav } from "../../../pages/public/landing/constants";
import { Svg } from "../../../pages/public/landing/icons";

function navClass({ isActive }) {
  return [
    "rounded-lg px-2.5 py-2 whitespace-nowrap transition",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

function mobileNavClass({ isActive }) {
  return [
    "rounded-lg px-3 py-2.5 transition",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="border-ink-100 sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <div className="bg-brand-800 text-white">
        <div className="mx-auto flex h-16 min-h-20 max-w-7xl items-center justify-between gap-3 px-2 sm:min-h-[50px]">
          <div className="flex items-center">
            <img
              src="/images/logo-left-sm.png"
              alt="Bangladesh national emblem"
              className="h-10 w-10 shrink-0 object-contain p-2 sm:h-16 sm:w-16"
            />
            <p className="text-[11px] leading-tight font-bold sm:text-sm">
              Government of the
              <br />
              People&apos;s Republic of Bangladesh
            </p>
          </div>
          <div className="flex items-center">
            <p className="text-right text-[11px] leading-tight font-bold sm:text-sm">
              Department of
              <br />
              Immigration &amp; Passports
            </p>
            <img
              src="/images/logo-right-sm.png"
              alt="Department of Immigration and Passports emblem"
              className="h-10 w-10 shrink-0 object-contain p-1 sm:h-14 sm:w-14"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={closeMenu}
        >
          <span className="bg-brand-800 grid h-9 w-9 place-items-center rounded-xl text-white">
            <Svg className="h-5 w-5">
              <rect x="5" y="2.5" width="14" height="19" rx="2" />
              <circle cx="12" cy="10" r="3" />
              <path d="M8.5 17h7" />
            </Svg>
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold">
              E-Passport Portal
            </span>
            <span className="text-ink-500 block text-[11px]">
              ই-পাসপোর্ট অনলাইন সেবা
            </span>
          </span>
        </Link>

        <nav
          className="text-ink-700 hidden items-center gap-0.5 text-[13px] font-medium xl:flex"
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
            className="border-ink-300 hover:bg-ink-100 hidden items-center gap-1 rounded-lg border px-3 py-1.5 text-sm font-semibold lg:inline-flex"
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
            className="bg-brand-800 hover:bg-brand-900 hidden rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition sm:inline-flex"
          >
            Apply now
          </a>
          <button
            id="menuBtn"
            type="button"
            className="border-ink-300 grid h-10 w-10 place-items-center rounded-lg border xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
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
        className={`${menuOpen ? "" : "hidden"} border-ink-100 border-t bg-white xl:hidden`}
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
            className="bg-brand-800 hover:bg-brand-900 mt-2 rounded-lg px-4 py-3 text-center font-semibold text-white"
            onClick={closeMenu}
          >
            Apply now
          </a>
        </div>
      </div>
    </header>
  );
}
