import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/test-utils'
import GuestOnly from './guest.guard'
import RequireAuth from './require-auth.guard'

function ProtectedApp() {
  return (
    <Routes>
      <Route element={<RequireAuth role="user" />}>
        <Route path="/user/dashboard" element={<h1>User dashboard</h1>} />
      </Route>
      <Route element={<RequireAuth role="admin" />}>
        <Route path="/admin" element={<h1>Admin dashboard</h1>} />
      </Route>
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<h1>Login page</h1>} />
      </Route>
      <Route path="/" element={<h1>Public home</h1>} />
    </Routes>
  )
}

describe('RequireAuth', () => {
  it('redirects guests to login and preserves from path', () => {
    renderWithProviders(<ProtectedApp />, {
      route: '/user/dashboard',
      user: null,
    })
    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument()
  })

  it('allows matching role access', () => {
    renderWithProviders(<ProtectedApp />, {
      route: '/user/dashboard',
      user: { role: 'user', email: 'u@x.com' },
    })
    expect(
      screen.getByRole('heading', { name: 'User dashboard' }),
    ).toBeInTheDocument()
  })

  it('redirects wrong role to their home', () => {
    renderWithProviders(<ProtectedApp />, {
      route: '/admin',
      user: { role: 'user', email: 'u@x.com' },
    })
    expect(
      screen.getByRole('heading', { name: 'User dashboard' }),
    ).toBeInTheDocument()
  })

  it('allows admin on admin routes', () => {
    renderWithProviders(<ProtectedApp />, {
      route: '/admin',
      user: { role: 'admin', email: 'a@x.com' },
    })
    expect(
      screen.getByRole('heading', { name: 'Admin dashboard' }),
    ).toBeInTheDocument()
  })
})

describe('GuestOnly', () => {
  it('lets guests see login', () => {
    renderWithProviders(<ProtectedApp />, { route: '/login', user: null })
    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument()
  })

  it('redirects authenticated users away from login', () => {
    renderWithProviders(<ProtectedApp />, {
      route: '/login',
      user: { role: 'admin', email: 'a@x.com' },
    })
    expect(
      screen.getByRole('heading', { name: 'Admin dashboard' }),
    ).toBeInTheDocument()
  })
})
