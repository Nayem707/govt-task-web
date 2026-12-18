import { lazy } from 'react'
import { Navigate, Route } from 'react-router'
import { AdminLayout } from '../components/layouts/dash/admin'
import { UserLayout } from '../components/layouts/dash/user'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'
import { USER_HOME, USER_PATHS } from '../features/user-portal'
import RequireAuth from './guard/require-auth.guard'

const Overview = lazy(() => import('../pages/dash/user/Overview.jsx'))
const ApplicationsList = lazy(
  () => import('../pages/dash/user/ApplicationsList.jsx'),
)
const ApplicationDetail = lazy(
  () => import('../pages/dash/user/ApplicationDetail.jsx'),
)
const Apply = lazy(() => import('../pages/dash/user/Apply.jsx'))
const Tracking = lazy(() => import('../pages/dash/user/Tracking.jsx'))
const Profile = lazy(() => import('../pages/dash/user/Profile.jsx'))
const Settings = lazy(() => import('../pages/dash/user/Settings.jsx'))
const Notifications = lazy(() => import('../pages/dash/user/Notifications.jsx'))
const Support = lazy(() => import('../pages/dash/user/Support.jsx'))
const UserNotFound = lazy(() => import('../pages/dash/user/UserNotFound.jsx'))
const AdminHome = lazy(() =>
  import('../pages/dash/admin').then((m) => ({ default: m.AdminHome })),
)

/**
 * User portal under `/user/*` (canonical).
 * Legacy `/app` redirects to `/user/dashboard`.
 * Admin remains under `/admin`.
 */
export const dashRoutes = (
  <>
    <Route element={<RequireAuth role="user" />} errorElement={<RouteError />}>
      <Route element={<UserLayout />}>
        <Route element={<SuspenseOutlet />}>
          <Route path="app" element={<Navigate to={USER_HOME} replace />} />
          <Route path="app/*" element={<Navigate to={USER_HOME} replace />} />

          <Route path="user">
            <Route
              index
              element={<Navigate to={USER_PATHS.dashboard} replace />}
            />
            <Route path="dashboard" element={<Overview />} />
            <Route path="applications" element={<ApplicationsList />} />
            <Route
              path="applications/:applicationId"
              element={<ApplicationDetail />}
            />
            <Route path="apply" element={<Apply />} />
            <Route path="tracking" element={<Tracking />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="support" element={<Support />} />
            <Route path="*" element={<UserNotFound />} />
          </Route>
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
