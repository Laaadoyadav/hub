import { cn } from "@/lib/cn";

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 light:border-slate-200 light:bg-white" role="status" aria-label="Loading applications">
      <div className="flex gap-3">
        <div className="skeleton h-11 w-11 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-2/3 rounded" />
          <div className="skeleton h-3 w-1/3 rounded" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
      </div>
      <div className="skeleton mt-4 h-6 w-24 rounded-full" />
    </div>
  );
}

export function SkeletonRow({ cols = 4 }: { cols?: number }) {
  return (
    <div className="space-y-2 p-4" role="status" aria-label="Loading">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          {Array.from({ length: cols }).map((__, j) => (
            <div key={j} className={cn("skeleton h-4 rounded", j === 0 ? "w-48" : "w-28")} />
          ))}
        </div>
      ))}
    </div>
  );
}
