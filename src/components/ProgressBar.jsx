export default function ProgressBar({ known, total, label }) {
  const percent = total === 0 ? 0 : Math.round((known / total) * 100)

  return (
    <div className="progress">
      {label ? <span className="progress__label">{label}</span> : null}
      <div
        className="progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={known}
        aria-label={label || 'Cards you know'}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
      <span className="progress__count">
        {known} / {total}
      </span>
    </div>
  )
}
