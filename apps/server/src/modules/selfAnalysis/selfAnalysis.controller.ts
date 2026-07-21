import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { selfAnalysisSchema } from './selfAnalysis.schema.js'
import { selfAnalysisService } from './selfAnalysis.service.js'

// ----------------------------------------------------------------
// ルートハンドラー — 自己分析
// ----------------------------------------------------------------

export async function selfAnalysisController(fastify: FastifyInstance) {

  // GET /api/self-analysis/me — 自分の自己分析を取得
  fastify.get('/me', { preHandler: authMiddleware }, async (request) => {
    const { userId } = request.user
    return selfAnalysisService.getMe(userId)
  })

  // POST /api/self-analysis — 新規作成
  fastify.post('/', { preHandler: authMiddleware }, async (request, reply) => {
    const { userId } = request.user
    const body = selfAnalysisSchema.parse(request.body)
    const data = await selfAnalysisService.create(userId, body)
    return reply.status(201).send(data)
  })

  // PUT /api/self-analysis/me — 更新
  fastify.put('/me', { preHandler: authMiddleware }, async (request) => {
    const { userId } = request.user
    const body = selfAnalysisSchema.parse(request.body)
    return selfAnalysisService.update(userId, body)
  })
}
