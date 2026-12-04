import { useMemo } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import GroupTabs from '../components/GroupTabs.jsx'
import SwipeDeck from '../components/SwipeDeck.jsx'
import { CLUBS } from '../data/clubs.js'
import { getGroup, GROUPS } from '../data/groups.js'
import { rankClubs } from '../lib/match.js'
import './SwipePage.css'

export default function SwipePage({ answers, matches, seen, onSwipe }) {
  const [params] = useSearchParams()
  const group = getGroup(params.get('group'))
  const ranked = useMemo(() => (answers ? rankClubs(CLUBS, answers) : []), [answers])

  if (!answers) return <Navigate to="/" replace />

  const unseen = ranked.filter((c) => !seen.includes(c.id))
  const remaining = group ? unseen.filter((c) => c.group === group.id) : unseen
  if (unseen.length === 0) return <Navigate to="/matches" replace />

  const counts = { all: unseen.length }
  for (const g of GROUPS) counts[g.id] = unseen.filter((c) => c.group === g.id).length

  return (
    <div className="swipe-page">
      <h1 className="sr-only">Swipe clubs{group ? `: ${group.label}` : ''}</h1>
      <GroupTabs active={group?.id} counts={counts} label="Swipe a group" />
      {remaining.length === 0 ? (
        <section className="panel swipe-page__done">
          <h2>That's every {group.label} club</h2>
          <p>Pick another group above, or see who you matched with.</p>
          <Link className="btn btn--primary swipe-page__btn" to="/matches">
            See matches
          </Link>
        </section>
      ) : (
        <>
          <SwipeDeck cards={remaining} onSwipe={onSwipe} />
          <p className="swipe-page__count">
            {remaining.length} {remaining.length === 1 ? 'club' : 'clubs'} left · {matches.length} matched
          </p>
        </>
      )}
      <p className="credit">
        Real clubs, data from{' '}
        <a href="https://pennclubs.com" target="_blank" rel="noreferrer">
          Penn Clubs
        </a>
        . Drag, tap the buttons, or use the ← → keys.
      </p>
    </div>
  )
}
