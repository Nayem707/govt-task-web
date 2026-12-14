<<<<<<< HEAD
import { Link } from 'react-router'
import { OFFICIAL } from '../landing/constants'
=======
import { Link } from "react-router";
import { OFFICIAL } from "../landing/constants";
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
<<<<<<< HEAD
} from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'
=======
} from "../landing/icons";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
<<<<<<< HEAD
  { icon: ClockIcon, tone: 'bg-sky-100 text-sky-700' },
  { icon: BoltFastIcon, tone: 'bg-amber-100 text-amber-700' },
  { icon: BoltFastIcon, tone: 'bg-rose-100 text-rose-700' },
]
=======
  { icon: ClockIcon, tone: "bg-sky-100 text-sky-700" },
  { icon: BoltFastIcon, tone: "bg-amber-100 text-amber-700" },
  { icon: BoltFastIcon, tone: "bg-rose-100 text-rose-700" },
];
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351

function FeeTable({ title, groups, icon: Icon, tone }) {
  return (
    <section className="mt-12">
      <div className="flex items-start gap-3">
<<<<<<< HEAD
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
=======
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="text-ink-900 text-xl font-extrabold tracking-tight sm:text-2xl">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          {title}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article
            key={group.title}
            className="border-ink-100 overflow-hidden rounded-3xl border bg-white"
          >
<<<<<<< HEAD
            <div className="flex items-center gap-3 border-b border-ink-100 bg-ink-100/50 px-5 py-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-100">
                <CardIcon className="h-4 w-4" />
              </span>
              <h3 className="font-bold text-ink-900">{group.title}</h3>
=======
            <div className="border-ink-100 bg-ink-100/50 flex items-center gap-3 border-b px-5 py-4">
              <span className="text-brand-700 ring-ink-100 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white ring-1">
                <CardIcon className="h-4 w-4" />
              </span>
              <h3 className="text-ink-900 font-bold">{group.title}</h3>
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
            </div>
            <ul className="divide-ink-100 divide-y">
              {group.rows.map(([label, amount]) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
<<<<<<< HEAD
                  <span className="inline-flex items-center gap-2 text-sm text-ink-600">
                    <ClockIcon className="h-4 w-4 text-ink-300" />
                    {label}
                  </span>
                  <span className="shrink-0 text-sm font-bold text-brand-800">
=======
                  <span className="text-ink-600 inline-flex items-center gap-2 text-sm">
                    <ClockIcon className="text-ink-300 h-4 w-4" />
                    {label}
                  </span>
                  <span className="text-brand-800 shrink-0 text-sm font-bold">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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

<<<<<<< HEAD
        <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
=======
        <section className="border-ink-100 rounded-3xl border bg-white p-6 sm:p-8">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <WalletIcon className="h-5 w-5" />
            </span>
            <div>
<<<<<<< HEAD
              <h2 className="text-xl font-extrabold text-ink-900">e-Passport Payment</h2>
              <p className="mt-1 text-ink-600">
=======
              <h2 className="text-ink-900 text-xl font-extrabold">
                e-Passport Payment
              </h2>
              <p className="text-ink-600 mt-1">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                e-Passport fees can be paid in the following ways:
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
<<<<<<< HEAD
            <div className="rounded-2xl bg-ink-100/60 p-5">
=======
            <div className="bg-ink-100/60 rounded-2xl p-5">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-700">
                  <GlobeIcon className="h-5 w-5" />
                </span>
<<<<<<< HEAD
                <h3 className="font-bold text-ink-900">1. Online</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Through <strong>A-Challan</strong>, <strong>DGePay</strong> and{' '}
=======
                <h3 className="text-ink-900 font-bold">1. Online</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                Through <strong>A-Challan</strong>, <strong>DGePay</strong> and{" "}
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
<<<<<<< HEAD
                      To check and download online payment slip for {label} Click here
=======
                      To check and download online payment slip for {label}{" "}
                      Click here
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

<<<<<<< HEAD
            <div className="rounded-2xl bg-ink-100/60 p-5">
=======
            <div className="bg-ink-100/60 rounded-2xl p-5">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700">
                  <BankIcon className="h-5 w-5" />
                </span>
<<<<<<< HEAD
                <h3 className="font-bold text-ink-900">2. Offline</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Can be paid at any government or private banks through A-Challan.
=======
                <h3 className="text-ink-900 font-bold">2. Offline</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                Can be paid at any government or private banks through
                A-Challan.
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
<<<<<<< HEAD
                  To check and download offline payment slip (aChallan) Click Here
=======
                  To check and download offline payment slip (aChallan) Click
                  Here
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

<<<<<<< HEAD
        <section className="mt-10 rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
=======
        <section className="border-ink-100 mt-10 rounded-3xl border bg-white p-6 sm:p-8">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <ClockIcon className="h-5 w-5" />
            </span>
<<<<<<< HEAD
            <h2 className="text-xl font-extrabold text-ink-900">Note</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {deliveryNotes.map(({ title, body }, index) => {
              const visual = deliveryIcons[index]
              const Icon = visual.icon
              return (
                <article
                  key={title}
                  className="rounded-2xl border border-ink-100 bg-ink-100/40 p-4"
=======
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
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                >
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl ${visual.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
<<<<<<< HEAD
                  <h3 className="mt-3 font-bold text-brand-800">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{body}</p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-700/10">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-ink-900">
                  Govt employees who have No Objection Certificate (NOC) / Retirement document (PRL)
                </h3>
                <ul className="mt-3 space-y-2">
                  {govEmployeeNotes.map((item, index) => (
                    <li key={item} className="flex gap-2 text-sm text-ink-700">
                      <span className="font-semibold text-brand-800">
=======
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
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
