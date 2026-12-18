export default function RouteFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center px-6 py-16"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <span
          className="border-brand-200 border-t-brand-700 inline-block size-9 animate-spin rounded-full border-2"
          aria-hidden="true"
        />
        <p className="text-ink-600 text-sm font-medium">লোড হচ্ছে…</p>
      </div>
    </div>
  )
}
