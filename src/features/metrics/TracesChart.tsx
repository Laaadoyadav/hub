import { useState } from "react";
import { motion } from "motion/react";
import type { MetricPoint } from "@/types";
import { fmtNum, fmtMoney } from "@/lib/format";
import { useTheme } from "@/context/ThemeContext";

export function TracesChart({ data }: { data: MetricPoint[] }) {
  const { isLight } = useTheme();
  const [hover, setHover] = useState<number | null>(null);
  const W = 720;
  const H = 240;
  const PAD = 28;
  const max = Math.max(...data.map((d) => d.traces)) * 1.1;
  const x = (i: number) => PAD + (i / (data.length - 1)) * (W - PAD * 2);
  const y = (v: number) => H - PAD - (v / max) * (H - PAD * 2 - 8);
  const line = data
    .map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.traces).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(data.length - 1).toFixed(1)},${H - PAD} L${x(0).toFixed(1)},${H - PAD} Z`;
  const maxLatency = Math.max(...data.map((d) => d.latency));

  const gridStroke = isLight ? "rgba(24,19,18,0.1)" : "rgba(255,255,255,0.08)";
  const axisText = isLight ? "rgba(24,19,18,0.55)" : "rgba(255,255,255,0.4)";
  const dotFill = isLight ? "#fffcf9" : "#0c0c0d";
  const tooltipBg = isLight ? "#fffcf9" : "#161617";
  const tooltipStroke = isLight ? "rgba(24,19,18,0.16)" : "rgba(255,255,255,0.14)";
  const tooltipTitle = isLight ? "#181312" : "#ffffff";
  const tooltipSub = isLight ? "#dc2626" : "#fca5a5";

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Traces chart. Peak ${fmtNum(Math.max(...data.map((d) => d.traces)))} traces. Avg latency around ${fmtNum(Math.round(data.reduce((s, d) => s + d.latency, 0) / data.length))} milliseconds.`}
      >
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line
              x1={PAD}
              x2={W - PAD}
              y1={H - PAD - (H - PAD * 2 - 8) * f}
              y2={H - PAD - (H - PAD * 2 - 8) * f}
              stroke={gridStroke}
              strokeWidth="1"
            />
            <text
              x={PAD - 6}
              y={H - PAD - (H - PAD * 2 - 8) * f + 4}
              textAnchor="end"
              fontSize="10"
              fill={axisText}
            >
              {fmtNum(Math.round(max * f))}
            </text>
          </g>
        ))}
        <motion.path
          d={area}
          fill="#ef4444"
          fillOpacity="0.12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        {data.map((d, i) => (
          <g key={i}>
            <rect
              x={x(i) - Math.max(14, (W - PAD * 2) / data.length / 2)}
              y={0}
              width={Math.max(28, (W - PAD * 2) / data.length)}
              height={H - PAD}
              fill={hover === i ? "rgba(239,68,68,0.08)" : "transparent"}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              tabIndex={0}
              aria-label={`${d.label}: ${fmtNum(d.traces)} traces`}
              style={{ outline: "none" }}
            />
            <circle
              cx={x(i)}
              cy={y(d.traces)}
              r={hover === i ? 5 : 3.5}
              fill={dotFill}
              stroke="#ef4444"
              strokeWidth="2.5"
              style={{ pointerEvents: "none" }}
            />
            <text
              x={x(i)}
              y={H - 8}
              textAnchor="middle"
              fontSize="10"
              fill={hover === i ? "#ef4444" : axisText}
              fontWeight={hover === i ? 700 : 400}
            >
              {d.label}
            </text>
          </g>
        ))}
        {hover !== null && data[hover] && (
          <g style={{ pointerEvents: "none" }}>
            <rect
              x={Math.min(Math.max(x(hover) - 96, 8), W - 204)}
              y={8}
              width={196}
              height={52}
              rx={8}
              fill={tooltipBg}
              stroke={tooltipStroke}
            />
            <text
              x={Math.min(Math.max(x(hover) - 96, 8), W - 204) + 12}
              y={28}
              fontSize="11"
              fill={tooltipTitle}
              fontWeight="700"
            >
              {data[hover].label} · {fmtNum(data[hover].traces)} traces
            </text>
            <text
              x={Math.min(Math.max(x(hover) - 96, 8), W - 204) + 12}
              y={46}
              fontSize="10.5"
              fill={tooltipSub}
            >
              {fmtMoney(data[hover].cost)} · {fmtNum(data[hover].latency)} ms (peak {fmtNum(maxLatency)})
            </text>
          </g>
        )}
      </svg>
      <p className="mt-1 text-center text-xs text-white/45 light:text-slate-500">
        {hover !== null && data[hover]
          ? `${data[hover].label}: ${fmtNum(data[hover].traces)} traces · ${fmtNum(data[hover].tokens)} tokens`
          : "Hover or tap a point for detail"}
      </p>
    </div>
  );
}
