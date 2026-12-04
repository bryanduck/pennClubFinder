import { useState } from 'react'
import './ClubBadge.css'

// Small square logo for list rows. Falls back to initials when the club
// has no logo or the image fails to load.
export default function ClubBadge({ club }) {
  const [failed, setFailed] = useState(false)
  const showImage = club.imageUrl && !failed

  return (
    <span
      className={`club-badge${showImage ? ' club-badge--img' : ''}`}
      style={showImage ? undefined : { background: club.color }}
      aria-hidden="true"
    >
      {showImage ? (
        <img src={club.imageUrl} alt="" loading="lazy" draggable="false" onError={() => setFailed(true)} />
      ) : (
        club.initials
      )}
    </span>
  )
}
