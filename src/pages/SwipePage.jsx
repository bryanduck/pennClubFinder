import { useMemo, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import GroupTabs from '../components/GroupTabs.jsx'
import SwipeDeck from '../components/SwipeDeck.jsx'
import { CLUBS } from '../data/clubs.js'
import { getGroup, GROUPS } from '../data/groups.js'
import { rankClubs } from '../lib/match.js'
import { matchesQuery } from '../lib/search.js'
import './SwipePage.css'

export default function SwipePage({ answers, matches, seen, onSwipe }) {
  const [params] = useSearchParams()
  const group = getGroup(params.get('group'))
  const ranked = useMemo(() => (answers ? rankClubs(CLUBS, answers) : []), [answers])
  const [query, setQuery] = useState('')

  if (!answers) return <Navigate to="/" replace />

  const unseen = ranked.filter((c) => !seen.includes(c.id))
  if (unseen.length === 0) return <Navigate to="/matches" replace />

  const searched = unseen.filter((c) => matchesQuery(c, query))
  const remaining = group ? searched.filter((c) => c.group === group.id) : searched

  const counts = { all: searched.length }
  for (const g of GROUPS) counts[g.id] = searched.filter((c) => c.group === g.id).length

  return (
    <div className="swipe-page">
      <h1 className="sr-only">Swipe clubs{group ? `: ${group.label}` : ''}</h1>
      <label className="swipe-page__search">
        <span className="sr-only">Search clubs to swipe</span>
        <input
          type="search"
          placeholder="Search clubs"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <GroupTabs active={group?.id} counts={counts} label="Swipe a group" />
      {remaining.length === 0 && query.trim() ? (
        <section className="panel swipe-page__done">
          <h2>No clubs match “{query.trim()}”</h2>
          <p>{group ? `Try All groups, or a different search.` : 'Try a different search.'}</p>
          <button type="button" className="btn btn--ghost swipe-page__btn" onClick={() => setQuery('')}>
            Clear search
          </button>
        </section>
      ) : remaining.length === 0 ? (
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
