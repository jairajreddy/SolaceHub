import { useEffect, useState } from 'react'
import { api } from '../api'

const moods = [
  ['Rough', '😞'], ['Low', '😕'], ['Okay', '😐'], ['Good', '🙂'], ['Great', '😄'],
]

function localDate() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
}

export default function CheckInPage() {
  const [entries, setEntries] = useState([])
  const [mood, setMood] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    api('/check-ins', { signal: controller.signal })
      .then(setEntries)
      .catch((err) => { if (!controller.signal.aborted) setError(err.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])

  async function save(event) {
    event.preventDefault()
    if (!mood) return
    const date = localDate()
    setBusy(true)
    setError('')
    setStatus('')
    try {
      const entry = await api('/check-ins/' + date, {
        method: 'PUT', body: JSON.stringify({ mood }),
      })
      setEntries((previous) => [entry, ...previous.filter((item) => item.date !== date)]
        .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30))
      setMood('')
      setStatus('Check-in saved.')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function remove(date) {
    setBusy(true)
    setError('')
    setStatus('')
    try {
      await api('/check-ins/' + date, { method: 'DELETE' })
      setEntries((previous) => previous.filter((entry) => entry.date !== date))
      setStatus('Check-in removed.')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return <div className="well-page inner-page">
    <h1>Daily check-in</h1>
    <p>Take a moment to notice how you feel. Your check-ins are tied to this browser.</p>
    <form className="well-panel" onSubmit={save}>
      <fieldset>
        <legend>How are you feeling today?</legend>
        <div className="mood-grid">
          {moods.map(([label, emoji]) => <label className="mood-option" key={label}>
            <input type="radio" name="mood" value={label} checked={mood === label}
              onChange={() => setMood(label)} />
            <span><span className="mood-emoji" aria-hidden="true">{emoji}</span>{label}</span>
          </label>)}
        </div>
      </fieldset>
      <button className="well-button" disabled={!mood || busy || loading}>Save today’s mood</button>
      {status && <p role="status">{status}</p>}
      {error && <p role="alert">{error}</p>}
    </form>
    <section className="well-panel">
      <h2>Recent check-ins</h2>
      {loading && <p role="status">Loading check-ins…</p>}
      {!loading && !entries.length && !error && <p>Your saved moods will appear here.</p>}
      <ul className="entry-list">
        {entries.map((entry) => <li key={entry.date}>
          <time dateTime={entry.date}>{new Date(entry.date + 'T12:00:00').toLocaleDateString(undefined, { dateStyle: 'medium' })}</time>
          <strong>{entry.mood}</strong>
          <button className="well-link" disabled={busy} aria-label={'Remove check-in for ' + entry.date}
            onClick={() => remove(entry.date)}>Remove</button>
        </li>)}
      </ul>
    </section>
  </div>
}
