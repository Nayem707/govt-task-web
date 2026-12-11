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
        className="group flex min-h-[4.75rem] items-center gap-4 rounded-2xl border border-ink-100 bg-white p-4 transition hover:border-brand-300 hover:bg-brand-50/60 hover:shadow-sm sm:p-5"
      >
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink-900">{title}</span>
          <span className="mt-0.5 block text-sm text-ink-500">{body}</span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
      </Link>
    </li>
  );
}

export default function ServicesSection() {
  const PrimaryIcon = primaryService.icon;

  return (
    <section id="services" className="scroll-mt-20 bg-ink-100/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-700">SERVICES</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            Choose what you need
          </h2>
          <p className="mt-3 text-ink-500">
            Quick links to apply, learn the steps, check fees, and find office
            guidance.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <img
            src="/images/services-apply-bg.jpg"
            alt=""
            aria-hidden="true"
            className="min-h-[300px] lg:col-span-5 w-full rounded-3xl object-cover object-center transition duration-500 group-hover:scale-105"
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
