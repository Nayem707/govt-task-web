import { describe, expect, it } from 'vitest'
import {
  filterDemoApplications,
  getDemoApplication,
} from './demoData'

describe('user portal demo data helpers', () => {
  it('finds applications by id', () => {
    expect(getDemoApplication('EP-2026-100421')?.status).toBe('biometric')
    expect(getDemoApplication('missing')).toBeNull()
  })

  it('filters by status and search', () => {
    expect(filterDemoApplications({ status: 'ready' })).toHaveLength(1)
    expect(
      filterDemoApplications({ search: 'চট্টগ্রাম' })[0]?.id,
    ).toBe('EP-2025-088912')
    expect(filterDemoApplications({ status: 'draft' })).toHaveLength(0)
  })
})
