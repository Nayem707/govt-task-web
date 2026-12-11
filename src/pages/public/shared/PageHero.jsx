export default function PageHero({ eyebrow, title, description, meta }) {
  return (
    <div className="border-b border-ink-100 bg-ink-100/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        {eyebrow ? (
          <p className="text-sm font-semibold text-brand-700">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg text-ink-600">{description}</p>
        ) : null}
        {meta ? <p className="mt-2 text-sm text-ink-500">{meta}</p> : null}
      </div>
    </div>
  )
}
