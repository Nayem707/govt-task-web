import { useEffect } from 'react'
import { BrowserRouter, Routes, useLocation } from 'react-router'
import { authRoutes } from './auth.route'
import { dashRoutes } from './dash.route'
import { publicRoutes } from './public.route'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {publicRoutes}
        {authRoutes}
        {dashRoutes}
      </Routes>
    </BrowserRouter>
  )
}
