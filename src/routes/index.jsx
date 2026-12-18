import { lazy, Suspense } from 'react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { PublicLayout } from '../components/layouts/public'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'
import { authRoutes } from './auth.route'
import { dashRoutes } from './dash.route'
import { publicRoutes } from './public.route'

const NotFound = lazy(() =>
  import('../pages/public/not-found').then((m) => ({ default: m.NotFound })),
)

const AccessibilityMenu = lazy(() =>
  import('../features/accessibility/AccessibilityMenu.jsx'),
)

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Instant jump avoids smooth-scroll work on every navigation (INP/TBT).
    window.scrollTo(0, 0)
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
      <Suspense fallback={null}>
        <AccessibilityMenu />
      </Suspense>
    </BrowserRouter>
  )
}
