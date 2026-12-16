import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
    "relative cursor-pointer rounded-lg px-3 py-2 whitespace-nowrap transition-colors duration-150",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "text-ink-700 hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

function mobileNavClass({ isActive }) {
  return [
    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150",
    isActive
      ? "bg-brand-50 font-semibold text-brand-800"
      : "text-ink-700 hover:bg-brand-50 hover:text-brand-800",
  ].join(" ");
}

export default function PortalNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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
        <div className="flex w-full items-center justify-between gap-2 xl:ml-auto xl:w-auto xl:justify-end">
          <Button
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className="hidden sm:inline-flex"
          >
            আবেদন করুন
            <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
          </Button>

          <button
            id="menuBtn"
            type="button"
            className="border-ink-300 text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 ml-auto grid h-10 w-10 cursor-pointer place-items-center rounded-lg border transition xl:ml-0 xl:hidden"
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

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-nav-overlay"
              className="fixed inset-0 z-[60] xl:hidden"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            >
              <button
                type="button"
                className="absolute inset-0 h-full w-full cursor-pointer bg-black/40"
                aria-label="মেনু বন্ধ করুন"
                onClick={closeMenu}
              />
              <motion.aside
                id="mobileNav"
                role="dialog"
                aria-modal="true"
                aria-label="মোবাইল নেভিগেশন"
                className="absolute inset-y-0 left-0 flex h-dvh h-screen w-[min(85vw,22rem)] flex-col overflow-hidden bg-white shadow-2xl"
                initial={shouldReduceMotion ? false : { x: "-100%" }}
                animate={{ x: 0 }}
                exit={shouldReduceMotion ? { x: 0 } : { x: "-100%" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.25,
                  ease: "easeInOut",
                }}
              >
                <div className="border-ink-100 flex shrink-0 items-center justify-between border-b px-4 py-4">
                  <span className="text-ink-900 text-base font-bold">
                    নেভিগেশন মেনু
                  </span>
                  <button
                    type="button"
                    className="text-ink-600 hover:bg-brand-50 hover:text-brand-800 grid h-10 w-10 cursor-pointer place-items-center rounded-lg transition"
                    aria-label="মেনু বন্ধ করুন"
                    onClick={closeMenu}
                  >
                    <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 text-sm font-medium"
                  aria-label="প্রধান নেভিগেশন"
                >
                  <div className="grid gap-1">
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
                  </div>
                </nav>

                <div className="border-ink-100 grid shrink-0 gap-2 border-t p-4">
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
                  <Button
                    to="/login"
                    variant="outline"
                    size="sm"
                    className="w-full justify-center"
                    onClick={closeMenu}
                  >
                    লগ ইন
                  </Button>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  );
}
