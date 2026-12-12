import { OFFICIAL, steps } from "../constants";
import {
  CardIcon,
  ChevronRight,
  DocumentIcon,
  FingerprintIcon,
  MapPinIcon,
  PassportCollectIcon,
} from "../icons";

const stepVisuals = [
  { icon: MapPinIcon, tone: "bg-emerald-50 text-emerald-700" },
  { icon: DocumentIcon, tone: "bg-teal-50 text-teal-700" },
  { icon: CardIcon, tone: "bg-emerald-50 text-emerald-700" },
  { icon: FingerprintIcon, tone: "bg-teal-50 text-teal-700" },
  { icon: PassportCollectIcon, tone: "bg-emerald-50 text-emerald-700" },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how"
      className="bg-ink-50 relative scroll-mt-20 overflow-hidden"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="from-brand-100/60 absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] via-transparent to-transparent" />
        <div className="[background-image:linear-gradient(to_right,theme(colors.ink.200/60)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.ink.200/60)_1px,transparent_1px)] absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] [background-size:56px_56px] opacity-[0.35]" />
        <div className="bg-brand-300/30 absolute top-24 -left-32 h-80 w-80 rounded-full blur-3xl" />
        <div className="bg-ink-300/20 absolute -right-24 bottom-40 h-96 w-96 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-24">
        {/* Hero header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="border-brand-700/15 text-brand-700 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="bg-brand-500 absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-brand-600 relative inline-flex h-1.5 w-1.5 rounded-full" />
            </span>
            How it works
          </span>

          <h2 className="text-ink-900 mt-5 w-full text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Five steps to your{" "}
            <span className="relative whitespace-nowrap">
              <span className="from-brand-700 via-brand-600 to-brand-800 relative z-10 bg-gradient-to-r bg-clip-text text-transparent">
                e-Passport
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                className="text-brand-700/70 absolute -bottom-1.5 left-0 h-3 w-full"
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

          <p className="text-ink-600 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty">
            Everything from registration to collection — clear, quick, and
            secure. Follow the path below and you'll be done in no time.
          </p>
        </div>

        {/* Top Passport Graphic + Dashed Connector */}
        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center">
          <img
            src="/images/bd-epassport.png"
            alt="Bangladesh e-Passport cover"
            loading="lazy"
            decoding="async"
            className="h-44 w-auto object-contain drop-shadow-sm sm:h-52"
          />

          {/* Top dashed line into Step 01 */}
          <div aria-hidden="true" className="flex flex-col items-center py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-800" />
            <span className="h-7 w-0.5 border-l-2 border-dashed border-emerald-700/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-800" />
          </div>
        </div>

        {/* Vertical Step Cards Flow */}
        <ol className="mx-auto max-w-2xl">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const visual = stepVisuals[index] || stepVisuals[0];
            const Icon = visual.icon;

            return (
              <li key={step.title} className="flex flex-col items-center">
                {/* Step Card with Left Pill Badge */}
                <div className="relative flex w-full items-center">
                  {/* Left Pill Badge (01 - 05) */}
                  <span className="z-10 -mr-3.5 flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white shadow-sm sm:-mr-4 sm:h-10 sm:w-14">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Card Body */}
                  <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-emerald-800/35 bg-white/95 py-4 pr-4 pl-7 shadow-xs transition-colors hover:border-emerald-700/60 sm:gap-6 sm:py-5 sm:pr-6 sm:pl-9">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-ink-900 text-base font-bold tracking-tight sm:text-lg">
                          {step.title}
                        </h3>
                        {isLast && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                            Final
                          </span>
                        )}
                      </div>
                      <p className="text-ink-600 mt-1 text-sm leading-relaxed text-pretty">
                        {step.body}
                      </p>
                    </div>

                    {/* Right Illustration / Icon Box */}
                    <div
                      aria-hidden="true"
                      className={`grid h-16 w-20 shrink-0 place-items-center rounded-xl border border-emerald-800/15 sm:h-20 sm:w-24 ${visual.tone}`}
                    >
                      <Icon className="h-8 w-8 sm:h-9 sm:w-9" />
                    </div>
                  </div>
                </div>

                {/* Connector Arrow Between Cards */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1 text-emerald-800"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-800" />
                    <span className="h-3.5 w-0.5 border-l-2 border-dashed border-emerald-700/70" />
                    <svg viewBox="0 0 12 8" className="h-2 w-3 fill-current">
                      <path d="M6 8L0.8 0.5h10.4L6 8z" />
                    </svg>
                    <span className="h-3.5 w-0.5 border-l-2 border-dashed border-emerald-700/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-800" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* CTA — split panel */}
        <div className="mx-auto mt-16 max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-green-100 p-1 shadow-2xl shadow-gray-800/20">
            {/* Inner gradient frame */}
            <div className="from-brand-800 via-brand-900 to-ink-900 relative overflow-hidden rounded-[1.85rem] bg-gradient-to-br p-8 sm:p-10">
              {/* Decorative rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full border border-white/10" />
                <div className="bg-brand-500/20 absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-3xl" />
              </div>

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-md">
                  <p className="text-brand-300 text-xs font-semibold tracking-[0.16em] uppercase">
                    Ready when you are
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Ready to begin?
                  </h3>
                  <p className="text-brand-100/80 mt-2 leading-relaxed text-pretty">
                    Continue on the official portal to start your application
                    securely.
                  </p>
                </div>
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta text-ink-900 hover:bg-brand-50 focus-visible:ring-offset-ink-900 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Start online application
                  <span className="bg-ink-900 grid h-6 w-6 place-items-center rounded-full text-white transition-transform duration-200 group-hover/cta:translate-x-0.5">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
