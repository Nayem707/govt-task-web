import { controlClassName, controlWithIconClassName } from './inputStyles.js'

export default function Input({
  className = '',
  withLeadingIcon = false,
  ...props
}) {
  const base = withLeadingIcon ? controlWithIconClassName : controlClassName
  return <input className={`${base} ${className}`.trim()} {...props} />
}
