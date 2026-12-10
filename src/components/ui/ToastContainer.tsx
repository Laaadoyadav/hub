import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import type { Toast } from "@/types";

export function ToastContainer({
  toasts,
  dismiss,
}: {
  toasts: Toast[];
  dismiss: (id: number) => void;
}) {
  return (
    <div
      className="pointer-events-none fixed right-4 bottom-4 z-[90] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24 }}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-white/10 bg-[#0c0c0d] p-4 shadow-2xl shadow-black/70 light:border-slate-200 light:bg-white light:shadow-slate-900/15"
          >
            {t.kind === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400 light:text-emerald-600" aria-hidden />}
            {t.kind === "error" && <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400 light:text-rose-600" aria-hidden />}
            {t.kind === "info" && <Info className="mt-0.5 h-5 w-5 shrink-0 text-red-400 light:text-red-600" aria-hidden />}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white light:text-slate-900">{t.title}</p>
              {t.message && <p className="mt-0.5 text-[13px] leading-snug text-white/60 light:text-slate-600">{t.message}</p>}
            </div>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-white/45 hover:bg-white/[0.08] hover:text-white/70 light:text-slate-400 light:hover:bg-slate-100 light:hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
