import type { PriorityScore } from "../priorityScore";

export const DASHBOARD_API_PATH: "/dashboard" = "/dashboard";

export type PriorityLabel = "high" | "medium" | "low";

export type ApplicationStatus =
  | "entry_sheet"
  | "interview"
  | "research"
  | "deadline_risk"
  | "waiting";

export type RecommendationReason = {
  summary: string;
  factors: string[];
};

export type Recommendation = {
  applicationId: string;
  companyName: string;
  recommendedAction: string;
  priorityScore: PriorityScore;
  priorityLabel: PriorityLabel;
  deadlineAt?: string;
  status: ApplicationStatus;
  reason: RecommendationReason;
};

export type GetDashboardResponse = {
  topRecommendations: Recommendation[];
  dangerAlerts: Recommendation[];
  deferredApplications: Recommendation[];
};
