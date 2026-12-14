import { OFFICIAL } from "../constants";
import { Link } from "react-router";
import Button from "../../../../components/ui/Button.jsx";
import FadeIn from "./FadeIn.jsx";

export default function HeroSection() {
  return (
<<<<<<< HEAD
    <section className="relative overflow-hidden bg-gradient-to-l from-green-500 via-green-200 to-transparent text-ink-900">
=======
    <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
      <img
        src="/images/hero-bangladesh-background.jpeg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
        draggable={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-950/0 via-emerald-950/30 to-emerald-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-950/45 via-emerald-950/15 to-transparent"
      />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6 lg:py-16">
        <FadeIn className="">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-emerald-950/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur-sm">
            <img
              src="/images/logo-left-sm.png"
              alt=""
              className="h-5 w-5 object-contain"
            />
            বাংলাদেশ সরকার <span className="text-emerald-200">•</span> Official
            e-Passport Portal
          </span>
          <h1 className="mt-5 leading-tight font-extrabold tracking-tight">
            <span className="block text-3xl text-white sm:text-4xl lg:text-[2.7rem]">
              বাংলাদেশ ই-পাসপোর্ট
            </span>
            <span className="mt-1 block text-3xl text-amber-300 sm:text-4xl lg:text-[2.7rem]">
              Bangladesh e-Passport Portal
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-left text-base leading-relaxed text-emerald-50 sm:text-lg">
            অনলাইনে আবেদন, ফি পরিশোধ ও স্ট্যাটাস ট্র্যাক করুন সহজ ও নিরাপদ উপায়ে।
          </p>
          <p className="mt-1 max-w-xl text-left text-sm leading-relaxed text-emerald-100 sm:text-base">
            Apply online, pay fees, and track your e-Passport application
            easily.
          </p>
          <div className="mt-7 flex w-full flex-col justify-start gap-3 sm:flex-row sm:items-center">
            <Button
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <svg
                className="h-5 w-5 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm8 1.5V8h3.5M8 12h8M8 15h8M8 18h5" />
              </svg>
              আবেদন করুন · Apply Now
              <span className="sr-only">
                (opens official portal in a new tab)
              </span>
            </Button>
            <Button
              to="/status"
              variant="outline"
              size="compact"
              className="w-full !border-white/35 !bg-white/5 !text-white hover:!bg-white/10 sm:w-auto"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4M8 11h6M11 8v6" />
              </svg>
              স্ট্যাটাস চেক করুন · Check Status
            </Button>
          </div>
          <div className="mt-6 grid w-full max-w-2xl gap-2 sm:grid-cols-3">
            <Link
              to="/steps"
              className="flex items-center justify-start gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm transition hover:bg-white/15"
            >
              <span className="text-xs font-bold text-amber-300">01</span>
              <span className="text-left">
                <span className="block text-sm font-semibold">
                  অনলাইনে আবেদন
                </span>
                <span className="block text-xs text-emerald-100">
                  Online Application
                </span>
              </span>
            </Link>
            <Link
              to="/fees"
              className="flex items-center justify-start gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm transition hover:bg-white/15"
            >
              <span className="text-xs font-bold text-amber-300">02</span>
              <span className="text-left">
                <span className="block text-sm font-semibold">ফি ও পেমেন্ট</span>
                <span className="block text-xs text-emerald-100">
                  Fees &amp; Payment
                </span>
              </span>
            </Link>
            <Link
              to="/status"
              className="flex items-center justify-start gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm transition hover:bg-white/15"
            >
              <span className="text-xs font-bold text-amber-300">03</span>
              <span className="text-left">
                <span className="block text-sm font-semibold">
                  স্ট্যাটাস ট্র্যাক
                </span>
                <span className="block text-xs text-emerald-100">
                  Track Status
                </span>
              </span>
            </Link>
          </div>
        </FadeIn>

        <FadeIn
          className="relative z-10 mx-auto flex w-full max-w-xl items-center justify-center lg:max-w-none"
          delay={0.12}
        >
          <div className="relative flex w-full items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl sm:h-72 sm:w-72"
            />
            <img
              src="/images/passports.png"
              alt="Bangladesh e-Passport cover"
              width={768}
              height={1024}
              className="relative z-10 h-auto w-full max-w-[250px] -rotate-6 drop-shadow-[0_28px_38px_rgba(0,0,0,0.5)] select-none sm:max-w-[400px] lg:max-w-[640px]"
              draggable={false}
            />
            <span
              aria-hidden="true"
              className="absolute top-8 right-[12%] z-20 grid h-14 w-14 place-items-center rounded-2xl border border-white/35 bg-white/15 text-emerald-50 shadow-lg backdrop-blur-sm sm:top-12 sm:right-[0%]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
