import { Link } from 'react-router'
import { OFFICIAL, nav } from '../constants'

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm md:grid-cols-3">
        <div>
          <p className="font-bold">E-Passport Portal – Redesign Concept</p>
          <p className="mt-2 text-ink-500">
            An unofficial UI/UX concept for educational and design purposes. Not affiliated with or endorsed by any government body.
          </p>
        </div>
        <div>
          <p className="font-semibold">Quick links</p>
          <ul className="mt-2 space-y-1.5 text-ink-500">
            {nav.map(({ to, label }) => (
              <li key={to}>
                <Link className="hover:text-brand-700" to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Official portal</p>
          <a
            className="mt-2 inline-block text-brand-700 underline"
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
          >
            epassport.gov.bd
          </a>
        </div>
      </div>
    </footer>
  )
}
