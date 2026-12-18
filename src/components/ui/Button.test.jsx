import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renders a native button and handles clicks', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Save</Button>)

    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('renders a router link when to is provided', () => {
    render(
      <MemoryRouter>
        <Button to="/login">লগ ইন</Button>
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'লগ ইন' })).toHaveAttribute(
      'href',
      '/login',
    )
  })

  it('renders an anchor when href is provided', () => {
    render(
      <Button href="https://example.com" variant="outline">
        External
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'External' })).toHaveAttribute(
      'href',
      'https://example.com',
    )
  })
})
