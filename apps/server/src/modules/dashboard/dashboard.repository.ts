import { and, eq, notInArray } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { applications, companies } from '../../db/schema/index.js'

// ----------------------------------------------------------------
// DB操作層 — ダッシュボード用クエリ
// ----------------------------------------------------------------

export type ApplicationRow = {
  id:          string
  status:      string
  nextAction:  string | null
  deadline:    string | null
  companyName: string
}

export const dashboardRepository = {

  // 有効な選考（rejected/withdrawn 以外）を企業名付きで取得
  findActiveWithCompany: (userId: string): Promise<ApplicationRow[]> =>
    db
      .select({
        id:          applications.id,
        status:      applications.status,
        nextAction:  applications.nextAction,
        deadline:    applications.deadline,
        companyName: companies.name,
      })
      .from(applications)
      .innerJoin(companies, eq(applications.companyId, companies.id))
      .where(
        and(
          eq(applications.userId, userId),
          notInArray(applications.status, ['rejected', 'withdrawn']),
        ),
      ),
}
