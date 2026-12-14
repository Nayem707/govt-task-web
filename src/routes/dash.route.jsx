import { Route } from 'react-router'
import { AdminLayout } from '../components/layouts/dash/admin'
import { UserLayout } from '../components/layouts/dash/user'
import { AdminHome } from '../pages/dash/admin'
import { Dashboard } from '../pages/dash/user'
import RequireAuth from './guard/require-auth.guard'

export const dashRoutes = (
  <>
    <Route element={<RequireAuth role="user" />}>
      <Route element={<UserLayout />}>
        <Route path="app" element={<Dashboard />} />
      </Route>
    </Route>
    <Route element={<RequireAuth role="admin" />}>
      <Route element={<AdminLayout />}>
        <Route path="admin" element={<AdminHome />} />
      </Route>
    </Route>
  </>
)
