import { labelClassName } from './inputStyles.js'

export default function FormField({
  id,
  label,
  children,
  className = '',
  labelClassName: labelExtra = '',
  error,
}) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={`${labelClassName} ${labelExtra}`.trim()}
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-red-700 mt-2 text-sm"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
