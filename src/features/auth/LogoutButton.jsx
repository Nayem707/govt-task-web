import { useLogout } from './useLogout'

export default function LogoutButton({
  className = 'text-sm text-slate-400 hover:text-white',
  children = 'Log out',
  ...props
}) {
  const onLogout = useLogout()

  return (
    <button type="button" className={className} onClick={onLogout} {...props}>
      {children}
    </button>
  )
}
