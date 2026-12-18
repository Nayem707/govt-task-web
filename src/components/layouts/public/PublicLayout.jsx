import { Outlet } from 'react-router'
import { EPassportChrome } from '../shared'

export default function PublicLayout() {
  return (
    <EPassportChrome>
      <Outlet />
    </EPassportChrome>
  )
}
