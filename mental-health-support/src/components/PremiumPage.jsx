import { Link } from 'react-router-dom'

export default function PremiumPage() {
  return <div className="well-page inner-page">
    <h1>Premium care</h1>
    <section className="well-panel">
      <h2>Ask about support options</h2>
      <p className="mb-4">For questions about consultations or club offerings, contact the SolaceHub team.</p>
      <Link className="well-button" to="/contact">Contact the team</Link>
    </section>
  </div>
}
