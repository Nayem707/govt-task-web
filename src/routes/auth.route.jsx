import { Route } from 'react-router'
import { AuthLayout } from '../components/layouts/auth'
import { Login } from '../pages/auth/login'
import { Register } from '../pages/auth/register'
import GuestOnly from './guard/guest.guard'

export const authRoutes = (
  <Route element={<GuestOnly />}>
    <Route element={<AuthLayout />}>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
    </Route>
  </Route>
)
