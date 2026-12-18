import {
  ArrowRightIcon,
  BuildingLibraryIcon,
  BuildingOffice2Icon,
  CreditCardIcon,
  GlobeAltIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import { OFFICIAL } from "../../landing/constants";
import { paymentMethods, receiptLinks } from "../content.js";

export default function PaymentMethodsSection() {
  return (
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
                  <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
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
              <BuildingOffice2Icon className="h-4 w-4" aria-hidden="true" />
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
  );
}
