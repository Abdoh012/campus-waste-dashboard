import { dashboardSummarySchema, type DashboardSummary } from "@green-campus/shared";
import { apiGet } from "@/services/api";

export function getDashboardSummary(): Promise<DashboardSummary> {
  return apiGet("/api/dashboard", (payload) => dashboardSummarySchema.parse(payload));
}
