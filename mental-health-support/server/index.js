import crypto from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { rateLimit } from 'express-rate-limit'

const app = express()
const port = Number(process.env.PORT || 3000)
const connection = process.env.MONGODB_URI
if (!connection) throw new Error('Set MONGODB_URI before starting SolaceHub')
const production = process.env.NODE_ENV === 'production'
const moods = ['Rough', 'Low', 'Okay', 'Good', 'Great']
const owner = { type: String, required: true, select: false }
const CheckIn = mongoose.model('CheckIn', new mongoose.Schema({
  owner,
  mood: { type: String, enum: moods, required: true },
  date: { type: String, required: true },
}).index({ owner: 1, date: -1 }, { unique: true }))
const Post = mongoose.model('Post', new mongoose.Schema({
  owner,
  text: { type: String, required: true, maxlength: 500 },
  createdAt: { type: Date, default: Date.now, index: true },
  reported: { type: Boolean, default: false },
}))

app.disable('x-powered-by')
app.use(helmet({ strictTransportSecurity: production ? undefined : false }))
app.use(express.json({ limit: '8kb' }))
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  // Same-origin requests and command-line clients are supported.
  if (req.get('Sec-Fetch-Site') === 'cross-site') {
    return res.status(403).json({ error: 'Cross-site requests are disabled.' })
  }
  next()
})

app.get('/api/health', (_req, res) => {
  const ready = mongoose.connection.readyState === 1
  res.status(ready ? 200 : 503).json({ ready })
})

app.use('/api', rateLimit({ windowMs: 60_000, limit: 180,
  handler: (_req, res) => res.status(429).json({ error: 'Please try again in a minute.' }),
}))

app.use('/api', (req, res, next) => {
  const token = req.headers.cookie?.match(/(?:^|;\s*)solace_session=([a-f0-9]{64})(?=;|$)/)?.[1]
  const session = token ?? crypto.randomBytes(32).toString('hex')
  req.owner = crypto.createHash('sha256').update(session).digest('hex')
  if (!token) res.cookie('solace_session', session, {
    httpOnly: true, sameSite: 'strict', secure: production, maxAge: 365 * 24 * 60 * 60 * 1000,
  })
  next()
})

app.get('/api/check-ins', async (req, res) => {
  res.json(await CheckIn.find({ owner: req.owner }).sort({ date: -1 }).limit(30).select('date mood -_id').lean())
})

app.put('/api/check-ins/:date', async (req, res) => {
  const { date } = req.params
  const parsed = new Date(date)
  const now = Date.now()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(+parsed) ||
      parsed.toISOString().slice(0, 10) !== date || Math.abs(+parsed - now) > 48 * 60 * 60 * 1000 ||
      !moods.includes(req.body?.mood)) {
    return res.status(400).json({ error: 'Choose a mood for a current date.' })
  }
  await CheckIn.updateOne({ owner: req.owner, date }, { $set: { mood: req.body.mood } }, { upsert: true })
  res.json({ date, mood: req.body.mood })
})

app.delete('/api/check-ins/:date', async (req, res) => {
  await CheckIn.deleteOne({ owner: req.owner, date: req.params.date })
  res.sendStatus(204)
})

const communityEnabled = process.env.COMMUNITY_ENABLED === 'true'
app.use('/api/community', (_req, res, next) => {
  if (!communityEnabled) return res.status(503).json({ error: 'The community board is currently closed.' })
  next()
})
app.get('/api/community', async (req, res) => {
  const posts = await Post.find({ reported: false }).sort({ createdAt: -1, _id: -1 })
    .limit(40).select('+owner text createdAt').lean()
  res.json(posts.map(({ _id, text, createdAt, owner }) => ({
    id: _id, text, createdAt, mine: owner === req.owner,
  })))
})

const writeLimit = rateLimit({ windowMs: 60_000, limit: 8,
  handler: (_req, res) => res.status(429).json({ error: 'Please wait before posting again.' }),
})
app.post('/api/community', writeLimit, async (req, res) => {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : ''
  if (!text || text.length > 500) return res.status(400).json({ error: 'Enter a message of 1–500 characters.' })
  const post = await Post.create({ owner: req.owner, text })
  res.status(201).json({ id: post.id, text, createdAt: post.createdAt, mine: true })
})
app.param('id', (_req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ error: 'Invalid post.' })
  next()
})
app.delete('/api/community/:id', async (req, res) => {
  const result = await Post.deleteOne({ _id: req.params.id, owner: req.owner })
  if (!result.deletedCount) return res.status(404).json({ error: 'Post unavailable.' })
  res.sendStatus(204)
})
app.post('/api/community/:id/report', writeLimit, async (req, res) => {
  await Post.updateOne({ _id: req.params.id }, { reported: true })
  res.sendStatus(204)
})

app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint unavailable.' }))
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
app.use(express.static(dist))
app.get('/{*path}', (_req, res, next) => res.sendFile(path.join(dist, 'index.html'), (error) => {
  if (error) next(error)
}))
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error)
  if (error.status === 400 || error.status === 413) {
    return res.status(error.status).json({ error: 'Invalid or oversized request.' })
  }
  console.error(error.name)
  res.status(500).json({ error: 'Something went wrong. Please try again.' })
})

await mongoose.connect(connection, { serverSelectionTimeoutMS: 5000 })
await Promise.all([CheckIn.init(), Post.init()])
app.listen(port, '0.0.0.0', () => console.log('SolaceHub listening on port %d', port))
