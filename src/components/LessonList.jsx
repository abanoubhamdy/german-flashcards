import { isKnown, knownInLesson } from '../lib/progress.js'

// The home screen: every lesson with how many of its three cards you know.
export default function LessonList({ lessons, progress, onOpen }) {
  return (
    <ul className="lesson-list">
      {lessons.map((lesson) => {
        const known = knownInLesson(progress, lesson)
        const done = known === lesson.cards.length

        return (
          <li key={lesson.number}>
            <button
              type="button"
              className={done ? 'lesson lesson--done' : 'lesson'}
              onClick={() => onOpen(lesson.number)}
            >
              <span className="lesson__number">Lektion {lesson.number}</span>
              <span className="lesson__title">{lesson.title}</span>
              <span className="lesson__title-ar" dir="rtl" lang="ar">
                {lesson.titleAr}
              </span>
              <span className="lesson__dots" aria-hidden="true">
                {lesson.cards.map((_card, index) => (
                  <span
                    key={index}
                    className={
                      isKnown(progress, lesson.number, index) ? 'dot dot--known' : 'dot'
                    }
                  />
                ))}
              </span>
              <span className="lesson__count">
                {known} / {lesson.cards.length}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
