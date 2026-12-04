import './ClubCard.css'

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// Visual card for one club. The swipe deck passes extra props
// (style, pointer handlers, stamp opacity) to make it draggable.
export default function ClubCard({
  club,
  score,
  className = '',
  stampYes = 0,
  stampNo = 0,
  ...rest
}) {
  const heroStyle = {
    background: `linear-gradient(160deg, ${club.color}, ${club.color}cc 60%, #000a)`,
  }

  return (
    <article className={`club-card ${className}`} {...rest}>
      <div className="club-card__hero" style={heroStyle}>
        <div className="club-card__mono" aria-hidden="true">
          {club.initials}
        </div>
        {score != null && <div className="club-card__pct">{score}% match</div>}
        <div className="club-card__stamp club-card__stamp--yes" style={{ opacity: stampYes }} aria-hidden="true">
          JOIN
        </div>
        <div className="club-card__stamp club-card__stamp--no" style={{ opacity: stampNo }} aria-hidden="true">
          PASS
        </div>
      </div>
      <div className="club-card__body">
        <h2>{club.name}</h2>
        <p className="club-card__desc">{club.description}</p>
        <div className="club-card__facts">
          <span className="club-card__fact">{club.hoursLabel}</span>
          <span
            className={`club-card__fact ${club.applicationRequired ? 'club-card__fact--app' : 'club-card__fact--open'}`}
          >
            {club.applicationRequired ? 'Application required' : 'Open to all'}
          </span>
          {[...club.tags, ...club.extras].map((t) => (
            <span key={t} className="club-card__fact">
              {capitalize(t)}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
