import { Link, useParams } from 'react-router'
import ClubCard from '../components/ClubCard.jsx'
import { getClub } from '../data/clubs.js'
import { getGroup } from '../data/groups.js'
import { scoreClub } from '../lib/match.js'
import './ClubPage.css'

const RECRUITING = {
  Fall: 'Recruits in the fall',
  Spring: 'Recruits in the spring',
  Both: 'Recruits fall and spring',
  Open: 'Recruits year-round',
}

export default function ClubPage({ answers, matches, onToggleMatch }) {
  const { id } = useParams()
  const club = getClub(id)

  if (!club) {
    return (
      <section className="panel club-page__missing">
        <h1>Club not found</h1>
        <p>We couldn't find that club. It may have been a typo in the link.</p>
        <Link className="club-page__back" to="/browse">
          ← Browse clubs
        </Link>
      </section>
    )
  }

  const saved = matches.includes(club.id)
  const score = answers ? scoreClub(club, answers) : null
  const group = getGroup(club.group)
  const facts = [
    RECRUITING[club.recruitingCycle],
    club.acceptingMembers ? 'Accepting members now' : null,
    club.founded ? `Founded ${club.founded.slice(0, 4)}` : null,
  ].filter(Boolean)

  return (
    <div className="club-page">
      <div className="club-page__top">
        <Link className="club-page__back club-page__back--light" to={saved ? '/matches' : '/browse'}>
          ← {saved ? 'Matches' : 'Browse'}
        </Link>
        <Link className="club-page__group" to={`/browse?group=${group.id}`}>
          {group.label}
        </Link>
      </div>
      <ClubCard club={club} score={score} full />
      {facts.length > 0 && <p className="club-page__facts">{facts.join(' · ')}</p>}
      <button
        type="button"
        className={`club-page__toggle${saved ? ' club-page__toggle--saved' : ''}`}
        onClick={() => onToggleMatch(club.id)}
        aria-pressed={saved}
      >
        {saved ? 'Remove from matches' : '♥ Save to matches'}
      </button>
      <a className="club-page__external" href={club.url} target="_blank" rel="noreferrer">
        View on Penn Clubs ↗
      </a>
      <p className="credit">Data from Penn Clubs and may be out of date.</p>
    </div>
  )
}
