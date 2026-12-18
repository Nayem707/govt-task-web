export default function Spinner({
  className = '',
  label = 'লোড হচ্ছে…',
  showLabel = true,
}) {
  return (
    <div
      className={`flex flex-col items-center gap-3 text-center ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      <span
        className="border-brand-200 border-t-brand-700 inline-block size-9 animate-spin rounded-full border-2"
        aria-hidden="true"
      />
      {showLabel ? (
        <p className="text-ink-600 text-sm font-medium">{label}</p>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </div>
  )
}
