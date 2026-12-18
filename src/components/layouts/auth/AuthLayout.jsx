import { Link, Outlet, useLocation } from 'react-router'
import { DisclaimerBanner, Footer, Header } from '../../navigation'

export default function AuthLayout() {
  const { pathname } = useLocation()

  if (pathname === '/login') {
    return (
      <div className="epassport-page text-ink-900 min-h-svh bg-white font-sans antialiased">
        <DisclaimerBanner />
        <Header />
        <Outlet />
        <img
          src="/images/footer_top_bg.png"
          alt=""
          aria-hidden="true"
          className="block h-auto w-full"
          loading="lazy"
          decoding="async"
        />
        <Footer />
      </div>
    )
  }

  return (
    <div className="grid min-h-svh place-items-center bg-slate-950 px-6 text-slate-100">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-6 block text-center font-semibold tracking-tight">
          Boilerplate
        </Link>
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
