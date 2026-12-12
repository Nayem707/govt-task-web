import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { OFFICIAL, nav } from "../../../pages/public/landing/constants";
import { HomeIcon, Svg } from "../../../pages/public/landing/icons";

function navClass({ isActive }) {
  return [
    "relative rounded-lg px-3 py-2 whitespace-nowrap transition-colors duration-150",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "text-ink-700 hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

function mobileNavClass({ isActive }) {
  return [
    "flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "text-ink-700 hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

export default function PortalNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="border-ink-100 sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        {/* Brand */}
        {/* <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={closeMenu}
          aria-label="E-Passport Portal home"
        >
          <span className="bg-brand-800 group-hover:bg-brand-900 grid h-9 w-9 place-items-center rounded-xl text-white shadow-sm transition">
            <Svg className="h-5 w-5">
              <rect x="5" y="2.5" width="14" height="19" rx="2" />
              <circle cx="12" cy="10" r="3" />
              <path d="M8.5 17h7" />
            </Svg>
          </span>
          <span className="leading-tight">
            <span className="text-ink-900 block text-[15px] font-bold">
              E-Passport Portal
            </span>
            <span className="text-ink-500 block text-[11px]">
              ই-পাসপোর্ট অনলাইন সেবা
            </span>
          </span>
        </Link> */}

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-0.5 text-[13px] font-medium xl:flex"
          aria-label="Main"
        >
          {nav.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={navClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-1.5">
                  {to === "/" && <HomeIcon className="h-4 w-4" />}
                  {label}
                  {isActive && (
                    <span className="bg-brand-600 h-1 w-1 rounded-full" />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="border-ink-300 text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition lg:inline-flex"
            aria-label="Switch language"
          >
            <Svg className="h-4 w-4">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
            </Svg>
            <span className="hidden xl:inline">EN | বাংলা</span>
          </button>

          <Link
            to="/login"
            className="border-brand-200 text-brand-800 hover:border-brand-300 hover:bg-brand-50 focus-visible:ring-brand-300 hidden items-center gap-1.5 rounded-lg border bg-white px-3.5 py-2 text-sm font-semibold shadow-sm transition focus-visible:ring-2 focus-visible:outline-none active:translate-y-px sm:inline-flex"
          >
            <Svg className="h-4 w-4">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <path d="M10 17l5-5-5-5M15 12H3" />
            </Svg>
            Login
          </Link>

          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-800 hover:bg-brand-900 focus-visible:ring-brand-300 hidden items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition focus-visible:ring-2 focus-visible:outline-none active:translate-y-px sm:inline-flex"
          >
            Apply now
            <Svg className="h-4 w-4">
              <path d="M7 17 17 7M9 7h8v8" />
            </Svg>
          </a>

          <button
            id="menuBtn"
            type="button"
            className="border-ink-300 text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 grid h-10 w-10 place-items-center rounded-lg border transition xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Svg className="h-5 w-5">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </Svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        id="mobileNav"
        className={`${
          menuOpen ? "block" : "hidden"
        } border-ink-100 border-t bg-white xl:hidden`}
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-4 py-3 text-sm font-medium">
          {nav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={mobileNavClass}
              onClick={closeMenu}
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2">
                    {to === "/" && <HomeIcon className="h-4 w-4" />}
                    {label}
                  </span>
                  {isActive && (
                    <span className="bg-brand-600 h-1.5 w-1.5 rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <div className="border-ink-100 mt-2 grid gap-2 border-t pt-3">
            <Link
              to="/login"
              onClick={closeMenu}
              className="border-brand-200 text-brand-800 hover:bg-brand-50 inline-flex items-center justify-center gap-1.5 rounded-lg border bg-white px-4 py-2.5 font-semibold transition"
            >
              <Svg className="h-4 w-4">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <path d="M10 17l5-5-5-5M15 12H3" />
              </Svg>
              Login
            </Link>

            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-800 hover:bg-brand-900 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-center font-semibold text-white transition"
              onClick={closeMenu}
            >
              Apply now
              <Svg className="h-4 w-4">
                <path d="M7 17 17 7M9 7h8v8" />
              </Svg>
            </a>

            <button
              type="button"
              className="border-ink-300 text-ink-700 hover:bg-ink-100 inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2.5 font-semibold transition"
              aria-label="Switch language"
            >
              <Svg className="h-4 w-4">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
              </Svg>
              EN | বাংলা
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
