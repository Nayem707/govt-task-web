import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { steps } from "../constants";
import FadeIn from "./FadeIn.jsx";
import stepIllustrations from "./HowItWorksIllustrations.jsx";

export default function HowItWorksSection({ showHeader = true }) {
  return (
    <section
      id="how"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.08),_transparent_45%)]" />

      <div
        className={`relative mx-auto max-w-7xl px-4 pb-20 sm:pb-20 ${
          showHeader ? "pt-20 sm:pt-20" : "pt-0"
        }`}
      >
        {showHeader ? (
          <FadeIn className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="border-brand-700/15 text-brand-700 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="bg-brand-500 absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                <span className="bg-brand-600 relative inline-flex h-1.5 w-1.5 rounded-full" />
              </span>
              কার্যপ্রণালী
            </span>

            <h2 className="text-ink-900 mt-5 w-full text-4xl leading-[1.15] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              আপনার{" "}
              <span className="whitespace-nowrap">
                <span className="bg-gradient-to-r from-emerald-700 via-teal-600 to-teal-800 bg-clip-text text-transparent">
                  ই-পাসপোর্ট
                </span>
              </span>{" "}
              পাওয়ার পাঁচটি ধাপ
            </h2>

            <p className="text-ink-600 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty">
              আবেদন থেকে শুরু করে পাসপোর্ট সংগ্রহ পর্যন্ত সবকিছু—সহজ, দ্রুত ও নিরাপদ।
              নিচের ধাপগুলো অনুসরণ করুন এবং খুব সহজেই কাজটি সম্পন্ন করুন।
            </p>
          </FadeIn>
        ) : null}

        {/* Top Passport Graphic + Dashed Connector */}
        <FadeIn
          className="mx-auto mt-12 flex max-w-2xl flex-col items-center"
          delay={0.08}
        >
          <img
            src="/images/bd-epassport.webp"
            width={512}
            height={683}
            alt="বাংলাদেশ ই-পাসপোর্টের কভার"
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
        </FadeIn>

        {/* Vertical Step Cards Flow */}
        <ol className="mx-auto max-w-2xl">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const Illustration =
              stepIllustrations[index] || stepIllustrations[0];

            return (
              <li key={step.title} className="flex flex-col items-center">
                <FadeIn
                  className="flex w-full flex-col items-center"
                  delay={index * 0.08}
                >
                  <div className="relative flex w-full items-center">
                    {/* Left Pill Badge (01 - 05) */}
                    <span className="z-10 -mr-3.5 flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white shadow-sm ring-4 ring-white sm:-mr-4 sm:h-10 sm:w-10">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Card Body */}
                    <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-emerald-800/20 bg-white/95 py-4 pr-4 pl-7 shadow-xs transition-colors hover:border-emerald-700/60 sm:gap-6 sm:py-5 sm:pr-6 sm:pl-9">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold tracking-tight text-emerald-800 sm:text-lg">
                            {step.title}
                          </h3>
                          {isLast && (
                            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                              চূড়ান্ত ধাপ
                            </span>
                          )}
                        </div>
                        <p className="text-ink-600 mt-1 text-sm leading-relaxed text-pretty">
                          {step.body}
                        </p>
                      </div>

                      {/* Right Custom Vector Illustration */}
                      <div aria-hidden="true" className="shrink-0">
                        <Illustration />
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
                      <ChevronDownIcon className="h-2 w-3" aria-hidden="true" />
                      <span className="h-3.5 w-0.5 border-l-2 border-dashed border-emerald-700/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-800" />
                    </div>
                  )}
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
