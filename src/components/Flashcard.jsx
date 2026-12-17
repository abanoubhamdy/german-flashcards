// One card. It draws the German side or the meaning side, and it does not
// keep any state of its own: the parent decides whether it is flipped, so
// the card stays a simple, predictable piece of UI.
export default function Flashcard({ card, flipped, onFlip }) {
  return (
    <button
      type="button"
      className={flipped ? 'flashcard is-flipped' : 'flashcard'}
      onClick={onFlip}
      aria-pressed={flipped}
      aria-label={flipped ? 'Show the German phrase' : 'Show the meaning'}
    >
      <span className="flashcard__inner">
        <span className="flashcard__face flashcard__face--front">
          <span className="flashcard__label">Deutsch</span>
          <span className="flashcard__de" dir="ltr" lang="de">
            {card.de}
          </span>
          <span className="flashcard__hint">Tap the card to see the meaning</span>
        </span>

        <span className="flashcard__face flashcard__face--back">
          <span className="flashcard__label">المعنى</span>
          <span className="flashcard__ar" dir="rtl" lang="ar">
            {card.ar}
          </span>
          <span className="flashcard__divider" aria-hidden="true" />
          <span className="flashcard__tr" dir="rtl" lang="ar">
            {card.tr}
          </span>
        </span>
      </span>
    </button>
  )
}
