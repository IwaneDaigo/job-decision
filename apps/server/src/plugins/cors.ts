import fp from 'fastify-plugin'
import cors from '@fastify/cors'
import { env } from '../config/env.js'

export default fp(async (fastify) => {
  const origins = env.CORS_ORIGIN.split(',').map((o) => o.trim())

  fastify.register(cors, {
    origin: origins.length === 1 ? origins[0] : origins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
})
