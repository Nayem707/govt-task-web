import { OFFICIAL } from "../landing/constants";
import { ChevronRight } from "../landing/icons";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";

const points = [
  "Use urgent service only when you truly need a passport faster than the regular timeline.",
  "Fees and processing times for urgent applications are shown on the official portal and may change.",
  "Bring all required documents to your biometric appointment, including any urgent-service receipts.",
  "Always apply through epassport.gov.bd — never through agents or unofficial websites.",
];

export default function Urgent() {
  return (
    <main>
      <PageHero
        eyebrow="URGENT"
        title="Urgent applications"
        description="Need a passport quickly? Review urgent-service guidance and continue on the official portal."
        imageSrc="/images/passport-urgent-header.png"
        imageAlt="Urgent e-Passport processing and delivery"
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-amber-50/60 to-white">
        {/* decorative glows */}
        <div
          aria-hidden="true"
          className="bg-brand-200/30 pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:py-16">
          {/* Section header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="border-brand-200 text-brand-700 inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-xs font-semibold tracking-wider uppercase shadow-sm">
              <span className="bg-brand-500 h-1.5 w-1.5 rounded-full" />
              Urgent service guide
            </span>
            <h2 className="text-ink-900 mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              When you need it faster
            </h2>
            <p className="text-ink-500 mt-3 text-base">
              Urgent service is for genuine time-critical cases. Review the
              guidance below, then continue on the official portal.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
            {/* Guidance card */}
            <div className="border-ink-100 relative overflow-hidden rounded-3xl border bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8">
              {/* top accent bar */}
              <div className="from-brand-400 via-brand-500 to-brand-600 absolute inset-x-0 top-0 h-1 bg-gradient-to-r" />

              <div className="flex items-start gap-3">
                <span className="bg-brand-50 text-brand-700 ring-brand-100 grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
                  </svg>
                </span>
                <div>
                  <p className="text-brand-700 text-xs font-semibold tracking-wider uppercase">
                    Before you apply
                  </p>
                  <h3 className="text-ink-900 mt-1 text-xl font-extrabold">
                    Before you choose urgent service
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {points.map((item) => (
                  <li
                    key={item}
                    className="text-ink-700 hover:border-brand-100 hover:bg-brand-50/60 flex items-start gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm transition-colors"
                  >
                    <span className="bg-brand-100 text-brand-700 mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={OFFICIAL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link bg-brand-800 hover:bg-brand-900 focus-visible:ring-brand-500 mt-8 inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px sm:w-auto"
              >
                View urgent options on official portal
                <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </a>
            </div>

            {/* OfficialCta card wrapper */}
            <div className="bg-ink-900 relative overflow-hidden rounded-3xl text-white shadow-sm">
              <div
                aria-hidden="true"
                className="bg-brand-500/20 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl"
              />
              <div className="from-brand-400 via-brand-500 to-brand-600 absolute inset-x-0 top-0 h-1 bg-gradient-to-r" />

              <div className="relative p-7 sm:p-8">
                <div className="flex items-start gap-3">
                  <span className="text-brand-300 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 9v4M12 17h.01" />
                      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-brand-300 text-xs font-semibold tracking-wider uppercase">
                      Official only
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold">
                      Apply urgently through the official site
                    </h3>
                  </div>
                </div>

                <p className="text-ink-300 mt-4 text-sm leading-relaxed">
                  Urgent fees, slots and rules are published only on
                  epassport.gov.bd.
                </p>

                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link text-brand-300 hover:text-brand-200 focus-visible:ring-brand-300 mt-6 inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:outline-none"
                >
                  Open urgent application info
                  <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
