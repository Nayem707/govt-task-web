import { steps } from "../constants";
import HowItWorksCta from "./SuperExpressdelivery.jsx";

const stepIllustrations = [
  // Step 01: Check Availability (Passport Office + Map Pin + Clock)
  function StepOneArt() {
    return (
      <svg
        viewBox="0 0 110 76"
        className="h-16 w-24 sm:h-20 sm:w-28"
        fill="none"
      >
        {/* Office Building */}
        <rect
          x="18"
          y="34"
          width="74"
          height="36"
          rx="3"
          fill="#E6F4F1"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <rect
          x="34"
          y="24"
          width="42"
          height="46"
          rx="2"
          fill="#FFFFFF"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <rect
          x="46"
          y="52"
          width="18"
          height="18"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <line
          x1="55"
          y1="52"
          x2="55"
          y2="70"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        {/* Windows */}
        <rect
          x="40"
          y="32"
          width="7"
          height="7"
          rx="1"
          fill="#6EE7B7"
          stroke="#0F4C3A"
          strokeWidth="1.5"
        />
        <rect
          x="51.5"
          y="32"
          width="7"
          height="7"
          rx="1"
          fill="#6EE7B7"
          stroke="#0F4C3A"
          strokeWidth="1.5"
        />
        <rect
          x="63"
          y="32"
          width="7"
          height="7"
          rx="1"
          fill="#6EE7B7"
          stroke="#0F4C3A"
          strokeWidth="1.5"
        />
        <rect
          x="23"
          y="42"
          width="6"
          height="7"
          rx="1"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.4"
        />
        <rect
          x="23"
          y="53"
          width="6"
          height="7"
          rx="1"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.4"
        />
        <rect
          x="81"
          y="42"
          width="6"
          height="7"
          rx="1"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.4"
        />
        <rect
          x="81"
          y="53"
          width="6"
          height="7"
          rx="1"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.4"
        />
        {/* Map Pin */}
        <path
          d="M55 4C49.5 4 45 8.4 45 13.8C45 20.5 55 28 55 28C55 28 65 20.5 65 13.8C65 8.4 60.5 4 55 4Z"
          fill="#10B981"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <circle cx="55" cy="13.5" r="3.5" fill="#FFFFFF" />
        {/* Clock Badge */}
        <circle
          cx="88"
          cy="16"
          r="10"
          fill="#FFFFFF"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <path
          d="M88 11V16L91.5 18"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="70"
          x2="100"
          y2="70"
          stroke="#0F4C3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  },

  // Step 02: Apply Online (Laptop + Application Form)
  function StepTwoArt() {
    return (
      <svg
        viewBox="0 0 110 76"
        className="h-16 w-24 sm:h-20 sm:w-28"
        fill="none"
      >
        {/* Laptop Screen */}
        <rect x="16" y="16" width="62" height="42" rx="4" fill="#0F4C3A" />
        <rect x="20" y="20" width="54" height="34" rx="2" fill="#FFFFFF" />
        <rect x="20" y="20" width="54" height="7" fill="#D1FAE5" />
        <circle cx="24" cy="23.5" r="1.2" fill="#059669" />
        <circle cx="28" cy="23.5" r="1.2" fill="#059669" />
        <rect
          x="25"
          y="32"
          width="12"
          height="14"
          rx="2"
          fill="#A7F3D0"
          stroke="#0F4C3A"
          strokeWidth="1.4"
        />
        <line
          x1="41"
          y1="34"
          x2="62"
          y2="34"
          stroke="#0F4C3A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="41"
          y1="39"
          x2="58"
          y2="39"
          stroke="#6EE7B7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="41" y="44" width="16" height="5" rx="2.5" fill="#10B981" />
        {/* Laptop Base */}
        <path
          d="M10 58H84L80 65H14L10 58Z"
          fill="#CBD5E1"
          stroke="#0F4C3A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Floating Form Document */}
        <rect
          x="66"
          y="10"
          width="28"
          height="36"
          rx="3"
          fill="#FFFFFF"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <line
          x1="72"
          y1="18"
          x2="88"
          y2="18"
          stroke="#0F4C3A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="72"
          y1="24"
          x2="86"
          y2="24"
          stroke="#94A3B8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="72"
          y1="30"
          x2="82"
          y2="30"
          stroke="#94A3B8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx="88"
          cy="40"
          r="7"
          fill="#10B981"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <path
          d="M85 40L87 42L91.5 37.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  },

  // Step 03: Pay Passport Fees (Card + Contactless + Receipt)
  function StepThreeArt() {
    return (
      <svg
        viewBox="0 0 110 76"
        className="h-16 w-24 sm:h-20 sm:w-28"
        fill="none"
      >
        {/* Receipt */}
        <path
          d="M58 10H88V64L83 60L78 64L73 60L68 64L63 60L58 64V10Z"
          fill="#FFFFFF"
          stroke="#0F4C3A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text
          x="67"
          y="32"
          fill="#059669"
          fontSize="14"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          ৳
        </text>
        <line
          x1="65"
          y1="41"
          x2="81"
          y2="41"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="65"
          y1="47"
          x2="77"
          y2="47"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Payment Card */}
        <rect
          x="14"
          y="34"
          width="44"
          height="28"
          rx="4"
          fill="#0F766E"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <rect x="14" y="40" width="44" height="6" fill="#0F4C3A" />
        <rect x="20" y="51" width="10" height="6" rx="1.5" fill="#FDE68A" />
        <line
          x1="34"
          y1="54"
          x2="50"
          y2="54"
          stroke="#A7F3D0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Contactless Waves */}
        <path
          d="M32 25C36 22 41 22 45 25"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M29 20C35 15.5 42 15.5 48 20"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Verified Badge */}
        <circle
          cx="88"
          cy="16"
          r="8"
          fill="#10B981"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <path
          d="M84.5 16L87 18.5L91.5 13.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  },

  // Step 04: Biometric Enrolment (Fingerprint Scanner + Camera + Checklist)
  function StepFourArt() {
    return (
      <svg
        viewBox="0 0 110 76"
        className="h-16 w-24 sm:h-20 sm:w-28"
        fill="none"
      >
        {/* Scanner Frame */}
        <path
          d="M26 18H18V26"
          stroke="#0F4C3A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 18H60V26"
          stroke="#0F4C3A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 58H18V50"
          stroke="#0F4C3A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 58H60V50"
          stroke="#0F4C3A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Fingerprint Arcs */}
        <path
          d="M31 46C31 36 34 27 39 27C44 27 47 36 47 46"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M35 48C35 39 36.8 32 39 32C41.2 32 43 39 43 48"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="39"
          y1="37"
          x2="39"
          y2="50"
          stroke="#0F4C3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="38"
          x2="63"
          y2="38"
          stroke="#10B981"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Camera */}
        <rect
          x="68"
          y="12"
          width="28"
          height="20"
          rx="3.5"
          fill="#475569"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <circle
          cx="82"
          cy="22"
          r="5.5"
          fill="#E2E8F0"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <circle cx="82" cy="22" r="2.2" fill="#0F4C3A" />
        {/* Document Checklist */}
        <rect
          x="70"
          y="38"
          width="24"
          height="28"
          rx="3"
          fill="#FFFFFF"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <path
          d="M74 45L76 47L79 43.5"
          stroke="#10B981"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="45"
          x2="90"
          y2="45"
          stroke="#0F4C3A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M74 52L76 54L79 50.5"
          stroke="#10B981"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="52"
          x2="90"
          y2="52"
          stroke="#0F4C3A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M74 59L76 61L79 57.5"
          stroke="#10B981"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="82"
          y1="59"
          x2="90"
          y2="59"
          stroke="#0F4C3A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  },

  // Step 05: Collect e-Passport (Counter + Hand Holding Green Passport)
  function StepFiveArt() {
    return (
      <svg
        viewBox="0 0 110 76"
        className="h-16 w-24 sm:h-20 sm:w-28"
        fill="none"
      >
        {/* Counter Window */}
        <rect
          x="44"
          y="14"
          width="44"
          height="36"
          rx="3"
          fill="#E6F4F1"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <rect
          x="36"
          y="50"
          width="60"
          height="7"
          rx="2"
          fill="#CBD5E1"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <line
          x1="42"
          y1="57"
          x2="42"
          y2="68"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        <line
          x1="90"
          y1="57"
          x2="90"
          y2="68"
          stroke="#0F4C3A"
          strokeWidth="2"
        />
        {/* Green e-Passport Booklet */}
        <g transform="rotate(-12 46 42)">
          <rect
            x="34"
            y="24"
            width="24"
            height="34"
            rx="3"
            fill="#065F46"
            stroke="#0F4C3A"
            strokeWidth="2"
          />
          <circle cx="46" cy="40" r="5" stroke="#FBBF24" strokeWidth="1.5" />
          <line
            x1="40"
            y1="30"
            x2="52"
            y2="30"
            stroke="#FBBF24"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
        {/* Hand */}
        <path
          d="M14 58L28 48C31 46 35 47 36 50C37 53 34 56 31 58L20 66L14 58Z"
          fill="#FDBA74"
          stroke="#0F4C3A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Ready Check Badge */}
        <circle
          cx="84"
          cy="18"
          r="8"
          fill="#10B981"
          stroke="#0F4C3A"
          strokeWidth="1.8"
        />
        <path
          d="M80.5 18L83 20.5L87.5 15.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  },
];

export default function HowItWorksSection({ showHeader = true }) {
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

<<<<<<< HEAD
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
        {/* Hero header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 backdrop-blur">
=======
      <div
        className={`relative mx-auto max-w-7xl px-4 pb-20 sm:pb-20 ${
          showHeader ? "pt-20 sm:pt-20" : "pt-0"
        }`}
      >
        {showHeader ? (
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="border-brand-700/15 text-brand-700 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
        ) : null}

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

<<<<<<< HEAD
        {/* Timeline */}
        <ol className="relative mx-auto mt-16 max-w-6xl">
          {/* Animated connector */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] top-3 bottom-3 hidden w-0.5 rounded-full bg-gradient-to-b from-brand-500 via-brand-300 to-transparent sm:block"
          >
            <span className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-brand-600 shadow-[0_0_0_4px] shadow-brand-500/20" />
          </div>

=======
        {/* Vertical Step Cards Flow */}
        <ol className="mx-auto max-w-4xl">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const Illustration =
              stepIllustrations[index] || stepIllustrations[0];

            return (
              <li key={step.title} className="flex flex-col items-center">
                <div className="relative flex w-full items-center">
                  {/* Left Pill Badge (01 - 05) */}
                  <span className="z-10 -mr-3.5 flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white shadow-sm ring-2 ring-amber-100 sm:-mr-4 sm:h-10 sm:w-10">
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
<<<<<<< HEAD

        {/* CTA — split panel */}
        <div className="mx-auto mt-16 max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-green-100 p-1 shadow-2xl shadow-gray-800/20">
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
=======
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
      </div>
    </section>
  );
}
