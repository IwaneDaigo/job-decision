import Fastify from 'fastify'
import { env } from './config/env.js'
import corsPlugin from './plugins/cors.js'
import errorHandlerPlugin from './plugins/errorHandler.js'
import jwtPlugin from './plugins/jwt.js'
import { registerRoutes } from './routes/index.js'

export function buildApp() {
  const fastify = Fastify({
    logger: {
      level: env.NODE_ENV === 'production' ? 'info' : 'debug',
      ...(env.NODE_ENV !== 'production' && {
        transport: {
          target: 'pino-pretty',
          options: { colorize: true, translateTime: 'SYS:standard' },
        },
      }),
    },
  })

  fastify.register(corsPlugin)
  fastify.register(jwtPlugin)
  fastify.register(errorHandlerPlugin)
  registerRoutes(fastify)

  return fastify
}
