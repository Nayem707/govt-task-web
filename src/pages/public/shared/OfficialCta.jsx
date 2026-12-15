import { OFFICIAL } from '../landing/constants'
import { ChevronRight } from '../landing/icons'

export default function OfficialCta({
  title = 'Continue on the official portal',
  body = 'This is an unofficial design concept. All applications and status checks happen on epassport.gov.bd.',
  button = 'Open official portal',
  icon: Icon = ChevronRight,
}) {
  return (
    <div className="rounded-3xl bg-brand-800 p-6 text-white sm:p-8">
      <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-brand-100">{body}</p>
      <a
        href={OFFICIAL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
      >
        {button}
        <Icon className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
