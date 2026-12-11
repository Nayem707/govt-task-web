import { OFFICIAL, steps } from '../constants'
import {
  CardIcon,
  ChevronRight,
  DocumentIcon,
  FingerprintIcon,
  MapPinIcon,
  PassportCollectIcon,
} from '../icons'

const stepVisuals = [
  { icon: MapPinIcon, tone: 'bg-sky-100 text-sky-700' },
  { icon: DocumentIcon, tone: 'bg-violet-100 text-violet-700' },
  { icon: CardIcon, tone: 'bg-emerald-100 text-emerald-700' },
  { icon: FingerprintIcon, tone: 'bg-amber-100 text-amber-700' },
  { icon: PassportCollectIcon, tone: 'bg-brand-100 text-brand-700' },
]

export default function HowItWorksSection() {
  return (
    <section id="how" className="relative scroll-mt-20 overflow-hidden bg-ink-50">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-100/60 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,theme(colors.ink.200/60)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.ink.200/60)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-brand-300/30 blur-3xl" />
        <div className="absolute -right-24 bottom-40 h-96 w-96 rounded-full bg-ink-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
        {/* Hero header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-600" />
              </span>
              How it works
            </span>

            <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Five steps to your{' '}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-800 bg-clip-text text-transparent">
                  e-Passport
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-brand-400/70"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C60 3 120 3 180 6s90 3 118 1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-600">
              Everything from registration to collection — clear, quick, and secure.
              Follow the path below and you'll be done in no time.
            </p>
          </div>

          {/* Meta stat card */}
          <div className="flex items-stretch gap-3 rounded-2xl border border-ink-200/70 bg-white/80 p-4 shadow-sm backdrop-blur lg:flex-col lg:items-start">
            <div className="flex-1 lg:flex-none">
              <p className="text-3xl font-extrabold tracking-tight text-ink-900">
                5<span className="text-brand-600">.</span>
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-ink-500">
                Easy steps
              </p>
            </div>
            <div className="w-px bg-ink-200/70 lg:h-px lg:w-full" />
            <div className="flex-1 lg:flex-none">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
                Updated
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink-800">3 Jun 2026</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <ol className="relative mx-auto mt-16 max-w-4xl">
          {/* Animated connector */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] top-3 bottom-3 hidden w-0.5 rounded-full bg-gradient-to-b from-brand-500 via-brand-300 to-transparent sm:block"
          >
            <span className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-brand-600 shadow-[0_0_0_4px] shadow-brand-500/20" />
          </div>

          {steps.map((step, index) => {
            const isLast = index === steps.length - 1
            const visual = stepVisuals[index] || stepVisuals[0]
            const Icon = visual.icon

            return (
              <li
                key={step.title}
                className="group relative grid grid-cols-[auto_1fr] gap-x-4 gap-y-4 pb-5 last:pb-0 sm:gap-x-8"
              >
                {/* Number badge */}
                <div className="relative z-10">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-brand-700/10 bg-white text-lg font-extrabold text-brand-800 shadow-[0_8px_24px_-8px] shadow-brand-900/25 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-brand-600/30 group-hover:bg-brand-700 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Card */}
                <div className="relative overflow-hidden rounded-3xl bg-white/90 p-5 shadow-sm backdrop-blur transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-brand-300/60 group-hover:shadow-xl group-hover:shadow-brand-900/5 sm:p-6">
                  {/* Corner accent */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br from-brand-100 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-700/10">
                          Step {index + 1}
                        </span>
                        {isLast && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-600/15">
                            Final
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-ink-900 sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-pretty leading-relaxed text-ink-600">
                        {step.body}
                      </p>
                    </div>

                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl sm:h-14 sm:w-14 ${visual.tone}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        {/* CTA — split panel */}
        <div className="mx-auto mt-16 max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink-900/10 bg-ink-900 p-1 shadow-2xl shadow-ink-900/20">
            {/* Inner gradient frame */}
            <div className="relative overflow-hidden rounded-[1.85rem] bg-gradient-to-br from-brand-800 via-brand-900 to-ink-900 p-8 sm:p-10">
              {/* Decorative rings */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
              </div>

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                    Ready when you are
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Ready to begin?
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-brand-100/80">
                    Continue on the official portal to start your application securely.
                  </p>
                </div>
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink-900 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                >
                  Start online application
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-900 text-white transition-transform duration-200 group-hover/cta:translate-x-0.5">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}