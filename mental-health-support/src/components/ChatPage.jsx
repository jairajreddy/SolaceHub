import { Link } from 'react-router-dom'

const resources = [
  ['Take a pause', 'Try guided breathing or spend a few minutes practicing mindfulness.', '/selfcare'],
  ['Check in with yourself', 'Record how you feel and revisit recent check-ins in this browser.', '/check-in'],
  ['Find something to read', 'Explore short guides on stress, mindfulness, and reaching out.', '/articles'],
  ['Connect with the club', 'Contact the SolaceHub team with questions about the club.', '/contact'],
]

export default function ChatPage() {
  return <div className="well-page inner-page">
    <h1>Support guide</h1>
    <p>Find a place to start based on what would help today.</p>
    {resources.map(([title, text, to]) => <section className="well-panel" key={to}>
      <h2><Link className="well-link" to={to}>{title}</Link></h2>
      <p>{text}</p>
    </section>)}
  </div>
}
