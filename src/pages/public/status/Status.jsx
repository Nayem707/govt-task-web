import { useState } from 'react'
import { Link } from 'react-router'
import { OFFICIAL } from '../landing/constants'
import { SearchIcon } from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

export default function Status() {
  const [applicationId, setApplicationId] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    window.open(OFFICIAL, '_blank', 'noopener,noreferrer')
  }

  return (
    <main>
      <PageHero
        eyebrow="TRACKING"
        title="Check status"
        description="Home / Check status — track your e-Passport application with your ID and date of birth."
        meta="Last updated: 3 June 2026"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="mb-8 text-sm text-ink-500">
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-ink-800">Check status</span>
        </nav>

        <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700">
              <SearchIcon />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">
                Check status
              </h2>
              <p className="mt-1 text-sm text-ink-500">Last updated: 3 June 2026</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-2xl bg-ink-100/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Online Registration ID
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink-800">
                OIDXXXXXXXXXX
              </p>
            </div>
            <p className="text-center text-sm font-bold text-ink-400">OR</p>
            <div className="rounded-2xl bg-ink-100/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Application ID
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink-800">
                XXXX-XXXXXXXXXX
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="applicationId"
                className="block text-sm font-semibold text-ink-800"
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
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="dateOfBirth"
                className="block text-sm font-semibold text-ink-800"
              >
                Select date of birth
              </label>
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
              <p className="mt-1.5 text-xs text-ink-500">Format: DD/MM/YYYY</p>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
            >
              <SearchIcon className="h-5 w-5" />
              Check
            </button>
          </form>

          <p className="mt-5 text-sm text-ink-500">
            Live status is verified on the official portal. Submitting this form opens
            epassport.gov.bd.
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
  )
}
