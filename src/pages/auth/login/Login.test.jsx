import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/test-utils'
import Login from './Login'

function LoginHarness() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/user/dashboard" element={<h1>User home</h1>} />
      <Route path="/admin" element={<h1>Admin home</h1>} />
    </Routes>
  )
}

describe('Login', () => {
  it('shows a validation alert for empty fields', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginHarness />, { route: '/login' })

    await user.click(
      screen.getByRole('button', { name: /ব্যবহারকারী হিসেবে প্রবেশ করুন/ }),
    )

    expect(screen.getByRole('alert')).toHaveTextContent(/ইমেইল ও পাসওয়ার্ড/)
    expect(screen.queryByRole('heading', { name: 'User home' })).not.toBeInTheDocument()
  })

  it('signs in a demo user and lands on /user/dashboard', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<LoginHarness />, { route: '/login' })

    await user.type(screen.getByLabelText('ইমেইল'), 'citizen@example.com')
    await user.type(screen.getByLabelText('পাসওয়ার্ড'), 'secret')
    await user.click(
      screen.getByRole('button', { name: /ব্যবহারকারী হিসেবে প্রবেশ করুন/ }),
    )

    expect(screen.getByRole('heading', { name: 'User home' })).toBeInTheDocument()
    expect(store.getState().auth.user).toMatchObject({
      email: 'citizen@example.com',
      role: 'user',
    })
  })

  it('toggles password visibility', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginHarness />, { route: '/login' })

    const password = screen.getByLabelText('পাসওয়ার্ড')
    expect(password).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'পাসওয়ার্ড দেখান' }))
    expect(password).toHaveAttribute('type', 'text')
  })
})
