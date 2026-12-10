export type MetricRange = "24h" | "7d" | "30d";

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
  kind: "role" | "app" | "auth" | "metric" | "launch";
}

export interface MetricPoint {
  label: string;
  traces: number;
  latency: number;
  cost: number;
  tokens: number;
}

export interface ModelUsage {
  name: string;
  provider: string;
  share: number;
  traces: number;
  cost: number;
}

export interface DashboardMetrics {
  traces: number;
  tracesDelta: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  latencyDelta: number;
  totalCostUsd: number;
  costDelta: number;
  tokens: number;
  successRate: number;
  series: MetricPoint[];
  models: ModelUsage[];
}
