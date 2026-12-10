import { motion } from "motion/react";
import { AlertTriangle, RotateCcw, SearchX } from "lucide-react";

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0c0c0d] px-6 py-14 text-center light:border-slate-300 light:bg-slate-50"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.08] text-white/50 light:bg-slate-200 light:text-slate-500">
        <SearchX className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-semibold text-white light:text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/60 light:text-slate-600">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 light:bg-slate-900 light:text-white light:hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> {actionLabel}
        </button>
      )}
    </motion.div>
  );
}

export function ErrorState({
  title = "Couldn't load this data",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/5 px-6 py-12 text-center light:border-rose-200 light:bg-rose-50">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-400 light:bg-rose-100 light:text-rose-600">
        <AlertTriangle className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-semibold text-white light:text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-white/70 light:text-slate-600">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90 light:bg-slate-900 light:text-white light:hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> Try again
        </button>
      )}
    </div>
  );
}
