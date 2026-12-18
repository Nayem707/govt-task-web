import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import NotFound from './NotFound'

describe('NotFound', () => {
  it('explains the missing page and links home', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'পৃষ্ঠা পাওয়া যায়নি' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'হোমে ফিরে যান' })).toHaveAttribute(
      'href',
      '/',
    )
  })
})
