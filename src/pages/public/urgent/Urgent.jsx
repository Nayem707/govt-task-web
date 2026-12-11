import { OFFICIAL } from '../landing/constants'
import { ChevronRight } from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const points = [
  'Use urgent service only when you truly need a passport faster than the regular timeline.',
  'Fees and processing times for urgent applications are shown on the official portal and may change.',
  'Bring all required documents to your biometric appointment, including any urgent-service receipts.',
  'Always apply through epassport.gov.bd — never through agents or unofficial websites.',
]

export default function Urgent() {
  return (
    <main>
      <PageHero
        eyebrow="URGENT"
        title="Urgent applications"
        description="Need a passport quickly? Review urgent-service guidance and continue on the official portal."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink-900">Before you choose urgent service</h2>
            <ul className="mt-5 space-y-3">
              {points.map((item) => (
                <li key={item} className="flex gap-3 text-ink-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={OFFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
            >
              View urgent options on official portal
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <OfficialCta
            title="Apply urgently through the official site"
            body="Urgent fees, slots and rules are published only on epassport.gov.bd."
            button="Open urgent application info"
          />
        </div>
      </div>
    </main>
  )
}
