import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import { outlineRoutes } from './routes/outline.js'

export async function buildApp() {
  const app = Fastify({ logger: true })

  await app.register(helmet)
  await app.register(cors, {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  })
  await app.register(rateLimit, {
    max: Number(process.env.RATE_LIMIT_MAX) || 10,
    timeWindow: process.env.RATE_LIMIT_WINDOW || '1 minute',
  })

  app.get('/health', async () => ({ status: 'ok' }))

  await app.register(outlineRoutes, { prefix: '/api' })

  return app
}
