import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import authReducer from './authSlice'
import { useLogout } from './useLogout'

function LogoutProbe() {
  const logout = useLogout()
  return (
    <button type="button" onClick={logout}>
      Log out
    </button>
  )
}

describe('useLogout', () => {
  it('clears auth state and navigates home', async () => {
    const user = userEvent.setup()
    const store = configureStore({
      reducer: { auth: authReducer },
      preloadedState: {
        auth: { user: { email: 'a@b.com', role: 'user' } },
      },
    })

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/app']}>
          <Routes>
            <Route path="/app" element={<LogoutProbe />} />
            <Route path="/" element={<h1>Public home</h1>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    await user.click(screen.getByRole('button', { name: 'Log out' }))
    expect(store.getState().auth.user).toBeNull()
    expect(screen.getByRole('heading', { name: 'Public home' })).toBeInTheDocument()
  })
})
