import { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { buildPrompt } from '../utils/prompt.js'
import { streamOutlineCLI } from '../services/claude.service.js'

const GenerateSchema = z.object({
  topic: z.string().min(3).max(500),
  tone: z.enum(['professional', 'casual', 'educational']).default('professional'),
  depth: z.enum(['quick', 'standard', 'deep-dive']).default('standard'),
  targetAudience: z.string().max(200).optional(),
  wordCountHint: z.number().min(100).max(10000).optional(),
})

export async function outlineRoutes(app: FastifyInstance) {
  app.post('/outline', async (request, reply) => {
    const result = GenerateSchema.safeParse(request.body)
    if (!result.success) {
      return reply.status(400).send({ error: result.error.flatten() })
    }

    const prompt = buildPrompt(result.data)

    // Set SSE headers
    reply.raw.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    })

    const abort = streamOutlineCLI(
      prompt,
      (chunk) => {
        reply.raw.write(`data: ${JSON.stringify({ chunk })}\n\n`)
      },
      () => {
        reply.raw.write(`data: ${JSON.stringify({ done: true })}\n\n`)
        reply.raw.end()
      },
      (err) => {
        reply.raw.write(`data: ${JSON.stringify({ error: err })}\n\n`)
        reply.raw.end()
      }
    )

    // Abort jika client disconnect
    request.raw.on('close', () => {
      abort()
    })
  })
}
