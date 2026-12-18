import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import PageBreadcrumb from './PageBreadcrumb'

describe('PageBreadcrumb', () => {
  it('exposes a breadcrumb nav with home link and current page', () => {
    render(
      <MemoryRouter>
        <PageBreadcrumb current="যোগাযোগ" />
      </MemoryRouter>,
    )

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'হোম' })).toHaveAttribute('href', '/')
    expect(screen.getByText('যোগাযোগ')).toBeInTheDocument()
  })
})
