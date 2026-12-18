export default function PageHeader({
  title,
  description,
  actions = null,
  breadcrumb = null,
}) {
  return (
    <div className="mb-6 sm:mb-8">
      {breadcrumb ? <div className="mb-3">{breadcrumb}</div> : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-ink-900 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title}
          </h1>
          {description ? (
            <p className="text-ink-500 mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex w-full shrink-0 flex-wrap items-center gap-2 sm:w-auto">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  )
}
