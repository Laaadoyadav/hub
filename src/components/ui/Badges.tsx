import type { AppStatus, Role } from "@/types";
import { cn } from "@/lib/cn";

const STATUS_STYLE: Record<AppStatus, { label: string; cls: string; dot: string }> = {
  live:        { label: "Live",        cls: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30 light:bg-emerald-50 light:text-emerald-700 light:ring-emerald-600/20", dot: "bg-emerald-500" },
  beta:        { label: "Beta",        cls: "bg-amber-500/10 text-amber-300 ring-amber-500/30 light:bg-amber-50 light:text-amber-700 light:ring-amber-600/20",       dot: "bg-amber-500" },
  maintenance: { label: "Maintenance", cls: "bg-sky-500/10 text-sky-300 ring-sky-500/30 light:bg-sky-50 light:text-sky-700 light:ring-sky-600/20",             dot: "bg-sky-500" },
  deprecated:  { label: "Deprecated",  cls: "bg-white/[0.06] text-white/55 ring-white/15 light:bg-slate-100 light:text-slate-600 light:ring-slate-300",            dot: "bg-white/40 light:bg-slate-400" },
};

export function StatusBadge({ status }: { status: AppStatus }) {
  const s = STATUS_STYLE[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset", s.cls)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} aria-hidden /> {s.label}
    </span>
  );
}

const ROLE_STYLE: Record<Role, string> = {
  admin: "bg-white text-black light:bg-slate-900 light:text-white",
  editor: "bg-white/[0.06] text-red-300 ring-1 ring-inset ring-red-500/30 light:bg-red-50 light:text-red-700 light:ring-red-600/20",
  viewer: "bg-white/[0.08] text-white/75 ring-1 ring-inset ring-white/15 light:bg-slate-100 light:text-slate-700 light:ring-slate-300",
};

export function RoleBadge({ role }: { role: Role }) {
  const label = role === "admin" ? "Admin" : role === "editor" ? "Editor" : "Viewer";
  return (
    <span className={cn("inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase", ROLE_STYLE[role])}>
      {label}
    </span>
  );
}
