import { lazy } from 'react'
import { Route } from 'react-router'
import { AdminLayout } from '../components/layouts/dash/admin'
import { UserLayout } from '../components/layouts/dash/user'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'
import RequireAuth from './guard/require-auth.guard'

const Dashboard = lazy(() =>
  import('../pages/dash/user').then((m) => ({ default: m.Dashboard })),
)
const AdminHome = lazy(() =>
  import('../pages/dash/admin').then((m) => ({ default: m.AdminHome })),
)

/**
 * User dash lives under `/app` (extensible: add nested routes under this layout).
 * Admin dash lives under `/admin`.
 */
export const dashRoutes = (
  <>
    <Route element={<RequireAuth role="user" />} errorElement={<RouteError />}>
      <Route element={<UserLayout />}>
        <Route element={<SuspenseOutlet />}>
          <Route path="app" element={<Dashboard />} />
        </Route>
      </Route>
    </Route>
    <Route element={<RequireAuth role="admin" />} errorElement={<RouteError />}>
      <Route element={<AdminLayout />}>
        <Route element={<SuspenseOutlet />}>
          <Route path="admin" element={<AdminHome />} />
        </Route>
      </Route>
    </Route>
  </>
)
