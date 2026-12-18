import { lazy } from 'react'
import { Route } from 'react-router'
import { AuthLayout } from '../components/layouts/auth'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'
import GuestOnly from './guard/guest.guard'

const Login = lazy(() =>
  import('../pages/auth/login').then((m) => ({ default: m.Login })),
)
const Register = lazy(() =>
  import('../pages/auth/register').then((m) => ({ default: m.Register })),
)

export const authRoutes = (
  <Route element={<GuestOnly />} errorElement={<RouteError />}>
    <Route element={<AuthLayout />}>
      <Route element={<SuspenseOutlet />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Route>
  </Route>
)
