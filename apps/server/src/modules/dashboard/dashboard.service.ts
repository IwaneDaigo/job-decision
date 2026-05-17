import { dashboardRepository } from './dashboard.repository.js'
import { toRecommendation } from './scoring.js'

// ----------------------------------------------------------------
// ビジネスロジック層 — ダッシュボード
// ----------------------------------------------------------------

export const dashboardService = {

  getDashboard: async (userId: string) => {
    const apps = await dashboardRepository.findActiveWithCompany(userId)

    // 全選考をスコア付き Recommendation に変換
    const all = apps.map(toRecommendation)

    // 危険アラート：締切2日以内（スコア降順）
    const dangerAlerts = all
      .filter(r => r.status === 'deadline_risk')
      .sort((a, b) => b.priorityScore - a.priorityScore)

    const dangerIds = new Set(dangerAlerts.map(r => r.applicationId))

    // 残りをスコア降順でソートし TOP3 / その他に分割
    const rest = all
      .filter(r => !dangerIds.has(r.applicationId))
      .sort((a, b) => b.priorityScore - a.priorityScore)

    return {
      topRecommendations:   rest.slice(0, 3),
      dangerAlerts,
      deferredApplications: rest.slice(3),
    }
  },
}
