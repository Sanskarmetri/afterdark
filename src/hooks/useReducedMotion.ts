import { useCallback, useEffect, useState } from 'react'

const KEY = 'ad-reduced-motion'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    try {
      const saved = window.localStorage.getItem(KEY)
      if (saved !== null) return saved === 'true'
    } catch { /* ignore */ }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    try { window.localStorage.setItem(KEY, String(reduced)) } catch { /* ignore */ }
  }, [reduced])

  const toggle = useCallback(() => setReduced((value) => !value), [])
  return { reduced, toggle, setReduced }
}
