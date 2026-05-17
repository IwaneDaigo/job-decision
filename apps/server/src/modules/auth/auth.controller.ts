import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { loginSchema, registerSchema } from './auth.schema.js'
import { authService } from './auth.service.js'

export async function authController(fastify: FastifyInstance) {
  // POST /api/auth/register
  fastify.post('/register', async (request, reply) => {
    const body = registerSchema.parse(request.body)
    const user = await authService.register(body)
    return reply.status(201).send(user)
  })

  // POST /api/auth/login
  fastify.post('/login', async (request, reply) => {
    const body = loginSchema.parse(request.body)
    const user = await authService.login(body)
    const token = fastify.jwt.sign({ userId: user.id }, { expiresIn: '7d' })
    return reply.send({ token, user })
  })

  // GET /api/auth/me  (要認証)
  fastify.get('/me', { preHandler: authMiddleware }, async (request) => {
    const { userId } = request.user
    return authService.getMe(userId)
  })
}
