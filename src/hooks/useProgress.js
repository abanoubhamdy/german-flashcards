import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage.js'
import { STORAGE_KEY, clearLesson, setKnown } from '../lib/progress.js'

// One hook for the whole app: it owns where the progress lives (localStorage)
// and gives the components small functions to change it.
export function useProgress() {
  const [progress, setProgress] = useLocalStorage(STORAGE_KEY, {})

  const markCard = useCallback(
    (lessonNumber, cardIndex, known) => {
      setProgress((current) => setKnown(current, lessonNumber, cardIndex, known))
    },
    [setProgress],
  )

  const resetLesson = useCallback(
    (lessonNumber) => {
      setProgress((current) => clearLesson(current, lessonNumber))
    },
    [setProgress],
  )

  const resetAll = useCallback(() => {
    setProgress({})
  }, [setProgress])

  return { progress, markCard, resetLesson, resetAll }
}
