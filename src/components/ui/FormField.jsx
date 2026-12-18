import { labelClassName } from './inputStyles.js'

export default function FormField({
  id,
  label,
  children,
  className = '',
  labelClassName: labelExtra = '',
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={`${labelClassName} ${labelExtra}`.trim()}
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  )
}
