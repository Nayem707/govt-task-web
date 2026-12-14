import { useState } from "react";
import { OFFICIAL } from "../landing/constants";
import { CheckIcon, ChevronRight } from "../landing/icons";
import PageHero from "../shared/PageHero.jsx";

const checklistItems = [
  "জরুরি সেবা আপনার প্রকৃত সময়-সংবেদনশীল প্রয়োজনের জন্য উপযুক্ত",
  "অফিশিয়াল পোর্টালে জরুরি ফি ও সম্ভাব্য ডেলিভারি সময় যাচাই করুন",
  "প্রয়োজনীয় কাগজপত্র ও জরুরি সেবার রসিদ প্রস্তুত রাখুন",
  "বায়োমেট্রিক অ্যাপয়েন্টমেন্টের তারিখ ও সময় নিশ্চিত করুন",
];

const notices = [
  [
    "Check current fees and timelines",
    "Urgent fees, availability, and delivery estimates can change. Confirm the latest details on the official portal.",
  ],
  [
    "Prepare for your appointment",
    "Bring your required documents and any receipts to your biometric appointment.",
  ],
  [
    "Use official channels only",
    "Apply through epassport.gov.bd and avoid agents or unofficial websites.",
  ],
];

export default function Urgent() {
  const [checkedItems, setCheckedItems] = useState({});
  const completedCount = checklistItems.filter(
    (item) => checkedItems[item],
  ).length;
  const progressPercent = Math.round(
    (completedCount / checklistItems.length) * 100,
  );

  function toggleChecklistItem(item) {
    setCheckedItems((current) => ({
      ...current,
      [item]: !current[item],
    }));
  }

  return (
    <main>
      <PageHero
        eyebrow="URGENT"
        title="Urgent applications"
        description="Need a passport quickly? Review urgent-service guidance and continue on the official portal."
        // imageSrc="/images/passport-urgent-header.png"
        // imageAlt="Urgent e-Passport processing and delivery"
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-brand-200/30 pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="border-brand-200 text-brand-700 inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1 text-xs font-semibold tracking-wide shadow-sm">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
              </svg>
              জরুরি সেবা নির্দেশনা
            </span>
            <h2 className="text-ink-900 mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              জরুরি সেবার আগে যা জানা প্রয়োজন
            </h2>
            <p className="text-ink-600 mt-3 text-base leading-relaxed">
              জরুরি সেবা কেবল প্রকৃত সময়-সংবেদনশীল প্রয়োজনের জন্য। নিচের নির্দেশনাগুলো
              দেখে অফিসিয়াল পোর্টালে বিস্তারিত যাচাই করুন।
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="border-ink-100 relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-white p-7 shadow-sm sm:p-8">
              <div className="from-brand-400 via-brand-500 to-brand-600 absolute inset-x-0 top-0 h-1 bg-gradient-to-r" />
              <div>
                <div className="flex items-start gap-3.5">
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
                    <p className="text-brand-700 text-xs font-semibold tracking-wide">
                      আবেদনের পূর্বপ্রস্তুতি
                    </p>
                    <h3 className="text-ink-900 mt-0.5 text-xl font-extrabold">
                      জরুরি আবেদনের প্রস্তুতি
                    </h3>
                  </div>
                </div>

                <span className="bg-brand-50 text-brand-700 ring-brand-200/80 shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1">
                  {completedCount}/{checklistItems.length} প্রস্তুত
                </span>
              </div>

              <div className="mt-5">
                <div className="bg-ink-100 h-2 w-full overflow-hidden rounded-full">
                  <div
                    className="bg-brand-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-ink-500 mt-2 text-xs">
                  প্রস্তুতির তালিকা থেকে সম্পন্ন বিষয়গুলোতে টিক দিন। সর্বশেষ ফি, সময় ও
                  শর্ত অফিসিয়াল পোর্টালে যাচাই করুন।
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {checklistItems.map((item) => {
                  const isChecked = Boolean(checkedItems[item]);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleChecklistItem(item)}
                        aria-pressed={isChecked}
                        className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm transition-all ${
                          isChecked
                            ? "border-brand-200 bg-brand-50/70 text-ink-900"
                            : "border-ink-100 bg-ink-50/40 text-ink-700 hover:border-brand-200 hover:bg-brand-50/40"
                        }`}
                      >
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full transition-colors ${
                            isChecked
                              ? "bg-brand-600 text-white"
                              : "border-ink-300 border bg-white text-transparent"
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                            isChecked
                              ? "bg-brand-100 text-brand-700"
                              : "text-ink-500 ring-ink-200/70 bg-white ring-1"
                          }`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M7 3h7l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h1z" />
                            <path d="M14 3v5h5M8 13h8M8 17h8" />
                          </svg>
                        </span>
                        <span className="flex-1 leading-snug font-medium">
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="border-ink-100 mt-6 border-t pt-4">
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                >
                  <span>অফিশিয়াল পোর্টালে জরুরি সেবার তথ্য দেখুন</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="bg-ink-900 relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-white shadow-sm sm:p-8">
              <div
                aria-hidden="true"
                className="bg-brand-500/20 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl"
              />
              <div className="from-brand-400 via-brand-500 to-brand-600 absolute inset-x-0 top-0 h-1 bg-gradient-to-r" />

              <div className="relative">
                <div className="flex items-start gap-3.5">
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
                    <p className="text-xs font-semibold tracking-wide text-amber-300">
                      গুরুত্বপূর্ণ নির্দেশনা
                    </p>
                    <h3 className="mt-0.5 text-xl font-extrabold">
                      সতর্ক ও অবগত থাকুন
                    </h3>
                  </div>
                </div>

                <ul className="relative mt-5 space-y-3">
                  {notices.map(([title, body], index) => (
                    <li
                      key={title}
                      className="flex items-start gap-3.5 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10"
                    >
                      <span className="bg-brand-500/20 text-brand-300 ring-brand-400/30 grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">{title}</p>
                        <p className="text-ink-300 mt-1 text-sm leading-relaxed">
                          {body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 border-t border-white/10 pt-4">
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link text-brand-300 hover:text-brand-200 focus-visible:ring-brand-300 mt-6 inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:outline-none"
                >
                  অফিসিয়াল পোর্টালে আবেদন করুন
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
