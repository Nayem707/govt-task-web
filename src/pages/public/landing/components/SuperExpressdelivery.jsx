import { Link } from "react-router";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export default function SuperExpressdelivery() {
  return (
    <div className="mx-auto mb-8 max-w-5xl px-4 sm:mb-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#006a4e] via-[#065f46] to-[#022c22] p-6 shadow-xl ring-1 ring-white/10 sm:p-10">
        {/* Decorative background circles & glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full border border-emerald-200/10" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/3 h-40 w-40 -translate-y-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        </div>

        {/* Subtle Dot Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, #a7f3d0 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          {/* Text content */}
          <div className="max-w-md">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-300 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              সুপার এক্সপ্রেস ডেলিভারি
            </div>

            <h3 className="text-2xl leading-snug font-bold tracking-tight text-white sm:text-3xl">
              জরুরি ভ্রমণ নথির জন্য আবেদন করুন
            </h3>
            <p className="mt-2 text-sm text-emerald-100/85 sm:text-base">
              অতি জরুরি প্রয়োজনে দ্রুততম সময়ে ই-পাসপোর্ট হাতে পেতে অনলাইনে আবেদন করুন।
            </p>
          </div>

          {/* Passport Image */}
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-90 rounded-full bg-emerald-400/20 blur-2xl"
            />
            <img
              src="/images/passports.webp"
              width={800}
              height={518}
              alt="বাংলাদেশের ই-পাসপোর্ট"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-40 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:h-40 lg:h-50"
            />
          </div>

          {/* CTA Button */}
          <Link
            to="/login"
            className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-200 to-amber-100 px-6 py-3.5 text-sm font-bold text-[#022c22] shadow-lg shadow-emerald-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:from-white hover:to-amber-50 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] focus-visible:outline-none active:translate-y-0 md:w-auto"
          >
            <span>সুপার এক্সপ্রেসের জন্য আবেদন করুন</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#022c22] text-amber-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#006a4e] group-hover:text-white">
              <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
