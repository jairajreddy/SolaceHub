import { fileURLToPath } from 'node:url'
import express from 'express'
import mongoose from 'mongoose'

const app = express()
const port = Number(process.env.PORT || 3000)
const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
  throw new Error('Set MONGODB_URI before starting SolaceHub.')
}

app.disable('x-powered-by')

app.get('/api/health', (_req, res) => {
  const ready = mongoose.connection.readyState === 1
  res.set('Cache-Control', 'no-store')
  res.status(ready ? 200 : 503).json({ ready })
})
app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint unavailable.' }))

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
app.use(express.static(dist))
app.get('/{*path}', (_req, res) => {
  res.sendFile('index.html', { root: dist })
})

try {
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
} catch {
  throw new Error('Could not connect to MongoDB. Check MONGODB_URI and database access.')
}

app.listen(port, '0.0.0.0', () => console.log('SolaceHub listening on port %d', port))
