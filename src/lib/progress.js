// Pure helpers for the "I know this card" progress.
// Keeping this logic out of the components means it is easy to unit test
// and the components only have to worry about drawing.

export const STORAGE_KEY = 'german-flashcards:progress:v1'

/** A stable id for one card: lesson number + position in the lesson. */
export function cardKey(lessonNumber, cardIndex) {
  return `${lessonNumber}:${cardIndex}`
}

export function isKnown(progress, lessonNumber, cardIndex) {
  return progress[cardKey(lessonNumber, cardIndex)] === true
}

/** Returns a new progress object, never mutates the old one. */
export function setKnown(progress, lessonNumber, cardIndex, known) {
  const key = cardKey(lessonNumber, cardIndex)
  const next = { ...progress }
  if (known) {
    next[key] = true
  } else {
    delete next[key]
  }
  return next
}

export function knownInLesson(progress, lesson) {
  return lesson.cards.reduce(
    (total, _card, index) => (isKnown(progress, lesson.number, index) ? total + 1 : total),
    0,
  )
}

export function isLessonDone(progress, lesson) {
  return knownInLesson(progress, lesson) === lesson.cards.length
}

export function totalKnown(progress, lessons) {
  return lessons.reduce((total, lesson) => total + knownInLesson(progress, lesson), 0)
}

export function totalCards(lessons) {
  return lessons.reduce((total, lesson) => total + lesson.cards.length, 0)
}

/** Forget the known cards of one lesson. */
export function clearLesson(progress, lessonNumber) {
  const next = {}
  for (const [key, value] of Object.entries(progress)) {
    if (!key.startsWith(`${lessonNumber}:`)) next[key] = value
  }
  return next
}
