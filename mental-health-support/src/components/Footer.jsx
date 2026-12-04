import { Link } from 'react-router-dom'

export default function Footer() {
  return <footer className="site-footer">
    <span>SolaceHub Psychology Club</span>
    <nav aria-label="More from SolaceHub">
      <Link to="/chat">Support guide</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/premium">Premium care</Link>
    </nav>
  </footer>
}
