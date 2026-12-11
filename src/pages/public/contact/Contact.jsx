import { useState } from 'react'
import { Link } from 'react-router'
import { OFFICIAL } from '../landing/constants'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const initialForm = {
  applicationId: '',
  fullName: '',
  email: '',
  problem: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    window.open(OFFICIAL, '_blank', 'noopener,noreferrer')
  }

  return (
    <main>
      <PageHero
        eyebrow="CONTACT"
        title="Contact"
        description="Home / Contact — send a support request about your e-Passport application."
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="mb-8 text-sm text-ink-500">
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-ink-800">Contact</span>
        </nav>

        <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Contact</h2>
          <p className="mt-2 text-ink-600">
            Fill in the form below. Live support is handled on the official portal.
          </p>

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
                value={form.applicationId}
                onChange={updateField('applicationId')}
                placeholder="Please state the OID if you have an application"
                autoComplete="off"
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
            </div>

            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-ink-800">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={updateField('fullName')}
                placeholder="Given name & Surname"
                autoComplete="name"
                required
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-ink-800">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="Email address of account holder"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
            </div>

            <div>
              <label htmlFor="problem" className="block text-sm font-semibold text-ink-800">
                Please describe your problem
              </label>
              <textarea
                id="problem"
                name="problem"
                rows={6}
                value={form.problem}
                onChange={updateField('problem')}
                placeholder="Please describe your problem"
                required
                className="mt-2 w-full resize-y rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
            >
              Post Request
            </button>
          </form>

          <p className="mt-5 text-sm text-ink-500">
            This concept form opens the official portal. Support tickets are not stored on this site.
          </p>
        </section>

        <div className="mt-10">
          <OfficialCta
            title="Need official contact & support?"
            body="Helpline numbers and support options are published on epassport.gov.bd."
            button="Open official support"
          />
        </div>
      </div>
    </main>
  )
}
