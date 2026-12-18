import { controlClassName } from './inputStyles.js'

export default function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={`${controlClassName} resize-y ${className}`.trim()}
      {...props}
    />
  )
}
