import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { OFFICIAL } from "../constants";

export default function SuperExpressdelivery() {
  return (
    <div className="m-2 mx-auto mb-20 max-w-5xl rounded-2xl border-2 border-amber-50 p-2 shadow-sm shadow-emerald-800/10 ring-emerald-700/20">
      <div className="relative overflow-hidden rounded-2xl bg-green-100 shadow shadow-gray-800/20">
        <div className="from-brand-800 via-brand-900 to-ink-900 relative overflow-hidden rounded-2xl bg-gradient-to-br p-8 sm:p-10">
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
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-300 uppercase">
                সুপার এক্সপ্রেস ডেলিভারি
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                জরুরি ভ্রমণ নথির জন্য আবেদন করুন
              </h3>
            </div>

            {/* Image: centered on mobile, inline on larger screens */}
            <img
              src="/images/passports.png"
              alt="বাংলাদেশের ই-পাসপোর্ট"
              loading="lazy"
              decoding="async"
              className="mx-auto h-24 w-auto object-contain drop-shadow-lg sm:mx-0 sm:h-28 lg:h-32"
            />

            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta text-ink-900 hover:bg-brand-50 focus-visible:ring-offset-ink-900 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-100 px-6 py-3 text-sm font-semibold shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              সুপার এক্সপ্রেসের জন্য আবেদন করুন
              <span className="bg-ink-900 grid h-6 w-6 place-items-center rounded-full text-white transition-transform duration-200 group-hover/cta:translate-x-0.5">
                <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
