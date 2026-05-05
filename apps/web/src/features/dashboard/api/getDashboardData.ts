import { DASHBOARD_API_PATH } from "@job-decision/shared";
import { apiPath } from "../../../lib/apiClient";
import { mockDashboardData } from "../mock";
import type { DashboardData } from "../types";

export async function getDashboardData(): Promise<DashboardData> {
  apiPath(DASHBOARD_API_PATH);

  await new Promise<void>((resolve: () => void): void => {
    window.setTimeout(resolve, 250);
  });

  return mockDashboardData;
}
