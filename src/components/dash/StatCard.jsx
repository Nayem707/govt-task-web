export default function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-ink-500 text-xs font-semibold tracking-wide uppercase">
            {label}
          </p>
          <p className="text-ink-900 mt-2 text-2xl font-extrabold tracking-tight">
            {value}
          </p>
          {hint ? <p className="text-ink-500 mt-1 text-xs">{hint}</p> : null}
        </div>
        {Icon ? (
          <span className="bg-brand-50 text-brand-700 grid h-10 w-10 place-items-center rounded-xl">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </article>
  )
}
