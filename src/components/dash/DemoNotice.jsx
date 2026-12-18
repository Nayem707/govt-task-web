import { InformationCircleIcon } from '@heroicons/react/24/outline'
import { DEMO_NOTICE } from '../../features/user-portal'

export default function DemoNotice({ className = '' }) {
  return (
    <div
      role="note"
      className={`flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 ${className}`}
    >
      <InformationCircleIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <p>{DEMO_NOTICE}</p>
    </div>
  )
}
