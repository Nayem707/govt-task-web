import { lazy } from 'react'
import { Route } from 'react-router'
import { PublicLayout } from '../components/layouts/public'
import RouteError from '../components/routing/RouteError.jsx'
import SuspenseOutlet from '../components/routing/SuspenseOutlet.jsx'

const Landing = lazy(() =>
  import('../pages/public/landing').then((m) => ({ default: m.Landing })),
)
const Steps = lazy(() =>
  import('../pages/public/steps').then((m) => ({ default: m.Steps })),
)
const Urgent = lazy(() =>
  import('../pages/public/urgent').then((m) => ({ default: m.Urgent })),
)
const Instructions = lazy(() =>
  import('../pages/public/instructions').then((m) => ({
    default: m.Instructions,
  })),
)
const Fees = lazy(() =>
  import('../pages/public/fees').then((m) => ({ default: m.Fees })),
)
const Status = lazy(() =>
  import('../pages/public/status').then((m) => ({ default: m.Status })),
)
const Services = lazy(() =>
  import('../pages/public/services').then((m) => ({ default: m.Services })),
)
const Contact = lazy(() =>
  import('../pages/public/contact').then((m) => ({ default: m.Contact })),
)
const About = lazy(() =>
  import('../pages/public/about').then((m) => ({ default: m.About })),
)
export const publicRoutes = (
  <Route element={<PublicLayout />} errorElement={<RouteError />}>
    <Route element={<SuspenseOutlet />}>
      <Route index element={<Landing />} />
      <Route path="steps" element={<Steps />} />
      <Route path="urgent" element={<Urgent />} />
      <Route path="instructions" element={<Instructions />} />
      <Route path="fees" element={<Fees />} />
      <Route path="status" element={<Status />} />
      <Route path="services" element={<Services />} />
      <Route path="contact" element={<Contact />} />
      <Route path="about" element={<About />} />
    </Route>
  </Route>
)
