import { useState } from 'react'
import './ClubCard.css'

const MAX_TAGS = 4

// Visual card for one club. The swipe deck passes extra props
// (style, pointer handlers, stamp opacity) to make it draggable.
// `full` shows every tag and the whole description.
export default function ClubCard({
  club,
  score,
  full = false,
  className = '',
  stampYes = 0,
  stampNo = 0,
  ...rest
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = club.imageUrl && !imgFailed
  const tags = full ? club.tags : club.tags.slice(0, MAX_TAGS)
  const extraTags = club.tags.length - tags.length

  const heroStyle = {
    background: `linear-gradient(160deg, ${club.color}, ${club.color}cc 60%, #000a)`,
  }

  return (
    <article className={`club-card${full ? ' club-card--full' : ''} ${className}`} {...rest}>
      <div className="club-card__hero" style={heroStyle}>
        {showImage ? (
          <div className="club-card__logo">
            <img src={club.imageUrl} alt="" draggable="false" onError={() => setImgFailed(true)} />
          </div>
        ) : (
          <div className="club-card__mono" aria-hidden="true">
            {club.initials}
          </div>
        )}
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
        {club.description && <p className="club-card__desc">{club.description}</p>}
        <div className="club-card__facts">
          <span className="club-card__fact">{club.sizeLabel}</span>
          <span
            className={`club-card__fact ${club.applicationRequired ? 'club-card__fact--app' : 'club-card__fact--open'}`}
          >
            {club.applicationRequired ? club.membership : 'Open to all'}
          </span>
          {tags.map((t) => (
            <span key={t} className="club-card__fact">
              {t}
            </span>
          ))}
          {extraTags > 0 && <span className="club-card__fact">+{extraTags} more</span>}
        </div>
      </div>
    </article>
  )
}
