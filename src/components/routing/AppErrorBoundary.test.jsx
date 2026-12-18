import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppErrorBoundary from './AppErrorBoundary'

function Boom() {
  throw new Error('boom')
}

describe('AppErrorBoundary', () => {
  it('renders a safe fallback when a child throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <AppErrorBoundary>
        <Boom />
      </AppErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('কিছু একটা ভুল হয়েছে')
    expect(screen.queryByText('boom')).not.toBeInTheDocument()
    spy.mockRestore()
  })

  it('can retry after a failure', async () => {
    const user = userEvent.setup()
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    let shouldThrow = true

    function Flaky() {
      if (shouldThrow) throw new Error('temporary')
      return <p>Recovered</p>
    }

    render(
      <AppErrorBoundary>
        <Flaky />
      </AppErrorBoundary>,
    )

    shouldThrow = false
    await user.click(screen.getByRole('button', { name: 'আবার চেষ্টা করুন' }))
    expect(screen.getByText('Recovered')).toBeInTheDocument()
    spy.mockRestore()
  })
})
