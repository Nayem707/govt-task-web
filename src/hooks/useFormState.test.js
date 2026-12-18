import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useFormState } from './useFormState'

describe('useFormState', () => {
  it('exposes initial values and updates fields from events', () => {
    const { result } = renderHook(() =>
      useFormState({ name: '', email: '' }),
    )

    expect(result.current.values).toEqual({ name: '', email: '' })

    act(() => {
      result.current.updateField('name')({ target: { value: 'Ada' } })
    })

    expect(result.current.values.name).toBe('Ada')
  })

  it('accepts raw values and resets to the initial object', () => {
    const initial = { count: 1 }
    const { result } = renderHook(() => useFormState(initial))

    act(() => {
      result.current.updateField('count')(3)
    })
    expect(result.current.values.count).toBe(3)

    act(() => {
      result.current.reset()
    })
    expect(result.current.values).toEqual(initial)
  })
})
