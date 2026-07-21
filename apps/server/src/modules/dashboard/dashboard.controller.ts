import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { dashboardService } from './dashboard.service.js'

export async function dashboardController(fastify: FastifyInstance) {

  // GET /api/dashboard — ダッシュボードデータ取得
  fastify.get('/', { preHandler: authMiddleware }, async (request) => {
    const { userId } = request.user
    return dashboardService.getDashboard(userId)
  })
}
