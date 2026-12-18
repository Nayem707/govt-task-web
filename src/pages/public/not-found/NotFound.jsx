import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-brand-700 text-sm font-semibold tracking-wide">404</p>
      <h1 className="text-ink-900 mt-3 text-3xl font-bold tracking-tight">
        পৃষ্ঠা পাওয়া যায়নি
      </h1>
      <p className="text-ink-600 mt-3 text-sm leading-relaxed">
        আপনি যে ঠিকানাটি খুঁজছেন তা নেই, সরানো হয়েছে, অথবা ভুলভাবে লেখা হয়েছে।
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="bg-brand-800 hover:bg-brand-900 inline-flex rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          হোমে ফিরে যান
        </Link>
        <Link
          to="/contact"
          className="border-ink-300 text-ink-700 hover:border-brand-400 hover:bg-brand-50 inline-flex rounded-xl border px-5 py-2.5 text-sm font-semibold transition"
        >
          যোগাযোগ
        </Link>
      </div>
    </main>
  )
}
