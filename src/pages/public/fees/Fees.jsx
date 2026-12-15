import { Link } from "react-router";
import {
  ArrowRightIcon,
  BoltIcon,
  BuildingLibraryIcon,
  BuildingOffice2Icon,
  ClockIcon,
  CreditCardIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import { OFFICIAL } from "../landing/constants";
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
  { icon: BoltIcon, tone: "bg-amber-100 text-amber-700" },
  { icon: BoltIcon, tone: "bg-rose-100 text-rose-700" },
];

function FeeTable({ title, groups, icon: Icon, tone }) {
  return (
    <section className="mt-12">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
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
                <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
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
                    <ClockIcon
                      className="text-ink-300 h-4 w-4"
                      aria-hidden="true"
                    />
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
        eyebrow="পাসপোর্ট ফি"
        title="পাসপোর্ট ফি ও পরিশোধের পদ্ধতি"
        description="ফি, পরিশোধের মাধ্যম, পাসপোর্ট পাওয়ার সময়সীমা এবং হালনাগাদ ফি তালিকা।"
        meta="সর্বশেষ হালনাগাদ: ১২ জুলাই ২০২৬"
        // imageSrc="/images/passport-fees-header.png"
        // imageAlt="e-Passport fees, payment methods, delivery times, and passport page options"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            হোম
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">পাসপোর্ট ফি</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <WalletIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-ink-900 text-xl font-extrabold">
                ই-পাসপোর্টের ফি পরিশোধ
              </h2>
              <p className="text-ink-600 mt-1">
                ই-পাসপোর্টের ফি নিচের পদ্ধতিগুলোতে পরিশোধ করা যায়:
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="bg-ink-100/60 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-700">
                  <GlobeAltIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-ink-900 font-bold">১. অনলাইনে</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                <strong>A-Challan</strong>, <strong>DGePay</strong> এবং{" "}
                <strong>ShurjoPay</strong>-এর মাধ্যমে পরিশোধ করুন।
              </p>
              <div className="mt-4">
                <h4 className="text-ink-700 text-sm font-semibold">
                  পরিশোধের মাধ্যম ও ব্যাংক
                </h4>
                <ul
                  aria-label="পরিশোধের মাধ্যম ও ব্যাংক"
                  className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4"
                >
                  {paymentMethods.map(({ name, logo, style }) => (
                    <li
                      key={name}
                      className="border-ink-100 flex min-h-14 items-center justify-center rounded-xl border bg-white px-2 py-2 text-center shadow-sm"
                    >
                      {logo ? (
                        <img
                          src={logo}
                          alt={name}
                          className="max-h-8 max-w-full object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <span className={`text-sm sm:text-base ${style}`}>
                          {name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="mt-4 space-y-2">
                {receiptLinks.map(({ label }) => (
                  <li key={label}>
                    <a
                      href={OFFICIAL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      <CreditCardIcon
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      অনলাইন পেমেন্টের রসিদ দেখতে বা ডাউনলোড করতে {label} খুলুন
                      <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-ink-100/60 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700">
                  <BuildingLibraryIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-ink-900 font-bold">২. ব্যাংকের মাধ্যমে</h3>
              </div>
              <p className="text-ink-600 mt-3 text-sm leading-relaxed">
                সরকারি বা বেসরকারি যেকোনো ব্যাংকে এ-চালানের মাধ্যমে ফি পরিশোধ করা
                যায়।
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <BuildingOffice2Icon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  নিজের আবেদনের ফি পরিশোধ করুন
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-800 hover:text-brand-900 inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
                  অফলাইনে জমা দেওয়া এ-চালানের রসিদ দেখুন বা ডাউনলোড করুন
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-ink-100 mt-10 rounded-3xl border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <ClockIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-ink-900 text-xl font-extrabold">গুরুত্বপূর্ণ তথ্য</h2>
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
                    <Icon className="h-5 w-5" aria-hidden="true" />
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
                <ShieldCheckIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-ink-900 font-bold">
                  অনাপত্তি সনদ (এনওসি) অথবা অবসর-উত্তর ছুটির (পিআরএল) কাগজপত্রসহ
                  সরকারি কর্মচারীদের জন্য
                </h3>
                <ul className="mt-3 space-y-2">
                  {govEmployeeNotes.map((item, index) => (
                    <li key={item} className="text-ink-700 flex gap-2 text-sm">
                      <span className="text-brand-800 font-semibold">
                        {["ক", "খ"][index]}.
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
          title="বাংলাদেশে ই-পাসপোর্টের ফি (১৫% ভ্যাটসহ)"
          groups={bangladeshFees}
          icon={BuildingOffice2Icon}
          tone="bg-emerald-100 text-emerald-700"
        />
        <FeeTable
          title="বাংলাদেশ মিশনের সাধারণ আবেদনকারীদের জন্য ই-পাসপোর্ট ফি"
          groups={missionGeneralFees}
          icon={GlobeAltIcon}
          tone="bg-sky-100 text-sky-700"
        />
        <FeeTable
          title="বাংলাদেশ মিশনের শ্রমজীবী ও শিক্ষার্থীদের জন্য ই-পাসপোর্ট ফি"
          groups={missionLaborStudentFees}
          icon={UserGroupIcon}
          tone="bg-violet-100 text-violet-700"
        />

        <div className="mt-12">
          <OfficialCta
            title="সরকারি পোর্টালে ফি নিশ্চিত করুন"
            body="ফি ও পরিশোধের মাধ্যম পরিবর্তিত হতে পারে। টাকা জমা দেওয়ার আগে হালনাগাদ তালিকা যাচাই করুন।"
            button="সরকারি ফি-সংক্রান্ত তথ্য দেখুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  );
}
