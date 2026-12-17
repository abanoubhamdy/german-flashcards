import { useState } from 'react'
import Flashcard from './Flashcard.jsx'
import ProgressBar from './ProgressBar.jsx'
import { isKnown, knownInLesson } from '../lib/progress.js'

// The study screen for one lesson: one card at a time, flip to see the
// meaning, mark it as known, then move to the next card.
export default function StudyView({ lesson, progress, onMark, onResetLesson, onBack }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const card = lesson.cards[index]
  const known = isKnown(progress, lesson.number, index)
  const knownCount = knownInLesson(progress, lesson)
  const finished = knownCount === lesson.cards.length
  const isLastCard = index === lesson.cards.length - 1

  function goTo(nextIndex) {
    setIndex(nextIndex)
    setFlipped(false)
  }

  function handleKnown() {
    onMark(lesson.number, index, !known)
    if (!known && !isLastCard) goTo(index + 1)
  }

  return (
    <section className="study">
      <div className="study__top">
        <button type="button" className="ghost" onClick={onBack}>
          All lessons
        </button>
        <span className="study__counter">
          Card {index + 1} of {lesson.cards.length}
        </span>
      </div>

      <header className="study__header">
        <p className="study__number">Lektion {lesson.number}</p>
        <h2 className="study__title">{lesson.title}</h2>
        <p className="study__title-ar" dir="rtl" lang="ar">
          {lesson.titleAr}
        </p>
      </header>

      <ProgressBar known={knownCount} total={lesson.cards.length} label="Known" />

      <Flashcard card={card} flipped={flipped} onFlip={() => setFlipped((value) => !value)} />

      <div className="study__actions">
        <button
          type="button"
          className={known ? 'button button--known' : 'button button--primary'}
          onClick={handleKnown}
        >
          {known ? 'Known, undo' : 'I know this card'}
        </button>
        <div className="study__nav">
          <button
            type="button"
            className="ghost"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
          >
            Previous
          </button>
          <button
            type="button"
            className="ghost"
            onClick={() => goTo(index + 1)}
            disabled={isLastCard}
          >
            Next
          </button>
        </div>
      </div>

      {finished ? (
        <div className="study__done">
          <p>All three cards of this lesson are marked known.</p>
          <div className="study__done-actions">
            <button type="button" className="ghost" onClick={() => goTo(0)}>
              Go through it again
            </button>
            <button type="button" className="ghost" onClick={() => onResetLesson(lesson.number)}>
              Clear this lesson
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
