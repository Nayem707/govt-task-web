import { STATUS_META } from '../../features/user-portal'

const toneClass = {
  slate: 'bg-slate-100 text-slate-700',
  amber: 'bg-amber-100 text-amber-900',
  sky: 'bg-sky-100 text-sky-900',
  brand: 'bg-brand-100 text-brand-800',
  emerald: 'bg-emerald-100 text-emerald-900',
  red: 'bg-red-100 text-red-800',
}

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] ?? {
    label: status || 'অজানা',
    tone: 'slate',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${toneClass[meta.tone] ?? toneClass.slate}`}
    >
      {meta.label}
    </span>
  )
}
