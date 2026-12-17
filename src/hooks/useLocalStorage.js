import { useEffect, useState } from 'react'

// A small custom hook: it behaves like useState, but the value survives a
// reload because it is mirrored into localStorage.
//
// The lazy initialiser runs only once, on the first render, so we read
// localStorage exactly one time instead of on every render.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      // Private mode, storage disabled, or broken JSON: fall back quietly.
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Nothing useful to do here: the app still works for this session.
    }
  }, [key, value])

  return [value, setValue]
}
