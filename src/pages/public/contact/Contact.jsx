import { useState } from "react";
import { Link } from "react-router";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { OFFICIAL } from "../landing/constants";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";

const initialForm = {
  applicationId: "",
  fullName: "",
  email: "",
  problem: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    window.open(OFFICIAL, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <PageHero
        eyebrow="যোগাযোগ"
        title="যোগাযোগ করুন"
        description="ই-পাসপোর্ট আবেদনে সহায়তার জন্য আপনার অনুরোধ পাঠান।"
        // imageSrc="/images/passport-contact-header.png"
        // imageAlt="ই-পাসপোর্ট গ্রাহক সহায়তা ও যোগাযোগের উপায়"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            হোম
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">যোগাযোগ</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
            যোগাযোগ করুন
          </h2>
          <p className="text-ink-600 mt-2">
            নিচের ফর্মটি পূরণ করুন। সরাসরি সহায়তা সরকারি পোর্টালে দেওয়া হয়।
          </p>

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
                value={form.applicationId}
                onChange={updateField("applicationId")}
                placeholder="আবেদন করে থাকলে OID লিখুন"
                autoComplete="off"
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <div>
              <label
                htmlFor="fullName"
                className="text-ink-800 block text-sm font-semibold"
              >
                পূর্ণ নাম
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={updateField("fullName")}
                placeholder="নামের প্রথম ও শেষ অংশ"
                autoComplete="name"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-ink-800 block text-sm font-semibold"
              >
                ইমেইল ঠিকানা
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField("email")}
                placeholder="অ্যাকাউন্টধারীর ইমেইল ঠিকানা"
                autoComplete="email"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <div>
              <label
                htmlFor="problem"
                className="text-ink-800 block text-sm font-semibold"
              >
                আপনার সমস্যার বিবরণ দিন
              </label>
              <textarea
                id="problem"
                name="problem"
                rows={6}
                value={form.problem}
                onChange={updateField("problem")}
                placeholder="আপনার সমস্যার বিবরণ লিখুন"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <button
              type="submit"
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              অনুরোধ পাঠান
            </button>
          </form>

          <p className="text-ink-500 mt-5 text-sm">
            এই নমুনা ফর্ম আপনাকে সরকারি পোর্টালে নিয়ে যাবে। এই সাইটে সহায়তার
            অনুরোধ সংরক্ষণ করা হয় না।
          </p>
        </section>

        <div className="mt-10">
          <OfficialCta
            title="সরকারি যোগাযোগ ও সহায়তা প্রয়োজন?"
            body="হেল্পলাইন নম্বর ও সহায়তার তথ্য epassport.gov.bd-এ পাওয়া যাবে।"
            button="সরকারি সহায়তার তথ্য দেখুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  );
}
