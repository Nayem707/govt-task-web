import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import {
  ArrowTopRightOnSquareIcon,
  Bars3Icon,
  BookOpenIcon,
  BoltIcon,
  BuildingLibraryIcon,
  BuildingOffice2Icon,
  HomeIcon,
  MagnifyingGlassIcon,
  QueueListIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Button from "../../ui/Button.jsx";
import { OFFICIAL, nav } from "../../../pages/public/landing/constants";

const navIcons = {
  "/": HomeIcon,
  "/services": BuildingOffice2Icon,
  "/steps": QueueListIcon,
  "/urgent": BoltIcon,
  "/instructions": BookOpenIcon,
  "/fees": BuildingLibraryIcon,
  "/status": MagnifyingGlassIcon,
  "/contact": UserGroupIcon,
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
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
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
            <ArrowTopRightOnSquareIcon
              className="h-4 w-4"
              aria-hidden="true"
            />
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
            {menuOpen ? (
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-5 w-5" aria-hidden="true" />
            )}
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
                      <Icon
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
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
              <ArrowTopRightOnSquareIcon
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
