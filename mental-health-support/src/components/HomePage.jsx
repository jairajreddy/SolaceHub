import { Link } from 'react-router-dom'
import { FiArrowRight, FiBookOpen, FiFeather, FiHeart, FiMessageCircle } from 'react-icons/fi'

const features = [
  { title: 'Self-care tools', text: 'Take a breather with guided exercises and simple ways to reset.', to: '/selfcare', icon: FiFeather },
  { title: 'Articles', text: 'Explore practical reads on stress, mindfulness, and emotional wellbeing.', to: '/articles', icon: FiBookOpen },
  { title: 'Community', text: 'Share a thought or find encouragement from someone going through a similar day.', to: '/community', icon: FiMessageCircle },
]

export default function HomePage() {
  return (
    <div className="well-page home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <h1>A little space<br />to <em>feel better.</em></h1>
          <p>Check in with yourself, find a moment of calm, or reach out to the SolaceHub community.</p>
          <div className="hero-actions">
            <Link className="well-button" to="/check-in">Check in with yourself <FiArrowRight aria-hidden="true" /></Link>
            <Link className="well-link" to="/selfcare">Explore self-care</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="/forest.jpg" alt="Sunlight filtering through a green forest" fetchPriority="high" />
          <Link className="hero-prompt" to="/check-in">
            <FiHeart aria-hidden="true" />
            <span>How are you feeling today?</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section aria-labelledby="explore-heading">
        <h2 id="explore-heading">Find what you need today</h2>
        <div className="feature-grid">
          {features.map(({ title, text, to, icon }) => {
            const Icon = icon
            return (
              <Link className="feature-card" to={to} key={to}>
                <span className="feature-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <FiArrowRight aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
