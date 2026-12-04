import { Navigate } from 'react-router'
import SwipeDeck from '../components/SwipeDeck.jsx'
import { CLUBS } from '../data/clubs.js'
import { rankClubs } from '../lib/match.js'
import './SwipePage.css'

export default function SwipePage({ answers, matches, seen, onSwipe }) {
  if (!answers) return <Navigate to="/" replace />

  const remaining = rankClubs(CLUBS, answers).filter((c) => !seen.includes(c.id))
  if (remaining.length === 0) return <Navigate to="/matches" replace />

  return (
    <div className="swipe-page">
      <h1 className="sr-only">Swipe clubs</h1>
      <SwipeDeck cards={remaining} onSwipe={onSwipe} />
      <p className="swipe-page__count">
        {remaining.length} {remaining.length === 1 ? 'club' : 'clubs'} left · {matches.length} matched
      </p>
      <p className="swipe-page__note">
        Sample clubs (except Penn Spark). Drag, tap the buttons, or use the ← → keys.
      </p>
    </div>
  )
}
