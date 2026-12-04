import { Link, useNavigate } from 'react-router'
import ClubBadge from '../components/ClubBadge.jsx'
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
        <p className="matches__sub">Picky. Swipe right on a few, or save clubs while you browse.</p>
        <Link className="btn btn--primary matches__btn" to="/swipe">
          Back to swiping
        </Link>
        <Link className="btn btn--ghost matches__btn" to="/browse">
          Browse all clubs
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
              <ClubBadge club={c} />
              <span>
                <b>{c.name}</b>
                <small>
                  {c.sizeLabel} · {c.applicationRequired ? c.membership : 'Open to all'}
                </small>
              </span>
              {c.score != null && <span className="matches__pct">{c.score}%</span>}
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn--ghost matches__btn" onClick={swipeAgain}>
        Swipe again
      </button>
    </section>
  )
}
