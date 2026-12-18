import {
  CheckCircleIcon,
  CreditCardIcon,
  CubeIcon,
  DocumentTextIcon,
  FingerPrintIcon,
  MagnifyingGlassPlusIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { DocumentTextIcon as DocumentTextSolidIcon } from "@heroicons/react/24/solid";
import Button from "../../../../components/ui/Button.jsx";
import FadeIn from "./FadeIn.jsx";

const processSteps = [
  {
    title: "যোগ্যতা ও ফি",
    subtitle: "আবেদনের ধরন ও প্রযোজ্য ফি জেনে নিন",
    icon: ShieldCheckIcon,
  },
  {
    title: "অনলাইনে আবেদন পূরণ",
    subtitle: "তথ্য দিয়ে ফর্ম পূরণ করে জমা দিন",
    icon: DocumentTextIcon,
  },
  {
    title: "ফি পরিশোধ",
    subtitle: "নির্ধারিত পদ্ধতিতে ফি জমা দিন",
    icon: CreditCardIcon,
  },
  {
    title: "বায়োমেট্রিক তথ্য প্রদান",
    subtitle: "ছবি ও আঙুলের ছাপ দিন",
    icon: FingerPrintIcon,
  },
  {
    title: "আবেদনের অবস্থা ও পাসপোর্ট সংগ্রহ",
    subtitle: "আবেদনের অগ্রগতি দেখুন, প্রস্তুত হলে সংগ্রহ করুন",
    icon: CubeIcon,
  },
];

export default function HeroSection() {
  return (
    <section className="text-ink-900 relative isolate overflow-hidden bg-[#f7f8f1]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/home-hero-bangladesh.webp"
          alt=""
          width={1600}
          height={375}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-x-0 bottom-0 h-auto w-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_28%)] select-none"
          draggable={false}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent"
      />
      <div className="relative z-10 mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.1fr)_minmax(400px,0.9fr)] lg:gap-16 lg:py-20">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white bg-emerald-100/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-800 backdrop-blur-sm">
            <img
              src="/images/logo-left-sm.png"
              alt=""
              className="h-5 w-5 object-contain"
            />
            বাংলাদেশ সরকার <span className="text-emerald-900">•</span> সরকারি
            ই-পাসপোর্ট পোর্টাল
          </span>
          <h1 className="mt-5 leading-tight font-extrabold tracking-tight">
            <span className="block text-3xl text-emerald-900 sm:text-4xl lg:text-[2.7rem]">
              বাংলাদেশ ই-পাসপোর্ট পোর্টাল
            </span>
          </h1>

          <p className="text-ink-700 mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
            নতুন ই-পাসপোর্টের আবেদন, পুনঃইস্যু এবং আবেদনের অবস্থা জানুন—সবকিছু
            অনলাইনে সহজে ও নিরাপদে করুন।
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              to="/login"
              className="w-full sm:w-auto"
            >
              <DocumentTextSolidIcon
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              আবেদন করুন
              <span className="sr-only">
                (লগ ইন পেজ খুলবে)
              </span>
            </Button>
            <Button
              to="/status"
              variant="outline"
              size="compact"
              className="w-full sm:w-auto"
            >
              <MagnifyingGlassPlusIcon
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              আবেদনের অবস্থা দেখুন
            </Button>
          </div>
        </FadeIn>

        <FadeIn
          className="w-full max-w-lg justify-self-end rounded-2xl border border-white/80 bg-white/70 shadow-xl shadow-emerald-950/10 backdrop-blur-xl"
          delay={0.12}
        >
          <div className="flex items-center gap-3 border-b border-emerald-900/10 px-5 py-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800">
              <CheckCircleIcon
                className="h-5 w-5"
                aria-hidden="true"
              />
            </span>
            <h2 className="text-sm font-bold sm:text-base">
              পাসপোর্ট আবেদনের প্রক্রিয়া
            </h2>
          </div>

          <div className="grid gap-3 px-5 py-2 sm:grid-cols-[minmax(0,1.15fr)_minmax(120px,0.85fr)] sm:gap-2">
            <ol className="min-w-0 py-2">
              {processSteps.map(({ title, subtitle, icon: Icon }, index) => (
                <li key={title} className="relative flex gap-3 py-2.5">
                  {index < processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-11 bottom-0 left-4 w-px bg-emerald-900/15"
                    />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100/90 text-emerald-800">
                    <Icon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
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
                src="/images/bd-epassport.webp"
                width={512}
                height={683}
                decoding="async"
                alt="সবুজ রঙের বাংলাদেশ ই-পাসপোর্টের প্রচ্ছদ"
                className=""
                draggable={false}
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
