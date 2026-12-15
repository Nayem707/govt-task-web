import { useState } from "react";
import { Link } from "react-router";
import { OFFICIAL } from "../landing/constants";
import { SearchIcon } from "../landing/icons";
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
        eyebrow="TRACKING"
        title="Check status"
        description="Check status — track your e-Passport application with your ID and date of birth."
        meta="Last updated: 3 June 2026"
        // imageSrc="/images/passport-status-header.png"
        // imageAlt="Checking e-Passport application status"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">Check status</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700">
              <SearchIcon />
            </span>
            <div>
              <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
                Check status
              </h2>
              <p className="text-ink-500 mt-1 text-sm">
                Last updated: 3 June 2026
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="bg-ink-100/60 rounded-2xl p-4">
              <p className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                Online Registration ID
              </p>
              <p className="text-ink-800 mt-1 font-mono text-sm font-semibold">
                OIDXXXXXXXXXX
              </p>
            </div>
            <p className="text-ink-400 text-center text-sm font-bold">OR</p>
            <div className="bg-ink-100/60 rounded-2xl p-4">
              <p className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                Application ID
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
                Application ID / Online Registration ID
              </label>
              <input
                id="applicationId"
                name="applicationId"
                type="text"
                value={applicationId}
                onChange={(event) => setApplicationId(event.target.value)}
                placeholder="OIDXXXXXXXXXX or XXXX-XXXXXXXXXX"
                autoComplete="off"
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
            </div>

            <div>
              <label
                htmlFor="dateOfBirth"
                className="text-ink-800 block text-sm font-semibold"
              >
                Select date of birth
              </label>
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                className="border-ink-300 text-ink-900 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
              />
              <p className="text-ink-500 mt-1.5 text-xs">Format: DD/MM/YYYY</p>
            </div>

            <button
              type="submit"
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              <SearchIcon className="h-5 w-5" />
              Check
            </button>
          </form>

          <p className="text-ink-500 mt-5 text-sm">
            Live status is verified on the official portal. Submitting this form
            opens epassport.gov.bd.
          </p>
        </section>

        <div className="mt-10">
          <OfficialCta
            title="Need the official status checker?"
            body="This is an unofficial design concept. Application records are only available on the government portal."
            button="Open official status check"
          />
        </div>
      </div>
    </main>
  );
}
