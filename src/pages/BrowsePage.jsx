import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import ClubBadge from '../components/ClubBadge.jsx'
import GroupTabs from '../components/GroupTabs.jsx'
import { CLUBS } from '../data/clubs.js'
import { getGroup, GROUPS } from '../data/groups.js'
import './BrowsePage.css'

const COUNTS = { all: CLUBS.length }
for (const g of GROUPS) COUNTS[g.id] = CLUBS.filter((c) => c.group === g.id).length

const BY_NAME = [...CLUBS].sort((a, b) => a.name.localeCompare(b.name))

export default function BrowsePage({ matches }) {
  const [params] = useSearchParams()
  const group = getGroup(params.get('group'))
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const list = BY_NAME.filter(
    (c) =>
      (!group || c.group === group.id) &&
      (!q ||
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))),
  )

  return (
    <div className="browse">
      <GroupTabs active={group?.id} counts={COUNTS} />
      <section className="panel browse__panel">
        <div className="browse__head">
          <h1>{group ? group.label : 'All clubs'}</h1>
          <Link className="browse__swipe" to={group ? `/swipe?group=${group.id}` : '/swipe'}>
            Swipe {group ? 'these' : 'all'} →
          </Link>
        </div>
        <label className="browse__search">
          <span className="sr-only">Search clubs</span>
          <input
            type="search"
            placeholder="Search by name, description or tag"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <p className="browse__meta">
          {list.length} {list.length === 1 ? 'club' : 'clubs'}
        </p>
        {list.length === 0 ? (
          <p className="browse__empty">No clubs match “{query}”.</p>
        ) : (
          <ul className="browse__list">
            {list.map((c) => (
              <li key={c.id}>
                <Link className="browse__row" to={`/club/${c.id}`}>
                  <ClubBadge club={c} />
                  <span className="browse__text">
                    <b>{c.name}</b>
                    <small>
                      {c.sizeLabel} · {c.applicationRequired ? c.membership : 'Open to all'}
                    </small>
                  </span>
                  {matches.includes(c.id) && (
                    <span className="browse__heart" aria-label="In your matches">
                      ♥
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <p className="credit">
        Data from <a href="https://pennclubs.com" target="_blank" rel="noreferrer">Penn Clubs</a>
      </p>
    </div>
  )
}
