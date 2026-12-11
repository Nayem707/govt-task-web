import { OFFICIAL, documents, notices } from '../constants'
import { CheckIcon } from '../icons'

export default function DocumentsNoticesSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:py-20 lg:grid-cols-2">
      <div id="documents" className="scroll-mt-20 rounded-3xl border border-ink-100 p-7">
        <p className="text-sm font-semibold text-brand-700">BEFORE YOU APPLY</p>
        <h2 className="mt-2 text-2xl font-extrabold">Keep these ready</h2>
        <p className="mt-2 text-sm text-ink-500">
          Exact requirements depend on your case. Confirm the full list on the official portal.
        </p>
        <ul className="mt-6 space-y-3 text-sm">
          {documents.map((item) => (
            <li key={item} className="flex gap-3">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div id="notices" className="scroll-mt-20 rounded-3xl bg-ink-900 p-7 text-white">
        <p className="text-sm font-semibold text-brand-300">IMPORTANT NOTICES</p>
        <h2 className="mt-2 text-2xl font-extrabold">Stay safe & informed</h2>
        <ul className="mt-6 space-y-4 text-sm">
          {notices.map(([title, body]) => (
            <li key={title} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-ink-300">{body}</p>
            </li>
          ))}
        </ul>
        <a
          href={OFFICIAL}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-brand-200"
        >
          View official notices →
        </a>
      </div>
    </section>
  )
}
