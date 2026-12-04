import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import ClubBadge from '../components/ClubBadge.jsx'
import GroupTabs from '../components/GroupTabs.jsx'
import { getGroup, GROUPS } from '../data/groups.js'
import { matchesQuery } from '../lib/search.js'
import './BrowsePage.css'

export default function BrowsePage({ clubs, matches }) {
  const [params] = useSearchParams()
  const group = getGroup(params.get('group'))
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    const c = { all: clubs.length }
    for (const g of GROUPS) c[g.id] = clubs.filter((club) => club.group === g.id).length
    return c
  }, [clubs])
  const byName = useMemo(() => [...clubs].sort((a, b) => a.name.localeCompare(b.name)), [clubs])

  const list = byName.filter((c) => (!group || c.group === group.id) && matchesQuery(c, query))

  return (
    <div className="browse">
      <GroupTabs active={group?.id} counts={counts} />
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
