import { useCallback, useMemo, useState } from 'react'

/** Toggle map + progress for document/checklist UIs. */
export function useChecklist(items) {
  const [checkedItems, setCheckedItems] = useState({})

  const toggle = useCallback((item) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }))
  }, [])

  const { completedCount, totalCount, progressPercent } = useMemo(() => {
    const total = items.length
    const completed = items.filter((item) => checkedItems[item]).length
    return {
      completedCount: completed,
      totalCount: total,
      progressPercent:
        total > 0 ? Math.round((completed / total) * 100) : 0,
    }
  }, [checkedItems, items])

  return {
    checkedItems,
    toggle,
    completedCount,
    totalCount,
    progressPercent,
  }
}
