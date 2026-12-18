import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function RouteError() {
  const error = useRouteError()

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'কিছু একটা ভুল হয়েছে'

  const detail = isRouteErrorResponse(error)
    ? error.data?.message || 'এই পৃষ্ঠাটি লোড করা যায়নি।'
    : error instanceof Error
      ? error.message
      : 'অপ্রত্যাশিত ত্রুটি।'

  return (
    <main className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-brand-700 text-sm font-semibold tracking-wide uppercase">
        Error
      </p>
      <h1 className="text-ink-900 mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h1>
      <p className="text-ink-600 mt-3 text-sm leading-relaxed">{detail}</p>
      <Link
        to="/"
        className="bg-brand-800 hover:bg-brand-900 mt-8 inline-flex rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition"
      >
        হোমে ফিরে যান
      </Link>
    </main>
  )
}
