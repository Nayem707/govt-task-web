import { Link } from "react-router";
import {
  BoltIcon,
  BookOpenIcon,
  ChevronRightIcon,
  CreditCardIcon,
  MagnifyingGlassIcon,
  QueueListIcon,
} from "@heroicons/react/24/outline";
import FadeIn from "./FadeIn.jsx";

const services = [
  {
    title: "ই-পাসপোর্টের ৫টি ধাপ",
    body: "আবেদনের সব ধাপ সম্পর্কে বিস্তারিত তথ্য",
    to: "/steps",
    icon: QueueListIcon,
    tone: "bg-amber-100 text-sky-700",
  },
  {
    title: "জরুরি আবেদন",
    body: "দ্রুত পাসপোর্ট প্রয়োজন?",
    to: "/urgent",
    icon: BoltIcon,
    tone: "bg-amber-100 text-sky-700",
  },
  {
    title: "নির্দেশাবলী",
    body: "আবেদনের আগে একবার দেখে নিন",
    to: "/instructions",
    icon: BookOpenIcon,
    tone: "bg-sky-100 text-sky-700",
  },
  {
    title: "পাসপোর্ট ফি",
    body: "পেমেন্ট সংক্রান্ত তথ্য ও মাধ্যমসমূহ",
    to: "/fees",
    icon: CreditCardIcon,
    tone: "bg-green-100 text-sky-700",
  },
  {
    title: "স্ট্যাটাস চেক করুন",
    body: "আবেদনের অগ্রগতি ও ডেলিভারি ট্র্যাক করুন",
    to: "/status",
    icon: MagnifyingGlassIcon,
    tone: "bg-green-100 text-sky-700",
  },
];

function ServiceRow({ title, body, to, icon: Icon, tone, delay }) {
  return (
    <li>
      <FadeIn delay={delay}>
        <Link
          to={to}
          className="group border-ink-100 hover:border-brand-300 hover:bg-brand-50/60 flex min-h-[4.75rem] items-center gap-4 rounded-2xl border bg-white p-4 transition hover:shadow-sm sm:p-5"
        >
          <span
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl p-2 ${tone}`}
          >
            <Icon />
          </span>
          <span className="min-w-0 flex-1">
            <span className="text-ink-900 block font-semibold">{title}</span>
            <span className="text-ink-500 mt-0.5 block text-sm">{body}</span>
          </span>
          <ChevronRightIcon
            className="text-ink-300 group-hover:text-brand-700 h-5 w-5 shrink-0 transition group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </FadeIn>
    </li>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="bg-ink-100/40 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <FadeIn className="max-w-2xl">
          <span className="border-brand-200 text-brand-700 inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1 text-xs font-semibold tracking-wide shadow-sm">
            <CreditCardIcon
              className="text-brand-600 h-3.5 w-3.5"
              aria-hidden="true"
            />
            সেবাসমূহ
          </span>
          <h2 className="text-ink-900 mt-2 text-3xl font-extrabold tracking-tight">
            আপনার প্রয়োজনীয় সেবা বেছে নিন
          </h2>
          <p className="text-ink-500 mt-3">
            আবেদন শুরু করতে, ধাপগুলো জানতে, ফি যাচাই করতে এবং অফিস সংক্রান্ত নির্দেশনা
            পেতে দ্রুত লিংক।
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <FadeIn className="lg:col-span-5" delay={0.08}>
            <div className="ring-offset-brand-50 relative h-full min-h-[280px] overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-amber-50 ring-4 ring-white ring-offset-2 sm:min-h-[340px] lg:min-h-[420px]">
              <img
                src="/images/passports.webp"
                width={800}
                height={518}
                alt="বাংলাদেশের পাসপোর্টের প্রচ্ছদ"
                className="absolute inset-0 h-full w-full object-contain p-6 drop-shadow-[0_20px_20px_rgba(15,23,42,0.2)] sm:p-10"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          </FadeIn>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {services.map((service, index) => (
              <ServiceRow
                key={service.title}
                delay={0.12 + index * 0.06}
                {...service}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
