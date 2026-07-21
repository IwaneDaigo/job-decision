import { z } from 'zod'

export const createApplicationSchema = z.object({
  companyName: z.string().min(1, '企業名を入力してください').max(255),
})

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>
