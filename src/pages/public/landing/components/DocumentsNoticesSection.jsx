import { OFFICIAL, documents, notices } from "../constants";
import { CheckIcon } from "../icons";

export default function DocumentsNoticesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-amber-50/60 to-white">
      {/* subtle decorative glows */}
      <div
        aria-hidden="true"
        className="bg-brand-200/30 pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="border-brand-200 text-brand-700 inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-xs font-semibold tracking-wider uppercase shadow-sm">
            <span className="bg-brand-500 h-1.5 w-1.5 rounded-full" />
            Prepare & stay informed
          </span>
          <h2 className="text-ink-900 mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything you need, before you apply
          </h2>
          <p className="text-ink-500 mt-3 text-base">
            Gather the right documents and read the important notices — so your
            application goes smoothly the first time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Documents card */}
          <div
            id="documents"
            className="group border-ink-100 relative scroll-mt-20 overflow-hidden rounded-3xl border bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8"
          >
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
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M9 13h6M9 17h4" />
                </svg>
              </span>
              <div>
                <p className="text-brand-700 text-xs font-semibold tracking-wider uppercase">
                  Before you apply
                </p>
                <h3 className="text-ink-900 mt-1 text-xl font-extrabold">
                  Keep these ready
                </h3>
              </div>
            </div>

            <p className="text-ink-500 mt-4 text-sm leading-relaxed">
              Exact requirements depend on your case. Confirm the full list on
              the official portal.
            </p>

            <ul className="mt-6 space-y-2.5">
              {documents.map((item) => (
                <li
                  key={item}
                  className="text-ink-700 hover:border-brand-100 hover:bg-brand-50/60 flex items-start gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm transition-colors"
                >
                  <span className="bg-brand-100 text-brand-700 mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link text-brand-700 hover:text-brand-800 mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
            >
              Check the official document list
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>

          {/* Notices card */}
          <div
            id="notices"
            className="bg-ink-900 relative scroll-mt-20 overflow-hidden rounded-3xl p-7 text-white shadow-sm sm:p-8"
          >
            {/* decorative glow */}
            <div
              aria-hidden="true"
              className="bg-brand-500/20 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl"
            />
            <div
              aria-hidden="true"
              className="from-brand-400 via-brand-500 to-brand-600 pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
            />

            <div className="relative flex items-start gap-3">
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
                  Important notices
                </p>
                <h3 className="mt-1 text-xl font-extrabold">
                  Stay safe & informed
                </h3>
              </div>
            </div>

            <ul className="relative mt-6 space-y-3">
              {notices.map(([title, body], i) => (
                <li
                  key={title}
                  className="group/notice flex gap-3 rounded-xl bg-white/5 p-4 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:ring-white/20"
                >
                  <span className="bg-brand-500/20 text-brand-300 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="text-ink-300 mt-1 text-sm leading-relaxed">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link text-brand-300 hover:text-brand-200 relative mt-6 inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white/10"
            >
              View official notices
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
