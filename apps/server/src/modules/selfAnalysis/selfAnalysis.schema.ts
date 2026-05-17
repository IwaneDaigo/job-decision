import { z } from 'zod'

// ----------------------------------------------------------------
// 自己分析の入力バリデーション
// ----------------------------------------------------------------

// 自由記述フィールドの共通制約
const freeText = z.string().max(2000).optional()

// 配列フィールドの共通制約（最大10件、各項目100文字）
const tagArray = z.array(z.string().max(100)).max(10).optional()

export const selfAnalysisSchema = z.object({
  strengths:            freeText,
  weaknesses:           freeText,
  values:               freeText,
  preferredIndustries:  tagArray,
  preferredJobTypes:    tagArray,
  preferredCompanySize: z.string().max(50).optional(),
  preferredWorkStyle:   z.string().max(50).optional(),
  importantFactors:     tagArray,
})

export type SelfAnalysisInput = z.infer<typeof selfAnalysisSchema>
