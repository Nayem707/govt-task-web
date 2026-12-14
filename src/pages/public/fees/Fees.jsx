import { Link } from "react-router";
import { OFFICIAL } from "../landing/constants";
import {
  BankIcon,
  BoltFastIcon,
  BuildingIcon,
  CardIcon,
  ChevronRight,
  ClockIcon,
  GlobeIcon,
  ShieldIcon,
  UsersIcon,
  WalletIcon,
} from "../landing/icons";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";
import {
  bangladeshFees,
  deliveryNotes,
  govEmployeeNotes,
  missionGeneralFees,
  missionLaborStudentFees,
  paymentMethods,
  receiptLinks,
} from "./content.js";

const deliveryIcons = [
  { icon: ClockIcon, tone: "bg-sky-100 text-sky-700" },
  { icon: BoltFastIcon, tone: "bg-amber-100 text-amber-700" },
  { icon: BoltFastIcon, tone: "bg-rose-100 text-rose-700" },
];

function FeeTable({ title, groups, icon: Icon, tone }) {
  return (
    <section className="mt-12">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="text-ink-900 text-xl font-extrabold tracking-tight sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article
            key={group.title}
            className="border-ink-100 overflow-hidden rounded-3xl border bg-white"
          >
            <div className="border-ink-100 bg-ink-100/50 flex items-center gap-3 border-b px-5 py-4">
              <span className="text-brand-700 ring-ink-100 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white ring-1">
                <CardIcon className="h-4 w-4" />
              </span>
              <h3 className="text-ink-900 font-bold">{group.title}</h3>
            </div>
            <ul className="divide-ink-100 divide-y">
              {group.rows.map(([label, amount]) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <span className="text-ink-600 inline-flex items-center gap-2 text-sm">
                    <ClockIcon className="text-ink-300 h-4 w-4" />
                    {label}
                  </span>
                  <span className="text-brand-800 shrink-0 text-sm font-bold">
                    {amount}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Fees() {
  return (
    <main>
      <PageHero
        eyebrow="FEES"
        title="e-Passport Fees and Payment Options"
        description="Passport fees — payment methods, delivery times and current fee schedules."
        meta="Last updated: 12 July 2026"
        imageSrc="/images/passport-fees-header.png"
        imageAlt="e-Passport fees, payment methods, delivery times, and passport page options"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">Passport fees</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <WalletIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-ink-900 text-xl font-extrabold">
                e-Passport Payment
              </h2>
              <p className="text-ink-600 mt-1">
                e-Passport fees can be paid in the following ways:
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="bg-ink-100/60 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-700">
                  <GlobeIcon className="h-5 w-5" />
                </span>
                <h3 className="text-ink-900 font-bold">1. Online</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                Through <strong>A-Challan</strong>, <strong>DGePay</strong> and{" "}
                <strong>ShurjoPay</strong>.
              </p>
              <p className="text-ink-500 mt-2 text-sm">
                Payment option: {paymentMethods}
              </p>
              <ul className="mt-4 space-y-2">
                {receiptLinks.map(({ label }) => (
                  <li key={label}>
                    <a
                      href={OFFICIAL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      <CardIcon className="h-4 w-4" />
                      To check and download online payment slip for {label}{" "}
                      Click here
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-ink-100/60 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700">
                  <BankIcon className="h-5 w-5" />
                </span>
                <h3 className="text-ink-900 font-bold">2. Offline</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                Can be paid at any government or private banks through
                A-Challan.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <BuildingIcon className="h-4 w-4" />
                  For Self payment Click Here
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <CardIcon className="h-4 w-4" />
                  To check and download offline payment slip (aChallan) Click
                  Here
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-ink-100 mt-10 rounded-3xl border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <ClockIcon className="h-5 w-5" />
            </span>
            <h2 className="text-ink-900 text-xl font-extrabold">Note</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {deliveryNotes.map(({ title, body }, index) => {
              const visual = deliveryIcons[index];
              const Icon = visual.icon;
              return (
                <article
                  key={title}
                  className="border-ink-100 bg-ink-100/40 rounded-2xl border p-4"
                >
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl ${visual.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-brand-800 mt-3 font-bold">{title}</h3>
                  <p className="text-ink-600 mt-2 text-sm leading-relaxed">
                    {body}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="bg-brand-50 ring-brand-700/10 mt-6 rounded-2xl p-5 ring-1">
            <div className="flex items-start gap-3">
              <span className="bg-brand-100 text-brand-700 grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-ink-900 font-bold">
                  Govt employees who have No Objection Certificate (NOC) /
                  Retirement document (PRL)
                </h3>
                <ul className="mt-3 space-y-2">
                  {govEmployeeNotes.map((item, index) => (
                    <li key={item} className="text-ink-700 flex gap-2 text-sm">
                      <span className="text-brand-800 font-semibold">
                        {String.fromCharCode(97 + index)}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <FeeTable
          title="e-Passport fees for inside Bangladesh (Including 15% VAT)"
          groups={bangladeshFees}
          icon={BuildingIcon}
          tone="bg-emerald-100 text-emerald-700"
        />
        <FeeTable
          title="e-Passport fees for Bangladesh Mission's General Applicants"
          groups={missionGeneralFees}
          icon={GlobeIcon}
          tone="bg-sky-100 text-sky-700"
        />
        <FeeTable
          title="e-Passport fees for Bangladesh Mission's Labors and Students"
          groups={missionLaborStudentFees}
          icon={UsersIcon}
          tone="bg-violet-100 text-violet-700"
        />

        <div className="mt-12">
          <OfficialCta
            title="Confirm fees on the official portal"
            body="Amounts and payment channels can change. Always verify the live schedule before paying."
            button="Open official fee information"
          />
        </div>
      </div>
    </main>
  );
}
