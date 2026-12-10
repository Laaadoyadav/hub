import { motion } from "motion/react";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  sub: string;
  delta?: number;
  invert?: boolean;
}

export function KpiCard({ icon: Icon, label, value, sub, delta, invert }: KpiCardProps) {
  const up = (delta ?? 0) >= 0;
  const good = invert ? !up : up;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 light:border-[#dcd3ca] light:bg-[#fffcf9] light:shadow-[0_1px_2px_rgba(24,18,16,0.05)]"
    >
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-white/60 light:text-slate-600">
          <Icon className="h-4 w-4 text-red-400 light:text-red-600" aria-hidden /> {label}
        </p>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold",
              good
                ? "bg-emerald-500/10 text-emerald-300 light:bg-emerald-50 light:text-emerald-700"
                : "bg-rose-500/10 text-rose-300 light:bg-rose-50 light:text-rose-700"
            )}
          >
            {up ? (
              <TrendingUp className="h-3 w-3" aria-hidden />
            ) : (
              <TrendingDown className="h-3 w-3" aria-hidden />
            )}{" "}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      <p className="mt-2 text-[28px] leading-none font-bold tracking-tight text-white light:text-slate-900">{value}</p>
      <p className="mt-1.5 text-[13px] text-white/45 light:text-slate-500">{sub}</p>
    </motion.div>
  );
}
