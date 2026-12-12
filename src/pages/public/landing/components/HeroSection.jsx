import { Link } from "react-router";
import { OFFICIAL } from "../constants";
import FadeIn from "./FadeIn.jsx";

export default function HeroSection() {
  return (
    <section className="text-ink-900 relative overflow-hidden bg-gradient-to-l from-green-500 via-green-200 to-transparent">
      <img
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 h-full w-[92%] max-w-6xl object-contain object-right opacity-[0.45] select-none sm:w-[80%] sm:opacity-[0.55] lg:w-[70%]"
        draggable={false}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white via-white/90 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2 lg:gap-6 lg:py-24">
        <FadeIn className="relative z-10 max-w-xl">
          <span className="bg-brand-800 inline-flex rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            E-Passport Portal
          </span>
          <h1 className="text-ink-800 mt-5 text-4xl leading-[1.15] font-extrabold tracking-tight sm:text-5xl lg:text-[2.75rem]">
            Apply for your <span className="text-brand-800">e-passport, </span>{" "}
            <br /> step by step.
          </h1>
          <p className="text-ink-700 mt-5 text-lg">
            Register online, book your biometric appointment and track your
            application — clear, simple and mobile friendly.
          </p>
          <p className="text-ink-500 mt-2 text-base">
            অনলাইনে আবেদন করুন, অ্যাপয়েন্টমেন্ট নিন এবং আবেদনের অবস্থা দেখুন।
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              Start application
              <svg
                className="h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.25}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
              <span className="sr-only">
                (opens official portal in a new tab)
              </span>
            </a>
            <Link
              to="/steps"
              className="border-brand-700/35 text-brand-800 hover:border-brand-700 hover:bg-brand-50 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border bg-white/90 px-6 py-3.5 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              See how it works
            </Link>
          </div>
          <p className="text-ink-500 mt-3 text-sm">
            Opens the official portal at epassport.gov.bd — no signup on this
            page.
          </p>
        </FadeIn>

        <FadeIn
          className="relative z-10 mx-auto flex w-full max-w-xl items-center justify-center lg:max-w-none lg:justify-end"
          delay={0.12}
          hover
        >
          <img
            src="/images/passports.png?v=5"
            alt="Bangladesh diplomatic, official and ordinary e-passports"
            width={1235}
            height={800}
            className="h-auto w-full max-w-md drop-shadow-[0_24px_40px_rgba(11,31,26,0.28)] select-none sm:max-w-lg lg:max-w-[40rem]"
            draggable={false}
          />
        </FadeIn>
      </div>
    </section>
  );
}
