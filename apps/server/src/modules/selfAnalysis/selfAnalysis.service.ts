import { AppError } from '../../errors/AppError.js'
import { selfAnalysisRepository } from './selfAnalysis.repository.js'
import type { SelfAnalysisInput } from './selfAnalysis.schema.js'

// ----------------------------------------------------------------
// ビジネスロジック層 — 自己分析
// ----------------------------------------------------------------

export const selfAnalysisService = {

  // GET: 自分の自己分析を取得（未作成なら 404）
  getMe: async (userId: string) => {
    const data = await selfAnalysisRepository.findByUserId(userId)
    if (!data) {
      throw new AppError(404, '自己分析データが見つかりません')
    }
    return data
  },

  // POST: 新規作成（既存あれば 409）
  create: async (userId: string, input: SelfAnalysisInput) => {
    const existing = await selfAnalysisRepository.findByUserId(userId)
    if (existing) {
      throw new AppError(409, '自己分析データは既に作成されています。更新する場合は PUT を使用してください')
    }

    return selfAnalysisRepository.create({
      userId,
      strengths:            input.strengths            ?? null,
      weaknesses:           input.weaknesses           ?? null,
      values:               input.values               ?? null,
      preferredIndustries:  input.preferredIndustries  ?? null,
      preferredJobTypes:    input.preferredJobTypes     ?? null,
      preferredCompanySize: input.preferredCompanySize  ?? null,
      preferredWorkStyle:   input.preferredWorkStyle    ?? null,
      importantFactors:     input.importantFactors      ?? null,
    })
  },

  // PUT: 更新（未作成なら 404）
  update: async (userId: string, input: SelfAnalysisInput) => {
    const existing = await selfAnalysisRepository.findByUserId(userId)
    if (!existing) {
      throw new AppError(404, '自己分析データが見つかりません。先に POST で作成してください')
    }

    return selfAnalysisRepository.updateByUserId(userId, {
      strengths:            input.strengths,
      weaknesses:           input.weaknesses,
      values:               input.values,
      preferredIndustries:  input.preferredIndustries,
      preferredJobTypes:    input.preferredJobTypes,
      preferredCompanySize: input.preferredCompanySize,
      preferredWorkStyle:   input.preferredWorkStyle,
      importantFactors:     input.importantFactors,
    })
  },
}
