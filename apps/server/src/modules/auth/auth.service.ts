import bcrypt from 'bcrypt'
import { AppError } from '../../errors/AppError.js'
import { authRepository } from './auth.repository.js'
import type { LoginInput, RegisterInput } from './auth.schema.js'

const SALT_ROUNDS = 10

const toPublicUser = (user: { id: string; email: string; name: string }) => ({
  id:    user.id,
  email: user.email,
  name:  user.name,
})

export const authService = {
  register: async (input: RegisterInput) => {
    const existing = await authRepository.findByEmail(input.email)
    if (existing) {
      throw new AppError(409, 'このメールアドレスは既に登録されています')
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS)
    const user = await authRepository.create({
      email: input.email,
      passwordHash,
      name:  input.name,
    })

    return toPublicUser(user)
  },

  login: async (input: LoginInput) => {
    const user = await authRepository.findByEmail(input.email)
    if (!user) {
      throw new AppError(401, 'メールアドレスまたはパスワードが正しくありません')
    }

    const valid = await bcrypt.compare(input.password, user.passwordHash)
    if (!valid) {
      throw new AppError(401, 'メールアドレスまたはパスワードが正しくありません')
    }

    return toPublicUser(user)
  },

  getMe: async (userId: string) => {
    const user = await authRepository.findById(userId)
    if (!user) {
      throw new AppError(404, 'ユーザーが見つかりません')
    }
    return toPublicUser(user)
  },
}
