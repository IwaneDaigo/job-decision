import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { getDashboardData } from "../api/getDashboardData";
import type { DashboardData } from "../types";

export function useDashboard(): UseQueryResult<DashboardData, Error> {
  return useQuery<DashboardData, Error>({
    queryKey: ["dashboard"],
    queryFn: getDashboardData
  });
}
