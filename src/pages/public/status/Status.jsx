import { useState } from "react";
import { Link } from "react-router";
import { ArrowRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { OFFICIAL } from "../landing/constants";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";

export default function Status() {
  const [applicationId, setApplicationId] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    window.open(OFFICIAL, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <PageHero
        eyebrow="আবেদনের অবস্থা"
        title="আবেদনের অবস্থা যাচাই"
        description="আবেদন আইডি ও জন্মতারিখ ব্যবহার করে ই-পাসপোর্ট আবেদনের অগ্রগতি দেখুন।"
        meta="সর্বশেষ হালনাগাদ: ৩ জুন ২০২৬"
        // imageSrc="/images/passport-status-header.png"
        // imageAlt="ই-পাসপোর্ট আবেদনের অবস্থা যাচাই"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            হোম
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">আবেদনের অবস্থা</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700">
              <MagnifyingGlassIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
                আবেদনের অবস্থা যাচাই
              </h2>
              <p className="text-ink-500 mt-1 text-sm">
                সর্বশেষ হালনাগাদ: ৩ জুন ২০২৬
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="bg-ink-100/60 rounded-2xl p-4">
              <p className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                অনলাইন নিবন্ধন আইডি
              </p>
              <p className="text-ink-800 mt-1 font-mono text-sm font-semibold">
                OIDXXXXXXXXXX
              </p>
            </div>
            <p className="text-ink-400 text-center text-sm font-bold">অথবা</p>
            <div className="bg-ink-100/60 rounded-2xl p-4">
              <p className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                আবেদন আইডি
              </p>
              <p className="text-ink-800 mt-1 font-mono text-sm font-semibold">
                XXXX-XXXXXXXXXX
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="applicationId"
                className="text-ink-800 block text-sm font-semibold"
              >
                আবেদন আইডি / অনলাইন নিবন্ধন আইডি
              </label>
              <input
                id="applicationId"
                name="applicationId"
                type="text"
                value={applicationId}
                onChange={(event) => setApplicationId(event.target.value)}
                placeholder="OIDXXXXXXXXXX অথবা XXXX-XXXXXXXXXX"
                autoComplete="off"
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <div>
              <label
                htmlFor="dateOfBirth"
                className="text-ink-800 block text-sm font-semibold"
              >
                জন্মতারিখ নির্বাচন করুন
              </label>
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                className="border-ink-300 text-ink-900 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
              <p className="text-ink-500 mt-1.5 text-xs">
                তারিখের বিন্যাস: দিন/মাস/বছর
              </p>
            </div>

            <button
              type="submit"
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              <MagnifyingGlassIcon
                className="h-5 w-5"
                aria-hidden="true"
              />
              অবস্থা যাচাই করুন
            </button>
          </form>

          <p className="text-ink-500 mt-5 text-sm">
            আবেদনের হালনাগাদ অবস্থা সরকারি পোর্টালে যাচাই করা হয়। এই ফর্ম জমা
            দিলে epassport.gov.bd খুলবে।
          </p>
        </section>

        <div className="mt-10">
          <OfficialCta
            title="সরকারি পোর্টালে অবস্থা যাচাই করতে চান?"
            body="এই পেজটি একটি অনানুষ্ঠানিক নকশার নমুনা। আবেদনের তথ্য শুধু সরকারি পোর্টালেই পাওয়া যাবে।"
            button="সরকারি পোর্টালে অবস্থা যাচাই করুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  );
}
