import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiFeather, FiMenu, FiX } from 'react-icons/fi'

const links = [
  ['Self-care', '/selfcare'], ['Articles', '/articles'],
  ['Community', '/community'], ['About', '/about'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="wordmark" to="/" onClick={() => setOpen(false)}>
          <FiFeather aria-hidden="true" /> SolaceHub
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open}
          aria-controls="nav-links" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div id="nav-links" className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <NavLink className="nav-checkin" to="/check-in" onClick={() => setOpen(false)}>Daily check-in</NavLink>
        </div>
      </nav>
    </header>
  )
}
