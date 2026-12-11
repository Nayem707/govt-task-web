import { Link } from 'react-router'
import { OFFICIAL } from '../landing/constants'
import { ChevronRight } from '../landing/icons'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const contacts = [
  {
    title: 'Official helpline & support',
    body: 'Find phone numbers, email options and office guidance on the government portal.',
    href: OFFICIAL,
    external: true,
    action: 'Open contact & support',
  },
  {
    title: 'Application steps',
    body: 'Review the 5 steps before contacting support about process questions.',
    href: '/steps',
    action: 'View 5 steps',
  },
  {
    title: 'Instructions & documents',
    body: 'Check what to prepare before your biometric appointment.',
    href: '/instructions',
    action: 'View instructions',
  },
]

export default function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="CONTACT"
        title="Contact"
        description="Need help with your application? Use official support channels and helpful guides below."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {contacts.map(({ title, body, href, external, action }) => (
            <article
              key={title}
              className="flex flex-col rounded-3xl border border-ink-100 bg-white p-6"
            >
              <h2 className="text-lg font-bold text-ink-900">{title}</h2>
              <p className="mt-2 flex-1 text-sm text-ink-600">{body}</p>
              {external ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-brand-900"
                >
                  {action}
                  <ChevronRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  to={href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-brand-900"
                >
                  {action}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </article>
          ))}
        </div>

        <div className="mt-10">
          <OfficialCta
            title="Get help on the official portal"
            body="Helpline numbers, office locations and support options are published by the authorities."
            button="Contact & support"
          />
        </div>
      </div>
    </main>
  )
}
