import { OFFICIAL } from '../landing/constants'
import { CardIcon, ChevronRight } from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const feeNotes = [
  {
    title: 'Fees depend on passport type',
    body: 'Ordinary, official and other categories may have different amounts and delivery options.',
  },
  {
    title: 'Pay only through listed channels',
    body: 'Use the bank list and payment methods shown during the official application flow.',
  },
  {
    title: 'Keep your payment receipt',
    body: 'You may need proof of payment when you visit for biometric enrolment.',
  },
]

export default function Fees() {
  return (
    <main>
      <PageHero
        eyebrow="FEES"
        title="Passport fees"
        description="Payment information and options for your e-Passport application."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {feeNotes.map(({ title, body }) => (
            <article
              key={title}
              className="rounded-3xl border border-ink-100 bg-white p-6"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <CardIcon />
              </span>
              <h2 className="mt-4 text-lg font-bold text-ink-900">{title}</h2>
              <p className="mt-2 text-sm text-ink-600">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
          >
            For Passport Fees and Bank List Click Here
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10">
          <OfficialCta
            title="See current fees on the official portal"
            body="Amounts and bank lists can change. Always check the live fee schedule before paying."
            button="Open fee information"
          />
        </div>
      </div>
    </main>
  )
}
