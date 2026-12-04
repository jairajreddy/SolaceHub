import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const phases = [
  { label: 'Breathe in gently', seconds: 4 },
  { label: 'Breathe out slowly', seconds: 6 },
]
const prompts = [
  'I am allowed to take space and rest.',
  'My feelings are valid and important.',
  'I am growing even on difficult days.',
  'I can start with one small step.',
]

export default function SelfCarePage() {
  const [phase, setPhase] = useState(null)
  const [prompt, setPrompt] = useState(0)
  useEffect(() => {
    if (phase === null || phase === phases.length) return
    const timer = setTimeout(() => setPhase(phase + 1), phases[phase].seconds * 1000)
    return () => clearTimeout(timer)
  }, [phase])
  const running = phase !== null && phase < phases.length
  const breathingText = running
    ? phases[phase].label
    : phase === null ? 'Take one slow breath at a pace that feels comfortable.' : 'Take a moment to notice how you feel.'

  return <div className="well-page inner-page">
    <h1>Self-care tools</h1>
    <p>Try a brief exercise or make time for a longer pause.</p>
    <section className="well-panel">
      <h2>Guided breathing</h2>
      <p role="status" className="mb-4">{breathingText}</p>
      <button className="well-button" onClick={() => setPhase(running ? null : 0)}>
        {running ? 'Stop exercise' : 'Start breathing exercise'}
      </button>
    </section>
    <section className="well-panel">
      <h2>Daily affirmation</h2>
      <p className="mb-4" aria-live="polite">{prompts[prompt]}</p>
      <button className="well-link" onClick={() => setPrompt((prompt + 1) % prompts.length)}>Read another affirmation</button>
    </section>
    <section className="well-panel">
      <h2>Five minutes of mindfulness</h2>
      <p>Sit comfortably and notice your breath. When your attention wanders, bring it back gently. You can also scan from head to toe and notice where you’re holding tension.</p>
    </section>
    <section className="well-panel">
      <h2>Quick reset ideas</h2>
      <ul className="mb-4 ml-5 list-disc">
        <li>Step outside for a short walk.</li>
        <li>Call someone you trust.</li>
        <li>Write down one thought you want to return to later.</li>
      </ul>
      <Link className="well-link" to="/check-in">Save a mood check-in</Link>
    </section>
  </div>
}
