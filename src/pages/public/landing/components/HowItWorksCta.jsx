import { OFFICIAL } from "../constants";
import { ChevronRight } from "../icons";

export default function HowItWorksCta() {
  return (
    <div className="mx-auto mt-16 max-w-7xl">
      <div className="relative overflow-hidden rounded-[2rem] bg-green-100 p-1 shadow-2xl shadow-gray-800/20">
        <div className="from-brand-800 via-brand-900 to-ink-900 relative overflow-hidden rounded-[1.85rem] bg-gradient-to-br p-8 sm:p-10">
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
  );
}
