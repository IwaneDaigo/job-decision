import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { selfAnalyses, type NewSelfAnalysis, type SelfAnalysis } from '../../db/schema/index.js'

// ----------------------------------------------------------------
// DB操作層 — 自己分析
// ----------------------------------------------------------------

export const selfAnalysisRepository = {

  // ユーザーIDで1件取得
  findByUserId: (userId: string): Promise<SelfAnalysis | undefined> =>
    db.query.selfAnalyses.findFirst({
      where: eq(selfAnalyses.userId, userId),
    }),

  // 新規作成
  create: async (data: NewSelfAnalysis): Promise<SelfAnalysis> => {
    const [row] = await db.insert(selfAnalyses).values(data).returning()
    return row!
  },

  // 更新（userId で対象を絞り込み）
  updateByUserId: async (
    userId: string,
    data: Partial<Omit<NewSelfAnalysis, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>,
  ): Promise<SelfAnalysis> => {
    const [row] = await db
      .update(selfAnalyses)
      .set(data)
      .where(eq(selfAnalyses.userId, userId))
      .returning()
    return row!
  },
}
