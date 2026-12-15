import { useState } from "react";
import { Link } from "react-router";
import { OFFICIAL } from "../landing/constants";
import {
  BoltFastIcon,
  BuildingIcon,
  CardIcon,
  DocumentIcon,
  PassportCollectIcon,
  SearchIcon,
} from "../landing/icons";

const filters = [
  { id: "all", label: "সব সেবা" },
  { id: "epassport", label: "ই-পাসপোর্ট" },
  { id: "mrp", label: "এমআরপি" },
  { id: "fees", label: "ফি ও পেমেন্ট" },
  { id: "tracking", label: "আবেদনের অগ্রগতি" },
];

const services = [
  {
    id: "epassport",
    category: "epassport",
    title: "ই-পাসপোর্ট সেবা",
    subtitle: "নতুন আবেদন ও নবায়ন",
    description:
      "৫ বা ১০ বছর মেয়াদি বায়োমেট্রিক ই-পাসপোর্টের জন্য নতুন আবেদন বা নবায়ন করুন।",
    action: "আবেদন করুন",
    href: OFFICIAL,
    icon: PassportCollectIcon,
  },
  {
    id: "mrp",
    category: "mrp",
    title: "মেশিন-রিডেবল পাসপোর্ট (এমআরপি)",
    subtitle: "পুনঃইস্যু, সংশোধন ও নবায়ন",
    description:
      "এমআরপি পাসপোর্টধারীদের জন্য পুনঃইস্যু, তথ্য সংশোধন ও নবায়ন সেবা।",
    action: "বিস্তারিত জানুন",
    to: "/instructions",
    icon: DocumentIcon,
  },
  {
    id: "urgent",
    category: "epassport",
    title: "জরুরি ও এক্সপ্রেস ডেলিভারি",
    subtitle: "জরুরি ও অতি জরুরি পাসপোর্ট সেবা",
    description:
      "চিকিৎসা, শিক্ষা বা সরকারি কাজে জরুরি ভ্রমণের জন্য দ্রুত পাসপোর্ট প্রক্রিয়াকরণ ও ডেলিভারির তথ্য।",
    action: "যোগ্যতা যাচাই করুন",
    to: "/urgent",
    icon: BoltFastIcon,
  },
  {
    id: "tracking",
    category: "tracking",
    title: "আবেদনের অগ্রগতি",
    subtitle: "আবেদনের অবস্থা জানুন",
    description:
      "এনরোলমেন্ট আইডি ব্যবহার করে পাসপোর্ট আবেদনের বর্তমান অবস্থা দেখুন।",
    action: "অবস্থা দেখুন",
    to: "/status",
    icon: SearchIcon,
  },
  {
    id: "fees",
    category: "fees",
    title: "পাসপোর্ট ফি হিসাব ও পরিশোধ",
    subtitle: "পাতা, মেয়াদ ও সেবার ধরন অনুযায়ী",
    description:
      "পাসপোর্টের পৃষ্ঠা, মেয়াদ ও জরুরি সেবা অনুযায়ী ফি হিসাব করে নিরাপদে অনলাইনে পরিশোধ করুন।",
    action: "ফি হিসাব করুন",
    to: "/fees",
    icon: CardIcon,
  },
  {
    id: "official",
    category: "mrp",
    title: "কূটনৈতিক ও সরকারি পাসপোর্ট",
    subtitle: "বিশেষ আবেদন পদ্ধতি",
    description:
      "সরকারি কর্মকর্তা, কূটনীতিক ও প্রতিনিধিদলের সদস্যদের জন্য বিশেষ আবেদন নির্দেশনা।",
    action: "নির্দেশিকা দেখুন",
    to: "/instructions",
    icon: BuildingIcon,
  },
];

function ServiceDestination({ href, to, children, className }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  const actionClassName =
    "inline-flex items-center gap-1 text-sm font-semibold text-emerald-900 transition hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

  return (
    <article className="flex min-h-[210px] flex-col rounded-xl border border-slate-300/80 bg-white/95 p-4 shadow-md shadow-slate-900/10 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-emerald-900/15 bg-emerald-50 text-emerald-900">
          <Icon className="h-7 w-7" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base leading-snug font-bold text-slate-900">
            {service.title}
          </h2>
          <p className="mt-0.5 text-sm font-semibold text-slate-800">
            {service.subtitle}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-800">
        {service.description}
      </p>

      <div className="mt-auto flex items-center justify-end gap-3 pt-4">
        <ServiceDestination
          href={service.href}
          to={service.to}
          className={actionClassName}
        >
          {service.action}
          <ArrowIcon />
        </ServiceDestination>
      </div>
    </article>
  );
}

export default function Services() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredServices = services.filter((service) => {
    const matchesFilter =
      activeFilter === "all" || service.category === activeFilter;
    const searchableText = [
      service.title,
      service.subtitle,
      service.description,
      service.action,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesFilter && searchableText.includes(normalizedQuery);
  });

  return (
    <main className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.08),_transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:py-10">
        <header className="relative isolate overflow-hidden rounded-xl border border-white/80 bg-emerald-50/60">
          <img
            src="/images/home-hero-bangladesh.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/45 via-white/90 to-white/45" />
          <div className="relative px-5 py-7 text-center sm:px-8 sm:py-8">
            <span className="inline-flex rounded-full border border-emerald-900/10 bg-emerald-100/80 px-3 py-1 text-xs font-bold tracking-wide text-emerald-900">
              সেবাসমূহ
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              পাসপোর্ট ও ইমিগ্রেশন সেবাসমূহ
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700 sm:text-base">
              আপনার সুবিধার্থে অনলাইন ও সরাসরি সেবাগুলো এক জায়গায়।
            </p>
          </div>
        </header>

        <section aria-label="সেবা খুঁজুন" className="mt-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">সেবা খুঁজুন</span>
              <SearchIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="সেবা খুঁজুন..."
                className="h-10 w-full rounded-lg border border-slate-300 bg-white/90 py-2 pr-3 pl-10 text-sm text-slate-900 shadow-sm transition outline-none placeholder:text-slate-500 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
            </label>

            <div className="flex flex-wrap gap-2" aria-label="সেবার ধরন">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`cursor-pointer rounded-full border px-3 py-2 text-xs font-medium whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-sm ${
                      isActive
                        ? "border-emerald-800 bg-emerald-800 text-white"
                        : "border-slate-300 bg-white/80 text-slate-800 hover:border-emerald-700 hover:bg-emerald-50"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-label="উপলভ্য সেবাসমূহ" className="mt-4">
          {filteredServices.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white/90 px-5 py-12 text-center">
              <p className="font-semibold text-slate-800">
                কোনো সেবা পাওয়া যায়নি
              </p>
              <p className="mt-1 text-sm text-slate-500">
                অন্য কিছু লিখে বা সেবার ধরন বদলে আবার খুঁজুন।
              </p>
            </div>
          )}
        </section>

        <aside className="mt-5 flex flex-col gap-2 rounded-xl border border-amber-300/70 bg-amber-50/90 p-4 shadow-sm sm:flex-row sm:items-center">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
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
              <path d="M12 3 2.8 19a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2L12 3z" />
              <path d="M12 9v4M12 17h.01" />
            </svg>
          </span>
          <div className="text-sm text-slate-800">
            <p className="font-semibold">
              সহায়তা পেতে ২৪/৭ হেল্পলাইন{" "}
              <a
                href="tel:16445"
                className="font-extrabold underline decoration-amber-500 underline-offset-2"
              >
                ১৬৪৪৫
              </a>{" "}
              নম্বরে কল করুন অথবা নিকটস্থ আঞ্চলিক পাসপোর্ট অফিসে যোগাযোগ করুন।
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
