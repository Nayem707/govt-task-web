import { OFFICIAL, steps } from '../constants'
import { ChevronRight } from '../icons'

export default function HowItWorksSection() {
  return (
    <section id="how" className="scroll-mt-20 bg-gradient-to-b from-white via-ink-50/40 to-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-brand-700/10">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            How it works
          </span>
          <h2 className="mt-5 text-balance text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            5 steps to your e-Passport
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-600">
            Apply for the new e-Passport in five easy steps — from registration to collection.
          </p>
          <p className="mt-2 text-sm text-ink-400">Last updated 3 June 2026</p>
        </div>

        {/* Steps */}
        <ol className="relative mx-auto mt-16 max-w-4xl space-y-5">
          {/* Vertical connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-[38px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-brand-200 via-brand-200 to-transparent sm:block"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group relative grid gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-sm ring-1 ring-transparent transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md hover:ring-brand-100 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-6 sm:p-6"
            >
              {/* Step number */}
              <div className="relative z-10 flex items-start gap-4 sm:block">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 text-base font-bold text-white shadow-md shadow-brand-900/20 ring-4 ring-white transition-transform duration-300 group-hover:scale-105">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {/* Mobile title */}
                <h3 className="text-base font-bold leading-snug text-ink-900 sm:mt-4 sm:hidden">
                  <span className="text-brand-700">Step {index + 1}:</span> {step.title}
                </h3>
              </div>

              <div className="min-w-0">
                {/* Desktop title */}
                <h3 className="hidden text-lg font-bold leading-snug text-ink-900 sm:block">
                  <span className="text-brand-700">Step {index + 1}:</span> {step.title}
                </h3>
                <p className="mt-2 text-pretty leading-relaxed text-ink-600">
                  {step.body}
                </p>

                {step.actionLabel ? (
                  <a
                    href={step.actionHref || OFFICIAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3.5 py-2 text-sm font-semibold text-brand-800 ring-1 ring-brand-700/10 transition hover:bg-brand-100 hover:ring-brand-700/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                  >
                    {step.actionLabel}
                    <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span className="sr-only">(opens official portal in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-900 to-ink-900 p-8 shadow-xl shadow-brand-900/20 sm:p-10">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-400/10 blur-3xl"
          />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Ready to begin?
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-brand-100/90">
                Continue on the official portal to start your application securely.
              </p>
            </div>
            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
            >
              Start online application
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}