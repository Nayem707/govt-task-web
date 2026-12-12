import { Link } from "react-router";
import { OFFICIAL } from "../constants";
import {
  BoltIcon,
  BookIcon,
  BuildingIcon,
  CardIcon,
  ChevronRight,
  DocumentIcon,
  SearchIcon,
  StepsIcon,
} from "../icons";

const primaryService = {
  title: "Apply Online for e‑Passport / Re‑Issue",
  body: "Directly to online application",
  href: OFFICIAL,
  icon: DocumentIcon,
  external: true,
};

const services = [
  {
    title: "5 STEPS TO e‑PASSPORT",
    body: "Information about all application steps",
    to: "/steps",
    icon: StepsIcon,
    tone: "bg-sky-100 text-sky-700",
  },
  {
    title: "Urgent applications",
    body: "Need a passport quickly?",
    to: "/urgent",
    icon: BoltIcon,
    tone: "bg-amber-100 text-amber-700",
  },
  {
    title: "Instructions",
    body: "Have a look before applying",
    to: "/instructions",
    icon: BookIcon,
    tone: "bg-violet-100 text-violet-700",
  },
  {
    title: "Passport fees",
    body: "Payment information and options",
    to: "/fees",
    icon: CardIcon,
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Check status",
    body: "Track progress and delivery",
    to: "/status",
    icon: SearchIcon,
    tone: "bg-rose-100 text-rose-700",
  },
];

function ServiceRow({ title, body, to, icon: Icon, tone }) {
  return (
    <li>
      <Link
        to={to}
        className="group border-ink-100 hover:border-brand-300 hover:bg-brand-50/60 flex min-h-[4.75rem] items-center gap-4 rounded-2xl border bg-white p-4 transition hover:shadow-sm sm:p-5"
      >
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon />
        </span>
        <span className="min-w-0 flex-1">
          <span className="text-ink-900 block font-semibold">{title}</span>
          <span className="text-ink-500 mt-0.5 block text-sm">{body}</span>
        </span>
        <ChevronRight className="text-ink-300 group-hover:text-brand-700 h-5 w-5 shrink-0 transition group-hover:translate-x-0.5" />
      </Link>
    </li>
  );
}

export default function ServicesSection() {
  const PrimaryIcon = primaryService.icon;

  return (
    <section id="services" className="bg-ink-100/40 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-brand-700 text-sm font-semibold">SERVICES</p>
          <h2 className="text-ink-900 mt-2 text-3xl font-extrabold tracking-tight">
            Choose what you need
          </h2>
          <p className="text-ink-500 mt-3">
            Quick links to apply, learn the steps, check fees, and find office
            guidance.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <img
            src="/images/services-apply-bg.jpg"
            alt=""
            aria-hidden="true"
            className="ring-brand-800 ring-offset-brand-100 min-h-[300px] w-full rounded-3xl object-cover object-center ring-2 ring-offset-2 transition duration-500 group-hover:scale-105 lg:col-span-5"
            draggable={false}
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {services.map((service) => (
              <ServiceRow key={service.title} {...service} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
