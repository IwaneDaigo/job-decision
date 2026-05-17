import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { createApplicationSchema } from './applications.schema.js'
import { applicationsService } from './applications.service.js'

export async function applicationsController(fastify: FastifyInstance) {

  // POST /api/applications — 企業追加（企業 + 選考を同時作成）
  fastify.post('/', { preHandler: authMiddleware }, async (request, reply) => {
    const { userId } = request.user
    const body = createApplicationSchema.parse(request.body)
    const result = await applicationsService.create(userId, body)
    return reply.status(201).send(result)
  })
}
