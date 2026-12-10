import { Star, KeyRound, ShieldCheck, Clock, User, List, ExternalLink } from "lucide-react";
import type { AppEntry } from "@/types";
import { AppTile, Modal, StatusBadge } from "@/components/ui";

interface AppDetailModalProps {
  app: AppEntry | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onLaunch: (app: AppEntry) => void;
}

export function AppDetailModal({
  app,
  onClose,
  isFavorite,
  onToggleFavorite,
  onLaunch,
}: AppDetailModalProps) {
  const isComingSoon = Boolean(app && (app.comingSoon || !app.url.trim()));
  const platformLabel = app?.platform && app.platform !== "None" ? app.platform : undefined;

  return (
    <Modal
      open={!!app}
      onClose={onClose}
      title={app?.name ?? ""}
      subtitle={app ? `${app.category}${platformLabel ? ` · ${platformLabel}` : ""} · /${app.slug}` : undefined}
    >
      {app && (
        <div>
          <div className="flex items-start gap-4">
            <AppTile name={app.name} hue={app.iconHue} icon={app.icon} color={app.color} size="lg" />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {isComingSoon ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 ring-1 ring-inset ring-amber-500/30 light:bg-amber-50 light:text-amber-800 light:ring-amber-600/20">
                  Coming Soon
                </span>
              ) : (
                <StatusBadge status={app.status} />
              )}
              {app.sso && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-semibold text-red-300 ring-1 ring-inset ring-red-500/30 light:bg-red-50 light:text-red-700 light:ring-red-600/20">
                  <KeyRound className="h-3 w-3" aria-hidden /> SSO via Okta
                </span>
              )}
              <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-white/65 light:bg-slate-100 light:text-slate-700">
                {app.access === "all-staff"
                  ? "All staff"
                  : app.access === "security-team"
                  ? "Security team"
                  : "Admins only"}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-white/70 light:text-slate-600">{app.description}</p>

          <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl bg-white/[0.04] p-4 text-sm sm:grid-cols-2 light:bg-slate-50">
            <div className="flex gap-2.5">
              <User className="mt-0.5 h-4 w-4 text-white/45 light:text-slate-400" aria-hidden />
              <div>
                <dt className="text-xs font-medium text-white/45 light:text-slate-500">Owner / Team</dt>
                <dd className="font-semibold text-white/90 light:text-slate-900">
                  {app.owner}{app.ownerTeam ? ` · ${app.ownerTeam}` : ""}
                </dd>
              </div>
            </div>
            <div className="flex gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 text-white/45 light:text-slate-400" aria-hidden />
              <div>
                <dt className="text-xs font-medium text-white/45 light:text-slate-500">Access</dt>
                <dd className="font-semibold text-white/90 light:text-slate-900">{app.access.replace(/-/g, " ")}</dd>
              </div>
            </div>
            <div className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 text-white/45 light:text-slate-400" aria-hidden />
              <div>
                <dt className="text-xs font-medium text-white/45 light:text-slate-500">Last reviewed</dt>
                <dd className="font-semibold text-white/90 light:text-slate-900">{app.lastReviewed}</dd>
              </div>
            </div>
            <div className="flex gap-2.5">
              <List className="mt-0.5 h-4 w-4 text-white/45 light:text-slate-400" aria-hidden />
              <div>
                <dt className="text-xs font-medium text-white/45 light:text-slate-500">Tags</dt>
                <dd className="font-semibold text-white/90 light:text-slate-900">{app.tags.length ? app.tags.join(", ") : "—"}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            {!isComingSoon && (
              <button
                onClick={() => onLaunch(app)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-white/90 sm:flex-none light:bg-slate-900 light:text-white light:hover:bg-slate-800"
              >
                Launch application <ExternalLink className="h-4 w-4" aria-hidden />
              </button>
            )}
            <button
              onClick={() => onToggleFavorite(app.id)}
              aria-pressed={isFavorite}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0c0c0d] px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/[0.04] light:border-slate-300 light:bg-white light:text-slate-700 light:hover:bg-slate-100"
            >
              <Star className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} aria-hidden />{" "}
              {isFavorite ? "Favourited" : "Add to favourites"}
            </button>
          </div>
          {!isComingSoon && (
            <p className="mt-3 font-mono text-[11px] break-all text-white/45 light:text-slate-500">{app.url}</p>
          )}
        </div>
      )}
    </Modal>
  );
}
