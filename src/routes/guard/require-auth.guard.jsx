import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router'
import { homeFor } from '../../features/auth'

export default function RequireAuth({ role }) {
  const user = useSelector((state) => state.auth.user)
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  if (user.role !== role) {
    return <Navigate to={homeFor(user)} replace />
  }
  return <Outlet />
}
