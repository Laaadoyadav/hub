import { motion } from "motion/react";
import { ArrowUpRight, Star, KeyRound, User } from "lucide-react";
import type { AppEntry } from "@/types";
import { cn } from "@/lib/cn";
import { AppTile, StatusBadge } from "@/components/ui";

interface AppCardProps {
  app: AppEntry;
  fav: boolean;
  onToggleFav: () => void;
  onOpen: () => void;
  index: number;
}

export function AppCard({ app, fav, onToggleFav, onOpen, index }: AppCardProps) {
  const isComingSoon = Boolean(app.comingSoon || !app.url.trim());
  const platformLabel = app.platform && app.platform !== "None" ? app.platform : "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.35), duration: 0.3, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 transition hover:-translate-y-0.5 hover:border-white/20 hover:shadow-2xl hover:shadow-black/60 light:border-[#dcd3ca] light:bg-[#fffcf9] light:hover:border-[#b8aba0] light:hover:shadow-lg light:hover:shadow-stone-900/10"
    >
      <div className="flex items-start gap-3">
        <AppTile name={app.name} hue={app.iconHue} icon={app.icon} color={app.color} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-bold tracking-tight text-white light:text-slate-900">{app.name}</h3>
          <p className="mt-0.5 text-xs font-medium text-white/45 light:text-slate-500">
            {app.category}
            {platformLabel ? ` · ${platformLabel}` : ""}
          </p>
        </div>
        <button
          onClick={onToggleFav}
          aria-pressed={fav}
          aria-label={fav ? `Remove ${app.name} from favourites` : `Add ${app.name} to favourites`}
          className={cn(
            "rounded-lg p-1.5 transition",
            fav
              ? "text-amber-500"
              : "text-white/30 hover:bg-white/[0.08] hover:text-amber-500 light:text-slate-400 light:hover:bg-slate-100"
          )}
        >
          <Star className="h-[18px] w-[18px]" fill={fav ? "currentColor" : "none"} aria-hidden />
        </button>
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-white/60 light:text-slate-600">
        {app.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {isComingSoon ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 ring-1 ring-inset ring-amber-500/30 light:bg-amber-50 light:text-amber-800 light:ring-amber-600/20">
            Coming Soon
          </span>
        ) : (
          <StatusBadge status={app.status} />
        )}
        {app.sso && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-semibold text-red-300 ring-1 ring-inset ring-red-500/30 light:bg-red-50 light:text-red-700 light:ring-red-600/20">
            <KeyRound className="h-3 w-3" aria-hidden /> SSO
          </span>
        )}
        {app.tags.slice(0, 2).map((t) => (
          <span
            key={t}
            className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-medium text-white/65 light:bg-slate-100 light:text-slate-700"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5 light:border-slate-100">
        <p className="flex min-w-0 items-center gap-1.5 text-xs text-white/45 light:text-slate-500">
          <User className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">
            {app.owner} · {app.ownerTeam}
          </span>
        </p>
        {isComingSoon ? (
          <span className="shrink-0 rounded-lg px-2 py-1 text-[12px] font-semibold text-white/40 light:text-slate-400">
            Coming Soon
          </span>
        ) : (
          <button
            onClick={onOpen}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-bold text-red-300 transition hover:bg-white/[0.06] light:text-red-600 light:hover:bg-red-50"
          >
            Open{" "}
            <ArrowUpRight
              className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </button>
        )}
      </div>
    </motion.article>
  );
}
