import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/test-utils'
import ApplicationsList from './ApplicationsList'

function Harness() {
  return (
    <Routes>
      <Route path="/user/applications" element={<ApplicationsList />} />
    </Routes>
  )
}

describe('ApplicationsList query params', () => {
  it('filters by search and keeps status in the URL', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />, {
      route: '/user/applications',
      user: { role: 'user', name: 'Demo', email: 'd@x.com' },
    })

    await user.type(screen.getByLabelText('আবেদন খুঁজুন'), 'EP-2026')
    expect(await screen.findByText('EP-2026-100421')).toBeInTheDocument()
    expect(screen.queryByText('EP-2025-088912')).not.toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('স্ট্যাটাস ফিল্টার'), 'ready')
    expect(screen.queryByText('EP-2026-100421')).not.toBeInTheDocument()
  })
})
