export default function EmptyState({
  title,
  description,
  action = null,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
      <h2 className="text-ink-900 text-lg font-bold">{title}</h2>
      {description ? (
        <p className="text-ink-500 mx-auto mt-2 max-w-md text-sm leading-relaxed">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
