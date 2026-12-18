import { Link } from "react-router";

const socials = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.5v3.2h2.7V21h3.3z" />
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.39.51A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.13c1.89.51 9.39.51 9.39.51s7.5 0 9.39-.51a3 3 0 0 0 2.11-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.24 3.6z" />
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.71h.05c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.65 4.76 6.09V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21H9z" />
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="text-ink-100 bg-brand-900 relative overflow-hidden">
      {/* Decorative glows */}

      {/* Top accent — dot matrix strip */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0">
        <div className="from-brand-800 to-brand-800 h-2 bg-gradient-to-r via-emerald-800" />
        <div
          className="from-brand-400/60 h-3 via-emerald-300/60 to-amber-400/60"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "8px 8px",
            backgroundPosition: "0 2px",
            backgroundRepeat: "repeat-x",
            maskImage: "linear-gradient(to bottom, #000, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        {/* Top Centered Social Community */}
        <div className="flex flex-col items-center text-center">
          <span className="border-brand-500/30 text-brand-300 inline-flex items-center gap-1.5 rounded-full border bg-white/5 px-3 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur">
            <span className="bg-brand-400 h-1.5 w-1.5 rounded-full" />
            যুক্ত থাকুন
          </span>
          <h3 className="mt-3 text-lg font-bold tracking-tight text-white sm:text-xl">
            গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
          </h3>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {socials.map((item) => {
              const isExternal = /^https?:/i.test(item.href)
              return (
              <a
                key={item.label}
                href={item.href}
                {...(isExternal
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                aria-label={item.label}
                className="group text-ink-100 hover:border-brand-400/40 hover:bg-brand-600 hover:shadow-brand-500/25 focus-visible:ring-brand-400 focus-visible:ring-offset-ink-900 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 ring-1 ring-white/5 transition duration-200 ring-inset hover:-translate-y-0.5 hover:text-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
              </a>
            )})}
          </div>
        </div>

        {/* Bottom Legal & Implementation Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 md:flex-row">
          {/* Left: Emblem / Badge Slot + Copyright */}
          <div className="flex items-center gap-3.5 text-left">
            <div className="flex shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1.5">
              <img
                src="/images/logo-left-sm.png"
                alt="বাংলাদেশের জাতীয় প্রতীক"
                className="h-9 w-9 object-contain"
              />
              <img
                src="/images/logo-right-sm.png"
                alt="ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তরের প্রতীক"
                className="h-9 w-9 object-contain"
              />
            </div>

            <div className="text-xs leading-relaxed sm:text-sm">
              <p className="text-ink-100 font-medium">
                গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
              </p>
              <p className="text-ink-300 mt-0.5">
                © বাংলাদেশ ই-পাসপোর্ট অনলাইন নিবন্ধন পোর্টাল, সংস্করণ ৫.১০.০
              </p>
              <p className="text-ink-400 mt-1">
                <Link
                  to="/about"
                  className="hover:text-ink-100 underline-offset-2 hover:underline"
                >
                  এই প্রকল্প সম্পর্কে
                </Link>
              </p>
            </div>
          </div>

          {/* Right: Planning & Implementation Label + Partner Slots */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-end">
            <span className="text-ink-300 text-xs font-medium sm:text-sm">
              পরিকল্পনা ও বাস্তবায়নে
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              {[
                "a2i",
                "মন্ত্রিপরিষদ বিভাগ",
                "তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ",
                "UNDP",
              ].map((partner) => (
                <div
                  key={partner}
                  className="text-ink-100 hover:border-brand-400/40 flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 text-[11px] font-semibold tracking-tight transition hover:bg-white/10"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Support — stacked above accessibility button */}
      <a
        href="#contact"
        aria-label="সহায়তা ও যোগাযোগ"
        className="fixed right-3 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.25rem)] z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-brand-600 text-white shadow-[0_8px_24px_rgba(6,95,70,0.3)] transition hover:bg-brand-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:right-5 sm:bottom-[4.75rem] sm:size-12"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          data-a11y-keep
        >
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="3.5" height="6" rx="1.5" />
          <rect x="17.5" y="13" width="3.5" height="6" rx="1.5" />
          <path d="M18 19a3 3 0 0 1-3 3h-2" />
        </svg>
      </a>
    </footer>
  );
}
