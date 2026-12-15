import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import Button from "../../ui/Button.jsx";
import { OFFICIAL, nav } from "../../../pages/public/landing/constants";
import {
  BankIcon,
  BookIcon,
  BoltFastIcon,
  BuildingIcon,
  HomeIcon,
  SearchIcon,
  StepsIcon,
  Svg,
  UsersIcon,
} from "../../../pages/public/landing/icons";

const navIcons = {
  "/": HomeIcon,
  "/services": BuildingIcon,
  "/steps": StepsIcon,
  "/urgent": BoltFastIcon,
  "/instructions": BookIcon,
  "/fees": BankIcon,
  "/status": SearchIcon,
  "/contact": UsersIcon,
};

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
        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-0.5 text-[13px] font-medium xl:flex"
          aria-label="প্রধান নেভিগেশন"
        >
          {nav.map(({ to, label }) => {
            const Icon = navIcons[to];

            return (
              <NavLink key={to} to={to} end={to === "/"} className={navClass}>
                {({ isActive }) => (
                  <span className="flex items-center gap-1.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                    {isActive && (
                      <span className="bg-brand-600 h-1 w-1 rounded-full" />
                    )}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          <Button
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className="hidden sm:inline-flex"
          >
            আবেদন করুন
            <Svg className="h-4 w-4">
              <path d="M7 17 17 7M9 7h8v8" />
            </Svg>
          </Button>

          <button
            id="menuBtn"
            type="button"
            className="border-ink-300 text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 grid h-10 w-10 place-items-center rounded-lg border transition xl:hidden"
            aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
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
          {nav.map(({ to, label }) => {
            const Icon = navIcons[to];

            return (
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
                      <Icon className="h-4 w-4 shrink-0" />
                      {label}
                    </span>
                    {isActive && (
                      <span className="bg-brand-600 h-1.5 w-1.5 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}

          <div className="border-ink-100 mt-2 grid gap-2 border-t pt-3">
            <Button
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              className="w-full justify-center"
              onClick={closeMenu}
            >
              আবেদন করুন
              <Svg className="h-4 w-4">
                <path d="M7 17 17 7M9 7h8v8" />
              </Svg>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
