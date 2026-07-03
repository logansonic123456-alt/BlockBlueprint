import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { json } from 'express'
import { errorHandler } from './middleware/errorHandler'

const app = express()

app.use(helmet())
app.use(compression())
app.use(json())
app.use(morgan('combined'))

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true
  })
)

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})
app.use(limiter)

// health
app.get('/health', (_req, res) => res.json({ ok: true }))

// mount routes here

// global error handler
app.use(errorHandler)

export default app
