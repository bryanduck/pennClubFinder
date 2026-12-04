import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import './NavBar.css'

// Drop the Penn logo at public/penn-logo.svg; until then it stays hidden.
const PENN_LOGO = '/penn-logo.svg'

export default function NavBar({ matchCount, onStartOver }) {
  const [logoMissing, setLogoMissing] = useState(false)

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link className="nav__logo" to="/" aria-label="ClubSwipe home">
          {logoMissing ? (
            <span className="nav__dot" aria-hidden="true" />
          ) : (
            <img
              className="nav__penn"
              src={PENN_LOGO}
              alt=""
              onError={() => setLogoMissing(true)}
            />
          )}
          ClubSwipe
        </Link>
        <nav className="nav__links" aria-label="Main">
          <NavLink to="/swipe" className="nav__link">
            Swipe
          </NavLink>
          <NavLink to="/browse" className="nav__link">
            Browse
          </NavLink>
          <NavLink to="/matches" className="nav__link">
            Matches
            {matchCount > 0 && (
              <span className="nav__badge" aria-label={`${matchCount} matches`}>
                {matchCount}
              </span>
            )}
          </NavLink>
        </nav>
        <button type="button" className="nav__restart" onClick={onStartOver}>
          Start over
        </button>
      </div>
    </header>
  )
}
