import { lazy } from 'react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { PublicLayout } from '../components/layouts/public'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'
import { AccessibilityMenu } from '../features/accessibility'
import { authRoutes } from './auth.route'
import { dashRoutes } from './dash.route'
import { publicRoutes } from './public.route'

const NotFound = lazy(() =>
  import('../pages/public/not-found').then((m) => ({ default: m.NotFound })),
)

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

/**
 * Route modules stay separate (public / auth / dash).
 * Lazy page loading + Suspense live inside each module via SuspenseOutlet.
 * Catch-all 404 is registered last so it never steals real routes.
 */
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {publicRoutes}
        {authRoutes}
        {dashRoutes}
        <Route element={<PublicLayout />} errorElement={<RouteError />}>
          <Route element={<SuspenseOutlet />}>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
      <AccessibilityMenu />
    </BrowserRouter>
  )
}
