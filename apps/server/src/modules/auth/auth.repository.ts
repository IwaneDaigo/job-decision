import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { users, type NewUser } from '../../db/schema/index.js'

export const authRepository = {
  findByEmail: (email: string) =>
    db.query.users.findFirst({ where: eq(users.email, email) }),

  findById: (id: string) =>
    db.query.users.findFirst({ where: eq(users.id, id) }),

  create: async (data: NewUser) => {
    const [user] = await db.insert(users).values(data).returning()
    return user!
  },
}
