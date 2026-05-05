import { createPriorityScore } from "@job-decision/shared";
import type { DashboardData } from "./types";

export const mockDashboardData: DashboardData = {
  topRecommendations: [
    {
      applicationId: "app-001",
      companyName: "株式会社ミライ採用",
      recommendedAction: "ESを提出する",
      priorityScore: createPriorityScore(96),
      priorityLabel: "high",
      deadlineAt: "2026-05-05T18:00:00+09:00",
      status: "entry_sheet",
      reason: {
        summary: "ES締切が今日の夕方にあり、未提出のまま残っているため最優先です。",
        factors: ["締切が近い", "提出しないと選考が止まる", "今日中に完了できる行動"]
      }
    },
    {
      applicationId: "app-002",
      companyName: "North Tech Japan",
      recommendedAction: "一次面接の日程候補を送る",
      priorityScore: createPriorityScore(88),
      priorityLabel: "high",
      deadlineAt: "2026-05-06T12:00:00+09:00",
      status: "interview",
      reason: {
        summary: "面接日程の返信待ち状態で、早く返すほど選考調整が進みやすいためです。",
        factors: ["企業側の返信待ちを減らせる", "対応時間が短い", "明日の昼までに必要"]
      }
    },
    {
      applicationId: "app-003",
      companyName: "青葉コンサルティング",
      recommendedAction: "企業研究メモを10分だけ更新する",
      priorityScore: createPriorityScore(71),
      priorityLabel: "medium",
      status: "research",
      reason: {
        summary: "次の選考前に企業理解が不足しているため、短時間で情報を整理する判断です。",
        factors: ["選考対策に直結する", "10分で着手できる", "締切対応よりは優先度が下がる"]
      }
    }
  ],
  dangerAlerts: [
    {
      applicationId: "app-004",
      companyName: "東都システムズ",
      recommendedAction: "締切確認が必要",
      priorityScore: createPriorityScore(92),
      priorityLabel: "high",
      deadlineAt: "2026-05-05T23:59:00+09:00",
      status: "deadline_risk",
      reason: {
        summary: "本日中の締切があり、放置すると応募機会を失う可能性があります。",
        factors: ["締切が今日", "応募機会の損失リスク", "状態確認が未完了"]
      }
    }
  ],
  deferredApplications: [
    {
      applicationId: "app-005",
      companyName: "Green Works",
      recommendedAction: "今日は対応不要",
      priorityScore: createPriorityScore(22),
      priorityLabel: "low",
      status: "waiting",
      reason: {
        summary: "現在は企業からの連絡待ちで、今日ユーザーが進める作業はありません。",
        factors: ["待機状態", "締切が近くない", "他の企業を優先すべき"]
      }
    },
    {
      applicationId: "app-006",
      companyName: "Next Retail",
      recommendedAction: "今日は対応不要",
      priorityScore: createPriorityScore(18),
      priorityLabel: "low",
      status: "waiting",
      reason: {
        summary: "次の行動条件が揃っていないため、今日の対応対象から外しています。",
        factors: ["待機状態", "優先度が低い", "今日のTOP3ではない"]
      }
    }
  ]
};
