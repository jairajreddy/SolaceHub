import { useEffect, useState } from 'react'
import { api } from '../api'

export default function CommunityChat() {
  const [posts, setPosts] = useState([])
  const [draft, setDraft] = useState('')
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    api('/community', { signal: controller.signal })
      .then((result) => { setPosts(result); setReady(true) })
      .catch((err) => { if (!controller.signal.aborted) setError(err.message) })
    return () => controller.abort()
  }, [])

  async function update(action) {
    setBusy(true)
    setError('')
    setStatus('')
    try {
      await action()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function publish(event) {
    event.preventDefault()
    if (!draft.trim()) return
    update(async () => {
      const post = await api('/community', { method: 'POST', body: JSON.stringify({ text: draft }) })
      setPosts((previous) => [post, ...previous].slice(0, 40))
      setDraft('')
      setStatus('Post published.')
    })
  }

  function handlePost(post) {
    update(async () => {
      const endpoint = '/community/' + post.id
      await api(post.mine ? endpoint : endpoint + '/report', { method: post.mine ? 'DELETE' : 'POST' })
      setPosts((previous) => previous.filter(({ id }) => id !== post.id))
      setStatus(post.mine ? 'Post removed.' : 'Post hidden and flagged for review.')
    })
  }

  return <div className="well-page inner-page">
    <h1>Community board</h1>
    <p>Share encouragement or a small win. Posts are public and displayed without your name. Leave out personal details.</p>
    {error && <p role="alert">{error}</p>}
    {status && <p role="status">{status}</p>}
    {!ready && !error && <p role="status">Loading the community board…</p>}
    {ready && <>
      <form className="well-panel" onSubmit={publish}>
        <label htmlFor="community-post">What would you like to share?</label>
        <textarea id="community-post" rows="4" maxLength={500} value={draft}
          disabled={busy} onChange={(event) => setDraft(event.target.value)} />
        <div className="form-actions">
          <button className="well-button" disabled={busy || !draft.trim()}>Publish post</button>
          <span>{draft.length}/500</span>
        </div>
      </form>
      <section className="well-panel">
        <h2>Latest posts</h2>
        {!posts.length && <p>The board is quiet. You can start the conversation.</p>}
        {posts.map((post) => <article className="community-post" key={post.id}>
          <div className="form-actions">
            <strong>{post.mine ? 'You' : 'Community member'}</strong>
            <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</time>
          </div>
          <p>{post.text}</p>
          <button className="well-link" disabled={busy} onClick={() => handlePost(post)}>
            {post.mine ? 'Delete post' : 'Report post'}
          </button>
        </article>)}
      </section>
    </>}
  </div>
}
