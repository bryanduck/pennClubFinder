import { Link, useNavigate } from 'react-router'
import { CLUBS } from '../data/clubs.js'
import { scoreClub } from '../lib/match.js'
import './MatchesPage.css'

export default function MatchesPage({ answers, matches, onResetDeck }) {
  const navigate = useNavigate()

  const list = CLUBS.filter((c) => matches.includes(c.id))
    .map((c) => ({ ...c, score: answers ? scoreClub(c, answers) : null }))
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))

  function swipeAgain() {
    onResetDeck()
    navigate('/swipe')
  }

  if (list.length === 0) {
    return (
      <section className="panel matches">
        <h1>No matches yet</h1>
        <p className="matches__sub">Picky. Head back to the deck and swipe right on a few.</p>
        <Link className="matches__btn" to="/swipe">
          Back to swiping
        </Link>
      </section>
    )
  }

  return (
    <section className="panel matches">
      <h1>
        You matched with {list.length} {list.length === 1 ? 'club' : 'clubs'}
      </h1>
      <p className="matches__sub">Sorted by how well they fit your answers.</p>
      <ul className="matches__list">
        {list.map((c) => (
          <li key={c.id}>
            <Link className="matches__row" to={`/club/${c.id}`}>
              <span className="matches__badge" style={{ background: c.color }} aria-hidden="true">
                {c.initials}
              </span>
              <span>
                <b>{c.name}</b>
                <small>
                  {c.hoursLabel} · {c.applicationRequired ? 'Application required' : 'Open to all'}
                </small>
              </span>
              {c.score != null && <span className="matches__pct">{c.score}%</span>}
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="matches__btn" onClick={swipeAgain}>
        Swipe again
      </button>
    </section>
  )
}
