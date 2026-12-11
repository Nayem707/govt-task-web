import { OFFICIAL } from '../landing/constants'
import { ChevronRight, SearchIcon } from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const tips = [
  'Use the details you received when you applied (application / enrolment references).',
  'Status updates appear only on the official portal.',
  'If your status has not changed for a long time, contact support through official channels.',
]

export default function Status() {
  return (
    <main>
      <PageHero
        eyebrow="TRACKING"
        title="Check status"
        description="Track your e-Passport application progress and delivery updates."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <SearchIcon />
            </span>
            <h2 className="mt-5 text-xl font-bold text-ink-900">How to check your application</h2>
            <ul className="mt-5 space-y-3">
              {tips.map((item) => (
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
              Check status on official portal
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <OfficialCta
            title="Status check opens officially"
            body="This concept page does not store applications. Use epassport.gov.bd for live status."
            button="Go to status check"
          />
        </div>
      </div>
    </main>
  )
}
