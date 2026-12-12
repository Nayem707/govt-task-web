import { Outlet } from 'react-router'
import {
  DisclaimerBanner,
  Footer,
  Header,
} from '../../../pages/public/landing/components'

export default function EPassportLayout() {
  return (
    <div className="epassport-page min-h-svh bg-white font-sans text-ink-900 antialiased">
      <DisclaimerBanner />
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
