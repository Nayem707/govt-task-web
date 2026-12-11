import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'
import { homeFor } from '../../features/auth'

export default function GuestOnly() {
  const user = useSelector((state) => state.auth.user)
  if (user) return <Navigate to={homeFor(user)} replace />
  return <Outlet />
}
