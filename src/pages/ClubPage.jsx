import { Link, useParams } from 'react-router'
import ClubCard from '../components/ClubCard.jsx'
import { getClub } from '../data/clubs.js'
import { scoreClub } from '../lib/match.js'
import './ClubPage.css'

export default function ClubPage({ answers, matches, onToggleMatch }) {
  const { id } = useParams()
  const club = getClub(id)

  if (!club) {
    return (
      <section className="panel club-page__missing">
        <h1>Club not found</h1>
        <p>We couldn't find that club. It may have been a typo in the link.</p>
        <Link className="club-page__back" to="/matches">
          ← Back to matches
        </Link>
      </section>
    )
  }

  const saved = matches.includes(club.id)
  const score = answers ? scoreClub(club, answers) : null

  return (
    <div className="club-page">
      <Link className="club-page__back club-page__back--light" to="/matches">
        ← Back to matches
      </Link>
      <ClubCard club={club} score={score} />
      {!club.real && <p className="club-page__note">Sample club for this demo.</p>}
      <button
        type="button"
        className={`club-page__toggle${saved ? ' club-page__toggle--saved' : ''}`}
        onClick={() => onToggleMatch(club.id)}
        aria-pressed={saved}
      >
        {saved ? 'Remove from matches' : '♥ Save to matches'}
      </button>
    </div>
  )
}
