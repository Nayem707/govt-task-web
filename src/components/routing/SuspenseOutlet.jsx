import { Suspense } from 'react'
import { Outlet } from 'react-router'
import RouteFallback from './RouteFallback.jsx'

/** Nested route outlet wrapped in Suspense for lazy page modules. */
export default function SuspenseOutlet() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Outlet />
    </Suspense>
  )
}
