import Button from "../../../../components/ui/Button.jsx";
import { OFFICIAL } from "../constants";
import FadeIn from "./FadeIn.jsx";

const processSteps = [
  {
    title: "Eligibility & Fees",
    subtitle: "যোগ্যতা যাচাই ও ফি",
    icon: (
      <>
        <path d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Fill Online Application",
    subtitle: "অনলাইনে আবেদন পূরণ",
    icon: (
      <>
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    ),
  },
  {
    title: "Make Payment",
    subtitle: "পাসপোর্ট ফি প্রদান",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h3" />
      </>
    ),
  },
  {
    title: "Biometric Enrollment",
    subtitle: "বায়োমেট্রিক তথ্য প্রদান",
    icon: (
      <>
        <path d="M12 11a2 2 0 0 0-2 2v3M12 7a6 6 0 0 0-6 6v2M12 3a10 10 0 0 0-10 10v1M12 11a2 2 0 0 1 2 2v5M12 7a6 6 0 0 1 6 6v3M12 3a10 10 0 0 1 10 10v1" />
      </>
    ),
  },
  {
    title: "Status & Delivery",
    subtitle: "স্ট্যাটাস ও পাসপোর্ট সংগ্রহ",
    icon: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 21v-8.8M8 5.3l8 4.5" />
      </>
    ),
  },
];

export default function HeroSection() {
  return (
    <section className="text-ink-900 relative isolate overflow-hidden bg-[#f7f8f1]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/home-hero-bangladesh.jpeg"
          alt=""
          className="absolute inset-x-0 bottom-0 h-auto w-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_28%)] select-none"
          draggable={false}
        />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:gap-16 lg:py-20">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white bg-emerald-100/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-800 backdrop-blur-sm">
            <img
              src="/images/logo-left-sm.png"
              alt=""
              className="h-5 w-5 object-contain"
            />
            বাংলাদেশ সরকার <span className="text-emerald-900">•</span> Official
            e-Passport Portal
          </span>
          <h1 className="mt-5 leading-tight font-extrabold tracking-tight">
            <span className="block text-3xl text-emerald-900 sm:text-4xl lg:text-[2.7rem]">
              বাংলাদেশ ই-পাসপোর্ট
            </span>
            <span className="mt-1 block text-3xl text-emerald-900 sm:text-4xl lg:text-[2.7rem]">
              Bangladesh e-Passport Portal
            </span>
          </h1>

          <p className="text-ink-700 mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
            Apply for Machine Readable and e-Passport online. Fast, secure, and
            hassle-free processing for citizens at home and abroad.
          </p>
          <p className="text-ink-700 mt-2 max-w-xl text-sm leading-relaxed sm:text-base">
            সহজ ও নিরাপদ উপায়ে অনলাইনে পাসপোর্টের আবেদন, নবায়ন এবং স্ট্যাটাস ট্র্যাক
            করুন।
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <svg
                className="h-5 w-5 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm8 1.5V8h3.5M8 12h8M8 15h8M8 18h5" />
              </svg>
              আবেদন করুন / Apply Now
              <span className="sr-only">
                (opens official portal in a new tab)
              </span>
            </Button>
            <Button
              to="/status"
              variant="outline"
              size="compact"
              className="w-full sm:w-auto"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4M8 11h6M11 8v6" />
              </svg>
              স্ট্যাটাস চেক করুন / Check Status
            </Button>
          </div>
        </FadeIn>

        <FadeIn
          className="w-full max-w-md justify-self-end rounded-2xl border border-white/80 bg-white/70 shadow-xl shadow-emerald-950/10 backdrop-blur-xl"
          delay={0.12}
        >
          <div className="flex items-center gap-3 border-b border-emerald-900/10 px-5 py-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
            </span>
            <h2 className="text-sm font-bold sm:text-base">
              Passport Application Process{" "}
              <span className="text-ink-500 font-normal">/ আবেদন প্রক্রিয়া</span>
            </h2>
          </div>

          <div className="grid gap-3 px-5 py-2 sm:grid-cols-[minmax(0,1.15fr)_minmax(120px,0.85fr)] sm:gap-2">
            <ol className="min-w-0 py-2">
              {processSteps.map(({ title, subtitle, icon }, index) => (
                <li key={title} className="relative flex gap-3 py-2.5">
                  {index < processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-11 bottom-0 left-4 w-px bg-emerald-900/15"
                    />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100/90 text-emerald-800">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {icon}
                    </svg>
                  </span>
                  <span className="pt-0.5">
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="text-ink-500 block text-xs">
                      {subtitle}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="">
              <img
                src="/images/bd-epassport.png"
                alt="Green Bangladesh e-Passport cover"
                className=""
                draggable={false}
              />
            </div>
          </div>
          {/* 
          <div className="mx-5 mb-5 flex items-center justify-between overflow-hidden rounded-xl border border-emerald-900/10 bg-gradient-to-r from-emerald-50 via-white to-amber-50 pl-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-emerald-950">
                Bangladesh e-Passport
              </p>
              <p className="text-ink-500 mt-1 text-xs">বাংলাদেশ ই-পাসপোর্ট</p>
            </div>
            <img
              src="/images/passports.png"
              alt="Bangladesh passport covers"
              width={1228}
              height={1024}
              className="h-20 w-32 shrink-0 object-contain drop-shadow-md"
              draggable={false}
            />
          </div> */}
        </FadeIn>
      </div>
    </section>
  );
}
