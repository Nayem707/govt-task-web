import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import FormField from './FormField'

describe('FormField', () => {
  it('associates the label with the control id', () => {
    render(
      <FormField id="full-name" label="পূর্ণ নাম">
        <input id="full-name" />
      </FormField>,
    )

    expect(screen.getByLabelText('পূর্ণ নাম')).toBeInTheDocument()
  })

  it('announces validation errors', () => {
    render(
      <FormField id="email" label="ইমেইল" error="সঠিক ইমেইল দিন">
        <input id="email" />
      </FormField>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('সঠিক ইমেইল দিন')
  })
})
