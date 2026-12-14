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
  { id: "all", label: "All / সকল" },
  { id: "epassport", label: "E-Passport / ই-পাসপোর্ট" },
  { id: "mrp", label: "MRP / এমআরপি" },
  { id: "fees", label: "Fees & Payment / ফি ও পেমেন্ট" },
  { id: "tracking", label: "Tracking / ট্র্যাকিং" },
];

const services = [
  {
    id: "epassport",
    category: "epassport",
    title: "E-Passport Application",
    subtitle: "ই-পাসপোর্ট আবেদন",
    description:
      "Apply for a new or renewal biometric e-Passport with 5 or 10 years validity.",
    descriptionBn: "৫ বা ১০ বছর মেয়াদি নতুন ই-পাসপোর্ট বা নবায়নের আবেদন।",
    action: "Apply Now",
    actionBn: "আবেদন করুন",
    href: OFFICIAL,
    icon: PassportCollectIcon,
  },
  {
    id: "mrp",
    category: "mrp",
    title: "Machine Readable Passport (MRP)",
    subtitle: "এমআরপি (MRP) সেবা",
    description: "Reissue, correction, and renewal services for MRP holders.",
    descriptionBn: "এমআরপি পাসপোর্ট রি-ইস্যু, সংশোধন ও নবায়ন সংক্রান্ত সেবা।",
    action: "Reissue / Details",
    actionBn: "বিস্তারিত জানুন",
    to: "/instructions",
    icon: DocumentIcon,
  },
  {
    id: "urgent",
    category: "epassport",
    title: "Urgent & Express Delivery",
    subtitle: "জরুরি ও অতি জরুরি পাসপোর্ট সেবা",
    description:
      "Super-express processing for emergency medical, educational, or official travel.",
    descriptionBn: "জরুরি প্রয়োজনে দ্রুত সময়ে পাসপোর্ট প্রক্রিয়া ও ডেলিভারি সেবা।",
    action: "Check Eligibility",
    actionBn: "যাচাই করুন",
    to: "/urgent",
    icon: BoltFastIcon,
  },
  {
    id: "tracking",
    category: "tracking",
    title: "Application Tracking",
    subtitle: "আবেদন ট্র্যাক করুন",
    description:
      "Check the live status of your passport application using your Enrolment ID.",
    descriptionBn: "এনরোলমেন্ট আইডি দিয়ে আপনার পাসপোর্টের বর্তমান অবস্থা জানুন।",
    action: "Track Status",
    actionBn: "ট্র্যাকিং করুন",
    to: "/status",
    icon: SearchIcon,
  },
  {
    id: "fees",
    category: "fees",
    title: "Fee Calculator & Payment",
    subtitle: "পাসপোর্ট ফি ও পেমেন্ট",
    description:
      "Calculate passport fees based on pages, validity, urgency, and pay online securely.",
    descriptionBn:
      "পাতা ও মেয়াদ অনুযায়ী ফি হিসাব করুন এবং নিরাপদে অনলাইনে পরিশোধ করুন।",
    action: "Calculate Fees",
    actionBn: "ফি হিসাব করুন",
    to: "/fees",
    icon: CardIcon,
  },
  {
    id: "official",
    category: "mrp",
    title: "Diplomatic & Official Passports",
    subtitle: "কূটনৈতিক ও সরকারি পাসপোর্ট",
    description:
      "Special application procedures for government officials, diplomats, and delegation members.",
    descriptionBn: "সরকারি কর্মকর্তা ও কূটনীতিকদের বিশেষ পাসপোর্ট আবেদন পদ্ধতি।",
    action: "Guidelines",
    actionBn: "নির্দেশিকা দেখুন",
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
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        {service.descriptionBn}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <ServiceDestination
          href={service.href}
          to={service.to}
          className={actionClassName}
        >
          {service.action}
          <ArrowIcon />
        </ServiceDestination>
        <ServiceDestination
          href={service.href}
          to={service.to}
          className={`${actionClassName} text-right`}
        >
          {service.actionBn}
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
      service.descriptionBn,
      service.action,
      service.actionBn,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesFilter && searchableText.includes(normalizedQuery);
  });

  return (
    <main className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.08),_transparent_45%),radial-gradient(ellipse_at_bottom_right,_rgba(14,165,233,0.08),_transparent_45%)]" />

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
              SERVICES / সেবাসমূহ
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Available Passport &amp; Immigration Services
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700 sm:text-base">
              আপনার সুবিধার্থে আমাদের অনলাইন ও অফলাইন সেবাসমূহ
            </p>
          </div>
        </header>

        <section aria-label="Find a service" className="mt-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">Search services</span>
              <SearchIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search services..."
                className="h-10 w-full rounded-lg border border-slate-300 bg-white/90 py-2 pr-3 pl-10 text-sm text-slate-900 shadow-sm transition outline-none placeholder:text-slate-500 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
            </label>

            <div className="flex flex-wrap gap-2" aria-label="Service filters">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full border px-3 py-2 text-xs font-medium whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-sm ${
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

        <section aria-label="Available services" className="mt-4">
          {filteredServices.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white/90 px-5 py-12 text-center">
              <p className="font-semibold text-slate-800">
                No services found / কোনো সেবা পাওয়া যায়নি
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or category.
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
              Need Assistance? Call our 24/7 Helpline{" "}
              <a
                href="tel:16445"
                className="font-extrabold underline decoration-amber-500 underline-offset-2"
              >
                16445
              </a>{" "}
              or visit nearest Regional Passport Office.
            </p>
            <p className="mt-0.5 text-slate-600">
              সহায়তা প্রয়োজন? ২৪/৭ হেল্পলাইন ১৬৪৪৫ নম্বরে কল করুন।
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
