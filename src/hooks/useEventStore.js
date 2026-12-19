import { useCallback, useEffect, useState } from 'react'

/*
 * useEventStore — tiny local-storage backed store for the demo.
 * Only booleans are stored (registered / interested / bookmarked per event);
 * displayed counters are always derived as base + flag, so repeated clicks,
 * rapid double-clicks or reloads can never inflate a counter twice.
 */
export const STORAGE_KEY = 'campusverse:v1'

function loadFlags() {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function useEventStore() {
  const [flags, setFlags] = useState(loadFlags)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flags))
    } catch {
      /* storage may be unavailable (private mode) — state still works in memory */
    }
  }, [flags])

  const toggleInterested = useCallback((id) => {
    setFlags((prev) => {
      const current = prev[id] ?? {}
      return { ...prev, [id]: { ...current, interested: !current.interested } }
    })
  }, [])

  const toggleBookmark = useCallback((id) => {
    setFlags((prev) => {
      const current = prev[id] ?? {}
      return { ...prev, [id]: { ...current, bookmarked: !current.bookmarked } }
    })
  }, [])

  /* Idempotent: registering an already-registered event is a no-op. */
  const register = useCallback((id) => {
    setFlags((prev) => {
      if (prev[id]?.registered) return prev
      return { ...prev, [id]: { ...prev[id], registered: true } }
    })
  }, [])

  return { flags, toggleInterested, toggleBookmark, register }
}
