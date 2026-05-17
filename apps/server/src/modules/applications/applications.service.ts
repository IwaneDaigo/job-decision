import { applicationsRepository } from './applications.repository.js'
import type { CreateApplicationInput } from './applications.schema.js'

export const applicationsService = {

  create: async (userId: string, input: CreateApplicationInput) => {
    const application = await applicationsRepository.createWithCompany(userId, input.companyName)
    return { applicationId: application.id }
  },
}
