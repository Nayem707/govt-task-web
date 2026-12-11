import { BrowserRouter, Routes } from 'react-router'
import { authRoutes } from './auth.route'
import { dashRoutes } from './dash.route'
import { publicRoutes } from './public.route'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {publicRoutes}
        {authRoutes}
        {dashRoutes}
      </Routes>
    </BrowserRouter>
  )
}
