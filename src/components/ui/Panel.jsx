export default function Panel({
  as: Component = 'section',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`border-ink-100 rounded-3xl border bg-white p-6 shadow-sm sm:p-8 ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}
