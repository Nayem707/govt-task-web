<<<<<<< HEAD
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
=======
import { useState } from "react";
import { Link } from "react-router";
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
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
  }

  return (
    <main>
      <PageHero
        eyebrow="CONTACT"
        title="Contact"
<<<<<<< HEAD
        description="Home / Contact — send a support request about your e-Passport application."
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="mb-8 text-sm text-ink-500">
=======
        description="Contact — send a support request about your e-Passport application."
        imageSrc="/images/passport-contact-header.png"
        imageAlt="e-Passport customer support and contact options"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
<<<<<<< HEAD
          <span className="font-medium text-ink-800">Contact</span>
        </nav>

        <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Contact</h2>
          <p className="mt-2 text-ink-600">
            Fill in the form below. Live support is handled on the official portal.
=======
          <span className="text-ink-800 font-medium">Contact</span>
        </nav>

        <section className="border-ink-100 rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
            Contact
          </h2>
          <p className="text-ink-600 mt-2">
            Fill in the form below. Live support is handled on the official
            portal.
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="applicationId"
<<<<<<< HEAD
                className="block text-sm font-semibold text-ink-800"
=======
                className="text-ink-800 block text-sm font-semibold"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              >
                Application ID / Online Registration ID
              </label>
              <input
                id="applicationId"
                name="applicationId"
                type="text"
                value={form.applicationId}
<<<<<<< HEAD
                onChange={updateField('applicationId')}
                placeholder="Please state the OID if you have an application"
                autoComplete="off"
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
=======
                onChange={updateField("applicationId")}
                placeholder="Please state the OID if you have an application"
                autoComplete="off"
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              />
            </div>

            <div>
<<<<<<< HEAD
              <label htmlFor="fullName" className="block text-sm font-semibold text-ink-800">
=======
              <label
                htmlFor="fullName"
                className="text-ink-800 block text-sm font-semibold"
              >
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
<<<<<<< HEAD
                onChange={updateField('fullName')}
                placeholder="Given name & Surname"
                autoComplete="name"
                required
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
=======
                onChange={updateField("fullName")}
                placeholder="Given name & Surname"
                autoComplete="name"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              />
            </div>

            <div>
<<<<<<< HEAD
              <label htmlFor="email" className="block text-sm font-semibold text-ink-800">
=======
              <label
                htmlFor="email"
                className="text-ink-800 block text-sm font-semibold"
              >
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
<<<<<<< HEAD
                onChange={updateField('email')}
                placeholder="Email address of account holder"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
=======
                onChange={updateField("email")}
                placeholder="Email address of account holder"
                autoComplete="email"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              />
            </div>

            <div>
<<<<<<< HEAD
              <label htmlFor="problem" className="block text-sm font-semibold text-ink-800">
=======
              <label
                htmlFor="problem"
                className="text-ink-800 block text-sm font-semibold"
              >
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
                Please describe your problem
              </label>
              <textarea
                id="problem"
                name="problem"
                rows={6}
                value={form.problem}
<<<<<<< HEAD
                onChange={updateField('problem')}
                placeholder="Please describe your problem"
                required
                className="mt-2 w-full resize-y rounded-xl border border-ink-300 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
=======
                onChange={updateField("problem")}
                placeholder="Please describe your problem"
                required
                className="border-ink-300 text-ink-900 placeholder:text-ink-300 focus:border-brand-600 focus:ring-brand-600/20 mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 transition outline-none focus:ring-2"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
              />
            </div>

            <button
              type="submit"
<<<<<<< HEAD
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-800 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
=======
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
            >
              Post Request
            </button>
          </form>

<<<<<<< HEAD
          <p className="mt-5 text-sm text-ink-500">
            This concept form opens the official portal. Support tickets are not stored on this site.
=======
          <p className="text-ink-500 mt-5 text-sm">
            This concept form opens the official portal. Support tickets are not
            stored on this site.
>>>>>>> a6752b253ac79bded59e1a652c87255d217c3351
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
  );
}
