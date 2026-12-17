import { useEffect, useState } from 'react'
import lessons from './data/lessons.js'
import { useProgress } from './hooks/useProgress.js'
import LessonList from './components/LessonList.jsx'
import StudyView from './components/StudyView.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import { totalCards, totalKnown } from './lib/progress.js'

// The lesson is kept in the URL hash (#/lesson/3) so the browser back button
// works and a lesson can be opened from a link. The app itself stays a single
// page with no router dependency.
function lessonFromHash() {
  const match = window.location.hash.match(/^#\/lesson\/(\d+)$/)
  return match ? Number(match[1]) : null
}

export default function App() {
  const { progress, markCard, resetLesson, resetAll } = useProgress()
  const [openLesson, setOpenLesson] = useState(lessonFromHash)

  useEffect(() => {
    function handleHashChange() {
      setOpenLesson(lessonFromHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function showLesson(number) {
    window.location.hash = `#/lesson/${number}`
    setOpenLesson(number)
  }

  function showList() {
    window.location.hash = ''
    setOpenLesson(null)
  }

  const lesson = lessons.find((item) => item.number === openLesson) || null
  const known = totalKnown(progress, lessons)
  const total = totalCards(lessons)

  return (
    <div className="app">
      <main className="app__main">
        {lesson ? (
          <StudyView
            key={lesson.number}
            lesson={lesson}
            progress={progress}
            onMark={markCard}
            onResetLesson={resetLesson}
            onBack={showList}
          />
        ) : (
          <>
            <header className="home__header">
              <h1 className="home__title">
                German Flashcards
                <span className="home__title-ar" dir="rtl" lang="ar">
                  كروت الألماني
                </span>
              </h1>
              <p className="home__subtitle">
                Three phrases from each lesson on my channel: the German phrase, the meaning in
                Arabic, and how to say it.
              </p>
              <ProgressBar known={known} total={total} label="Cards you know" />
            </header>

            <LessonList lessons={lessons} progress={progress} onOpen={showLesson} />

            {known > 0 ? (
              <button type="button" className="ghost home__reset" onClick={resetAll}>
                Clear all progress
              </button>
            ) : null}
          </>
        )}
      </main>

      <footer className="app__footer">
        Works offline. Your progress stays on this device.
      </footer>
    </div>
  )
}
