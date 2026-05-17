import fp from 'fastify-plugin'
import { ZodError } from 'zod'
import { AppError } from '../errors/AppError.js'

export default fp(async (fastify) => {
  fastify.setErrorHandler((error, _request, reply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        error: error.message,
        ...(error.details !== undefined && { details: error.details }),
      })
    }

    if (error instanceof ZodError) {
      return reply.status(400).send({
        error: 'Validation Error',
        details: error.flatten().fieldErrors,
      })
    }

    // Fastify built-in errors (404, 405, etc.) — error is unknown, narrow via instanceof
    if (error instanceof Error) {
      const statusCode = (error as Error & { statusCode?: number }).statusCode
      if (typeof statusCode === 'number') {
        return reply.status(statusCode).send({ error: error.message })
      }
      fastify.log.error(error)
      return reply.status(500).send({ error: 'Internal Server Error' })
    }

    fastify.log.error(error)
    return reply.status(500).send({ error: 'Internal Server Error' })
  })
})
