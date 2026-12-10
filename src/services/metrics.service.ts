import type { DashboardMetrics, MetricRange } from "@/types";
import { metricsForRange } from "@/mocks/seed";
import { requestWithFallback } from "./http";

export const metricsService = {
  /** GET /api/metrics/langfuse?range=7d — via Langfuse MCP / LiteLLM */
  getLangfuseMetrics(range: MetricRange): Promise<DashboardMetrics> {
    return requestWithFallback<DashboardMetrics>(
      `/api/metrics/langfuse?range=${range}`,
      () => metricsForRange(range)
    );
  },
};
