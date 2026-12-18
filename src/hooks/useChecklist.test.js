import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useChecklist } from './useChecklist'

describe('useChecklist', () => {
  const items = ['a', 'b', 'c']

  it('tracks toggles and progress', () => {
    const { result } = renderHook(() => useChecklist(items))

    expect(result.current.completedCount).toBe(0)
    expect(result.current.progressPercent).toBe(0)

    act(() => {
      result.current.toggle('a')
      result.current.toggle('b')
    })

    expect(result.current.checkedItems.a).toBe(true)
    expect(result.current.completedCount).toBe(2)
    expect(result.current.progressPercent).toBe(67)

    act(() => {
      result.current.toggle('a')
    })

    expect(result.current.checkedItems.a).toBe(false)
    expect(result.current.completedCount).toBe(1)
  })

  it('handles an empty list without dividing by zero', () => {
    const { result } = renderHook(() => useChecklist([]))
    expect(result.current.progressPercent).toBe(0)
    expect(result.current.totalCount).toBe(0)
  })
})
