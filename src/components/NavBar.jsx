import { Link, NavLink } from 'react-router'
import './NavBar.css'

export default function NavBar({ matchCount, onStartOver }) {
  return (
    <header className="nav">
      <Link className="nav__logo" to="/" aria-label="ClubSwipe home">
        Club<b>Swipe</b>
      </Link>
      <button type="button" className="nav__restart" onClick={onStartOver}>
        Start over
      </button>
      <nav className="nav__links" aria-label="Main">
        <NavLink to="/swipe" className="nav__link">
          Swipe
        </NavLink>
        <NavLink to="/browse" className="nav__link">
          Browse
        </NavLink>
        <NavLink to="/matches" className="nav__link">
          Matches
          <span className="nav__badge" aria-label={`${matchCount} matches`}>
            {matchCount}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}
