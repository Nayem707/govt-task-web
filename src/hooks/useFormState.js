import { useCallback, useState } from 'react'

/** Local object-form state with per-field change handlers (UI-only forms). */
export function useFormState(initialValues) {
  const [values, setValues] = useState(initialValues)

  const updateField = useCallback((field) => {
    return (event) => {
      const next = event?.target?.value ?? event
      setValues((current) => ({ ...current, [field]: next }))
    }
  }, [])

  const reset = useCallback(() => {
    setValues(initialValues)
  }, [initialValues])

  return { values, setValues, updateField, reset }
}
