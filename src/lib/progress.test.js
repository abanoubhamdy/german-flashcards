import { describe, expect, it } from 'vitest'
import {
  clearLesson,
  isKnown,
  isLessonDone,
  knownInLesson,
  setKnown,
  totalKnown,
} from './progress.js'
import lessons from '../data/lessons.js'

const oneLesson = lessons[0]

describe('progress helpers', () => {
  it('marks a card as known and can undo it', () => {
    const afterMark = setKnown({}, 1, 0, true)
    expect(isKnown(afterMark, 1, 0)).toBe(true)

    const afterUndo = setKnown(afterMark, 1, 0, false)
    expect(isKnown(afterUndo, 1, 0)).toBe(false)
    expect(afterUndo).toEqual({})
  })

  it('does not change the object it was given', () => {
    const before = {}
    setKnown(before, 1, 0, true)
    expect(before).toEqual({})
  })

  it('counts the known cards of a lesson and of the whole app', () => {
    let progress = setKnown({}, 1, 0, true)
    progress = setKnown(progress, 1, 2, true)
    expect(knownInLesson(progress, oneLesson)).toBe(2)
    expect(isLessonDone(progress, oneLesson)).toBe(false)

    progress = setKnown(progress, 1, 1, true)
    expect(isLessonDone(progress, oneLesson)).toBe(true)
    expect(totalKnown(progress, lessons)).toBe(3)
  })

  it('clears only the lesson that was asked for', () => {
    let progress = setKnown({}, 1, 0, true)
    progress = setKnown(progress, 2, 0, true)

    const cleared = clearLesson(progress, 1)
    expect(isKnown(cleared, 1, 0)).toBe(false)
    expect(isKnown(cleared, 2, 0)).toBe(true)
  })
})
