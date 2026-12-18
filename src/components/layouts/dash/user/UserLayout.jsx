import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import UserDashHeader from '../../../navigation/dash/UserDashHeader.jsx'
import UserSidebar from '../../../navigation/dash/UserSidebar.jsx'

export default function UserLayout() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuPath, setMenuPath] = useState(location.pathname)

  if (location.pathname !== menuPath) {
    setMenuPath(location.pathname)
    if (mobileOpen) setMobileOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <div className="epassport-page text-ink-900 min-h-svh bg-slate-50">
      <UserSidebar />
      <UserSidebar
        variant="mobile"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="sm:ml-20 lg:ml-[280px]">
        <UserDashHeader onMenuOpen={() => setMobileOpen(true)} />
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
