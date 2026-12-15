import { useState } from "react";
import { OFFICIAL, documents } from "../constants";
import { CheckIcon } from "../icons";
import FadeIn from "./FadeIn.jsx";

// প্রতিটি ডকুমেন্ট আইটেমের জন্য প্রাসঙ্গিক আইকন (ইনডেক্স বা কীওয়ার্ড অনুযায়ী)
const getDocumentIcon = (text, index) => {
  const lower = text.toLowerCase();

  // NID / Birth Certificate / Identity
  if (
    lower.includes("nid") ||
    lower.includes("birth") ||
    lower.includes("জাতীয়") ||
    lower.includes("জন্ম") ||
    index === 0
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M15 8h2M15 12h2M7 16h10" />
      </svg>
    );
  }

  // Application Summary / Print Copy
  if (
    lower.includes("summary") ||
    lower.includes("print") ||
    lower.includes("ফর্ম") ||
    lower.includes("সারাংশ") ||
    index === 1
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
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
    );
  }

  // Payment Slip / Bank Receipt
  if (
    lower.includes("payment") ||
    lower.includes("fee") ||
    lower.includes("slip") ||
    lower.includes("পেমেন্ট") ||
    lower.includes("ফি") ||
    index === 2
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </svg>
    );
  }

  // Previous Passport / Supporting Docs
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
};

export default function DocumentsNoticesSection() {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleDocument = (item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const completedCount = documents.filter((doc) => checkedItems[doc]).length;
  const totalCount = documents.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-amber-50/60 to-white">
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="bg-brand-200/30 pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20">
        {/* Section Header */}
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="border-brand-200 text-brand-700 inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1 text-xs font-semibold tracking-wide shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="text-brand-600 h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
            প্রস্তুতি ও জরুরি নির্দেশনা
          </span>

          <h2 className="text-ink-900 mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            আবেদনের আগে যা যা প্রয়োজন
          </h2>
          <p className="text-ink-600 mt-3 text-base leading-relaxed">
            সঠিক কাগজপত্র গুছিয়ে রাখুন এবং গুরুত্বপূর্ণ নোটিশগুলো পড়ে নিন — যাতে
            প্রথমবারেই আপনার আবেদন নির্ভুলভাবে সম্পন্ন হয়।
          </p>
        </FadeIn>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Card: Interactive Documents Checklist */}
          <FadeIn delay={0.08}>
            <div
              id="documents"
              className="group relative flex scroll-mt-20 flex-col justify-between overflow-hidden rounded-3xl border-4 border-white bg-sky-50/70 p-7 backdrop-blur-xl transition-shadow duration-300 hover:shadow-sky-950/15 sm:p-8"
            >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="bg-brand-50 text-brand-700 ring-brand-100 grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                      <path d="m9 14 2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-brand-700 text-xs font-semibold tracking-wide">
                      আবেদনের পূর্বপ্রস্তুতি
                    </p>
                    <h3 className="text-ink-900 mt-0.5 text-xl font-extrabold">
                      প্রয়োজনীয় কাগজপত্র সংগ্রহে রাখুন
                    </h3>
                  </div>
                </div>

                {/* Progress Badge */}
                <span className="bg-brand-50 text-brand-700 ring-brand-200/80 shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1">
                  {completedCount}/{totalCount} প্রস্তুত
                </span>
              </div>

              {/* Interactive Progress Bar */}
              <div className="mt-5">
                <div className="bg-ink-100 h-2 w-full overflow-hidden rounded-full">
                  <div
                    className="bg-brand-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-ink-500 mt-2 text-xs">
                  নিচের তালিকা থেকে যেসব কাগজপত্র আপনার কাছে আছে সেগুলোতে টিক দিন
                  (আবেদনের ধরন অনুযায়ী বিস্তারিত তালিকা পোর্টালে দেখে নিন)।
                </p>
              </div>

              {/* Interactive Checklist Items */}
              <ul className="mt-5 space-y-2.5">
                {documents.map((item, idx) => {
                  const isChecked = Boolean(checkedItems[item]);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleDocument(item)}
                        aria-pressed={isChecked}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm transition-all ${
                          isChecked
                            ? "border-brand-200 bg-brand-50/70 text-ink-900"
                            : "border-ink-100 bg-ink-50/40 text-ink-700 hover:border-brand-200 hover:bg-brand-50/40"
                        }`}
                      >
                        {/* Checkbox Circle */}
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full transition-colors ${
                            isChecked
                              ? "bg-brand-600 text-white"
                              : "border-ink-300 border bg-white text-transparent"
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>

                        {/* Document Category Icon */}
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                            isChecked
                              ? "bg-brand-100 text-brand-700"
                              : "text-ink-500 ring-ink-200/70 bg-white ring-1"
                          }`}
                        >
                          {getDocumentIcon(item, idx)}
                        </span>

                        {/* Text */}
                        <span
                          className={`flex-1 leading-snug font-medium ${
                            isChecked ? "text-ink-900" : "text-ink-700"
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Footer Link */}
            <div className="border-ink-100 mt-6 border-t pt-4">
              <a
                href={OFFICIAL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              >
                <span>অফিশিয়াল পোর্টালে পূর্ণাঙ্গ ডকুমেন্ট তালিকা দেখুন</span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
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
            </div>
          </FadeIn>

          {/* Right Side Frameless Image */}
          <FadeIn className="flex items-center justify-center" delay={0.16}>
            <figure id="notices" className="flex items-center justify-center">
              <img
                src="/images/passport-documents-overview.png"
                alt="পাসপোর্ট, জাতীয় পরিচয়পত্র ও আবেদনসংক্রান্ত কাগজপত্র"
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-xl object-contain"
              />
            </figure>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
