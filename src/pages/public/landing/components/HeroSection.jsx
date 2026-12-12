import { Link } from "react-router";
import { OFFICIAL } from "../constants";
import Button from "../../../../components/ui/Button.jsx";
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
            <Button
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <svg
                className="block h-5 w-5 shrink-0 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7"
                />
              </svg>
              Start application
              <span className="sr-only">
                (opens official portal in a new tab)
              </span>
            </Button>
            <Link
              to="/steps"
              className="group border-ink-300 ring-brand-800 ring-offset-brand-100 text-ink-700 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800 focus-visible:ring-brand-500 inline-flex items-center justify-center gap-2 rounded-xl border bg-white px-6 py-2.5 text-sm font-semibold shadow-sm ring-1 ring-offset-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-0"
            >
              <span className="bg-brand-100 text-brand-700 group-hover:bg-brand-600 grid h-5 w-5 place-items-center rounded-full transition group-hover:text-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              See how it works
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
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
