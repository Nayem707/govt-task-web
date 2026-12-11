import { OFFICIAL } from '../constants'

export default function HelpSection() {
  return (
    <section id="help" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:py-20">
      <div className="grid items-center gap-6 rounded-3xl bg-gradient-to-r from-brand-700 to-brand-600 p-8 text-white sm:p-12 md:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Need help with your application?</h2>
          <p className="mt-2 max-w-xl text-brand-100">
            Find helpline numbers, office locations and support options on the official portal.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener"
            className="rounded-xl bg-white px-6 py-3 text-center font-semibold text-brand-800 hover:bg-brand-50"
          >
            Contact & support
          </a>
          <a
            href="/#faq"
            className="rounded-xl border border-white/40 px-6 py-3 text-center font-semibold hover:bg-white/10"
          >
            Read FAQ
          </a>
        </div>
      </div>
    </section>
  )
}
