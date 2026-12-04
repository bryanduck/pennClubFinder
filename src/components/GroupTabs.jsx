import { Link } from 'react-router'
import { GROUPS } from '../data/groups.js'
import './GroupTabs.css'

// Horizontal, scrollable row of group tabs. `counts` maps group id to the
// number of clubs shown for it; `all` is the total.
export default function GroupTabs({ active, counts, label = 'Club groups' }) {
  const tabs = [{ id: null, label: 'All' }, ...GROUPS]
  return (
    <nav className="group-tabs" aria-label={label}>
      {tabs.map((g) => {
        const isActive = (active ?? null) === g.id
        return (
          <Link
            key={g.id ?? 'all'}
            to={g.id ? `?group=${g.id}` : '.'}
            className={`group-tabs__tab${isActive ? ' group-tabs__tab--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            replace
          >
            {g.label}
            {counts && <span className="group-tabs__count">{counts[g.id ?? 'all'] ?? 0}</span>}
          </Link>
        )
      })}
    </nav>
  )
}
