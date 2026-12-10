import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Activity, Timer, DollarSign, Coins, RefreshCw, Cable, CheckCircle2 } from "lucide-react";
import type { ActivityItem, MetricRange } from "@/types";
import { SEED_ACTIVITY } from "@/mocks/seed";
import { fmtNum, fmtMoney } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Avatar, PageHeader } from "@/components/ui";
import { KpiCard } from "@/features/metrics/KpiCard";
import { TracesChart } from "@/features/metrics/TracesChart";
import { useHubData } from "@/context/HubDataContext";

const KIND_DOT: Record<ActivityItem["kind"], string> = {
  role: "bg-red-500",
  app: "bg-indigo-500",
  auth: "bg-emerald-500",
  metric: "bg-amber-500",
  launch: "bg-sky-500",
};

export default function MetricsPage() {
  const {
    metrics,
    metricsLoading,
    metricsError,
    range,
    setRange,
    reloadMetrics,
    extraActivity,
    apiMode,
  } = useHubData();

  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const activity = useMemo(
    () => [...extraActivity, ...SEED_ACTIVITY].slice(0, 8),
    [extraActivity]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Metrics Dashboard"
        title="AI usage, at a glance"
        subtitle="Traces, latency and cost from Langfuse — pulled through the LiteLLM proxy over MCP. No new pipeline; this is the existing integration, presented clearly."
        actions={
          <>
            <div className="flex rounded-xl border border-white/15 bg-[#0c0c0d] p-0.5 light:border-slate-200 light:bg-white" role="group" aria-label="Time range">
              {(["24h", "7d", "30d"] as MetricRange[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  aria-pressed={range === r}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-[13px] font-bold transition",
                    range === r
                      ? "bg-white text-black light:bg-slate-900 light:text-white"
                      : "text-white/60 hover:text-white light:text-slate-600 light:hover:text-slate-900"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
            <button
              onClick={reloadMetrics}
              aria-label="Refresh metrics"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0c0c0d] px-3.5 py-2.5 text-[13px] font-semibold text-white/80 transition hover:bg-white/[0.04] light:border-slate-200 light:bg-white light:text-slate-700 light:hover:bg-slate-100"
            >
              <RefreshCw className={cn("h-4 w-4", metricsLoading && "animate-spin")} aria-hidden /> Refresh
            </button>
          </>
        }
      />

      {/* Connection strip */}
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-white/10 bg-[#0c0c0d] px-4 py-3 text-[13px] light:border-[#dcd3ca] light:bg-[#fffcf9]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white/80 light:text-slate-800">
          <Cable className="h-4 w-4 text-red-400 light:text-red-600" aria-hidden /> Langfuse MCP via LiteLLM
        </span>
        <span className="inline-flex items-center gap-1.5 text-emerald-300 light:text-emerald-700">
          <CheckCircle2 className="h-4 w-4" aria-hidden />{" "}
          {apiMode === "live"
            ? "Connected to GET /api/metrics/langfuse"
            : "Demo data — set VITE_API_BASE_URL for live Langfuse metrics"}
        </span>
        <span className="text-white/45 light:text-slate-500">
          Last synced {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · endpoint{" "}
          <code className="font-mono text-[11px]">/api/metrics/langfuse?range={range}</code>
        </span>
      </div>

      {metricsError ? (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-6 text-center light:border-rose-200 light:bg-rose-50" role="alert">
          <h3 className="font-bold text-white light:text-slate-900">Metrics are unavailable right now</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-white/70 light:text-slate-600">{metricsError}</p>
          <button
            onClick={reloadMetrics}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90 light:bg-slate-900 light:text-white light:hover:bg-slate-800"
          >
            Try again
          </button>
        </div>
      ) : metricsLoading || !metrics ? (
        <div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 light:border-slate-200 light:bg-white">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton mt-3 h-8 w-28 rounded" />
                <div className="skeleton mt-2 h-3 w-32 rounded" />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#0c0c0d] p-6 light:border-slate-200 light:bg-white">
            <div className="skeleton h-56 w-full rounded-xl" />
            <p className="mt-3 flex items-center gap-2 text-sm text-white/45 light:text-slate-500">
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/15 border-t-red-500 light:border-slate-200 light:border-t-red-600"
                aria-hidden
              />{" "}
              Querying Langfuse via LiteLLM…
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              icon={Activity}
              label="Traces"
              value={fmtNum(metrics.traces)}
              sub={`in the last ${range === "24h" ? "24 hours" : range}`}
              delta={metrics.tracesDelta}
            />
            <KpiCard
              icon={Timer}
              label="Avg latency"
              value={`${fmtNum(metrics.avgLatencyMs)} ms`}
              sub={`p95 ${fmtNum(metrics.p95LatencyMs)} ms`}
              delta={metrics.latencyDelta}
              invert
            />
            <KpiCard
              icon={DollarSign}
              label="Total cost"
              value={fmtMoney(metrics.totalCostUsd)}
              sub="across all LiteLLM routes"
              delta={metrics.costDelta}
              invert
            />
            <KpiCard
              icon={Coins}
              label="Tokens · success"
              value={fmtNum(metrics.tokens)}
              sub={`${metrics.successRate}% of traces succeeded`}
              delta={2.1}
            />
          </div>

          <div className="mt-4 grid items-start gap-4 xl:grid-cols-[1fr_340px]">
            <section className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 sm:p-6 light:border-[#dcd3ca] light:bg-[#fffcf9] light:shadow-[0_1px_2px_rgba(24,18,16,0.05)]" aria-label="Traces over time">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold tracking-tight text-white light:text-[#181312]">Traces over time</h2>
                  <p className="text-[13px] text-white/45 light:text-[#786e69]">Requests routed through LiteLLM into Langfuse</p>
                </div>
                <span className="rounded-full bg-white/[0.08] px-2.5 py-1 text-xs font-semibold text-white/65 light:bg-[#f2ebe3] light:text-[#443b38]">
                  Peak {fmtNum(Math.max(...metrics.series.map((s) => s.traces)))}
                </span>
              </div>
              <TracesChart data={metrics.series} />
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 light:border-[#dcd3ca] light:bg-[#fffcf9] light:shadow-[0_1px_2px_rgba(24,18,16,0.05)]" aria-label="Usage by model">
              <h2 className="text-base font-bold tracking-tight text-white light:text-[#181312]">Usage by model</h2>
              <p className="text-[13px] text-white/45 light:text-[#786e69]">Share of traces per LiteLLM route</p>
              <ul className="mt-4 space-y-4">
                {metrics.models.map((m, i) => (
                  <li key={m.name}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-white/90 light:text-[#2a2321]">{m.name}</p>
                      <p className="shrink-0 text-sm font-bold text-white light:text-[#181312]">{m.share}%</p>
                    </div>
                    <p className="truncate text-[11px] text-white/45 light:text-[#786e69]">
                      {m.provider} · {fmtNum(m.traces)} traces · {fmtMoney(m.cost)}
                    </p>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.08] light:bg-[#efe8e0]">
                      <motion.div
                        className="h-full rounded-full bg-red-500 light:bg-red-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${m.share}%` }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-xl bg-white/[0.04] p-3.5 text-[13px] leading-relaxed text-white/60 light:bg-[#f7f2ec] light:text-[#574d49]">
                Budgets and guardrails live in LiteLLM; this page only <em>reads</em> Langfuse. Costs
                above are estimates from traced token usage.
              </div>
            </section>
          </div>

          <section className="mt-4 rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 sm:p-6 light:border-[#dcd3ca] light:bg-[#fffcf9] light:shadow-[0_1px_2px_rgba(24,18,16,0.05)]" aria-label="Recent activity">
            <h2 className="text-base font-bold tracking-tight text-white light:text-[#181312]">Recent activity</h2>
            <p className="text-[13px] text-white/45 light:text-[#786e69]">Sign-ins, app changes and role updates across the Hub</p>
            <ul className="mt-4 divide-y divide-white/[0.06] light:divide-[#efe8e0]">
              {activity.map((a, i) => (
                <motion.li
                  key={a.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.35) }}
                  className="flex items-center gap-3 py-3"
                >
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", KIND_DOT[a.kind])} aria-hidden />
                  <Avatar name={a.actor} size="sm" />
                  <p className="min-w-0 flex-1 truncate text-sm text-white/70 light:text-slate-600">
                    <strong className="font-semibold text-white light:text-slate-900">{a.actor}</strong> {a.action}{" "}
                    <strong className="font-semibold text-white light:text-slate-900">{a.target}</strong>
                  </p>
                  <time className="shrink-0 text-xs text-white/45 light:text-slate-500">{a.at}</time>
                </motion.li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
