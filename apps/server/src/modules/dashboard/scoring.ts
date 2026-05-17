import type { ApplicationRow } from './dashboard.repository.js'

// ----------------------------------------------------------------
// 型定義（フロントエンドの shared 契約に合わせる）
// ----------------------------------------------------------------

export type FrontendStatus = 'entry_sheet' | 'interview' | 'research' | 'deadline_risk' | 'waiting'
export type PriorityLabel  = 'high' | 'medium' | 'low'

export type Recommendation = {
  applicationId:     string
  companyName:       string
  recommendedAction: string
  priorityScore:     number
  priorityLabel:     PriorityLabel
  deadlineAt?:       string
  status:            FrontendStatus
  reason: {
    summary: string
    factors: string[]
  }
}

// ----------------------------------------------------------------
// 締切スコア計算
// ----------------------------------------------------------------

function calcDeadlineScore(deadline: string | null): number {
  if (!deadline) return 30

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(deadline)
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.round((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays <= 2)  return 100
  if (diffDays <= 5)  return 80
  if (diffDays <= 10) return 60
  return 30
}

// ----------------------------------------------------------------
// ステータススコア計算
// ----------------------------------------------------------------

const STATUS_SCORE: Record<string, number> = {
  wishlist:        30,
  applied:         50,
  document_review: 60,
  interview:       80,
  offer:           70,
}

// ----------------------------------------------------------------
// 総合優先度スコア計算
// priorityScore = deadlineScore*0.35 + interestScore*0.25 + fitScore*0.20
//               + statusScore*0.15 - effortPenalty*0.05
// ----------------------------------------------------------------

export function calcPriorityScore(app: ApplicationRow): number {
  const deadlineScore = calcDeadlineScore(app.deadline)
  const interestScore = 60  // 今後 self_analysis と連携予定
  const fitScore      = 50  // 今後タグ一致で計算予定
  const statusScore   = STATUS_SCORE[app.status] ?? 40
  const effortPenalty = 50  // mid 固定（今後入力項目として追加予定）

  const raw =
    deadlineScore  * 0.35 +
    interestScore  * 0.25 +
    fitScore       * 0.20 +
    statusScore    * 0.15 -
    effortPenalty  * 0.05

  return Math.min(100, Math.max(0, Math.round(raw)))
}

// ----------------------------------------------------------------
// 危険アラート判定（締切が今日を含む2日以内）
// ----------------------------------------------------------------

export function isDeadlineRisk(deadline: string | null): boolean {
  if (!deadline) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(deadline)
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.round((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  return diffDays <= 2
}

// ----------------------------------------------------------------
// DB ステータス → フロントエンドステータス変換
// ----------------------------------------------------------------

function toFrontendStatus(dbStatus: string, risk: boolean): FrontendStatus {
  if (risk) return 'deadline_risk'
  const map: Record<string, FrontendStatus> = {
    wishlist:        'research',
    applied:         'entry_sheet',
    document_review: 'entry_sheet',
    interview:       'interview',
    offer:           'waiting',
  }
  return map[dbStatus] ?? 'waiting'
}

// ----------------------------------------------------------------
// 推奨アクション生成
// nextAction が設定済みならそれを優先する
// ----------------------------------------------------------------

function toRecommendedAction(app: ApplicationRow, risk: boolean): string {
  if (app.nextAction) return app.nextAction
  if (risk) return '締切を確認して今日中に対応する'

  const actions: Record<string, string> = {
    wishlist:        '企業研究を行う',
    applied:         'エントリーシートを確認する',
    document_review: '書類選考の状況を確認する',
    interview:       '面接の準備をする',
    offer:           '内定条件を確認する',
  }
  return actions[app.status] ?? '状況を確認する'
}

// ----------------------------------------------------------------
// 理由生成（スコアの根拠を言語化）
// ----------------------------------------------------------------

function generateReason(
  app: ApplicationRow,
  score: number,
  risk: boolean,
): { summary: string; factors: string[] } {
  if (risk) {
    return {
      summary: '締切が迫っているため、今すぐ対応が必要です。',
      factors: ['締切が今日または過去にある', '放置すると応募機会を失う'],
    }
  }

  const factors: string[] = []

  // 締切による加点理由
  const dl = calcDeadlineScore(app.deadline)
  if (dl === 100)      factors.push('締切まで2日以内')
  else if (dl === 80)  factors.push('締切まで3〜5日')
  else if (!app.deadline) factors.push('締切が未設定')

  // ステータスによる加点理由
  const statusFactors: Record<string, string> = {
    interview:       '面接段階のため対応が重要',
    document_review: '書類選考中のため確認が必要',
    applied:         'エントリー済みで進捗確認が必要',
    wishlist:        'リサーチ段階',
    offer:           '内定を受けている状態',
  }
  if (statusFactors[app.status]) factors.push(statusFactors[app.status]!)

  if (score >= 70) factors.push('総合優先度が高い')

  const summaries: Record<string, string> = {
    interview:       '面接段階にあるため、迅速な準備が選考通過につながります。',
    document_review: '書類選考中のため、状況確認と追加対応が必要です。',
    applied:         'エントリー済みですが、進捗確認と次の準備が重要です。',
    wishlist:        'まずは企業研究を進めて、応募判断の材料を整えましょう。',
    offer:           '内定を受けているため、条件確認と回答期限に注意してください。',
  }

  return {
    summary: summaries[app.status] ?? '状況に応じた次のアクションを確認してください。',
    factors,
  }
}

// ----------------------------------------------------------------
// ApplicationRow → Recommendation 変換（メイン公開関数）
// ----------------------------------------------------------------

export function toRecommendation(app: ApplicationRow): Recommendation {
  const score = calcPriorityScore(app)
  const risk  = isDeadlineRisk(app.deadline)

  return {
    applicationId:     app.id,
    companyName:       app.companyName,
    recommendedAction: toRecommendedAction(app, risk),
    priorityScore:     score,
    priorityLabel:     score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low',
    deadlineAt:        app.deadline ? new Date(app.deadline).toISOString() : undefined,
    status:            toFrontendStatus(app.status, risk),
    reason:            generateReason(app, score, risk),
  }
}
