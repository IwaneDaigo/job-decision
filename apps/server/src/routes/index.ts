import type { FastifyInstance } from 'fastify'
import { authController } from '../modules/auth/auth.controller.js'
import { healthRoute } from '../modules/health/health.route.js'
import { applicationsController } from '../modules/applications/applications.controller.js'
import { dashboardController } from '../modules/dashboard/dashboard.controller.js'
import { selfAnalysisController } from '../modules/selfAnalysis/selfAnalysis.controller.js'

export async function registerRoutes(fastify: FastifyInstance) {
  fastify.register(healthRoute)
  fastify.register(authController,         { prefix: '/api/auth' })
  fastify.register(applicationsController, { prefix: '/api/applications' })
  fastify.register(dashboardController,    { prefix: '/api/dashboard' })
  fastify.register(selfAnalysisController, { prefix: '/api/self-analysis' })
}
