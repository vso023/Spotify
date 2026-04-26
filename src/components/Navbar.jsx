import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import '../styles/Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="3" fill="var(--accent)"/>
        </svg>
        <span className="navbar__brand">SONIC<em>3D</em></span>
      </Link>

      <form className="navbar__search" onSubmit={handleSubmit}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Artistas, canciones, álbumes..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </form>

      <nav className="navbar__links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Inicio</Link>
        <Link to="/search" className={location.pathname === '/search' ? 'active' : ''}>Explorar</Link>
      </nav>
    </nav>
  )
}
