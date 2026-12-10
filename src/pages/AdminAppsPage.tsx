import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Pencil,
  Trash2,
  Search,
  Loader2,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Plus,
} from "lucide-react";
import type { AppEntry } from "@/types";
import { cn } from "@/lib/cn";
import { AppTile, EmptyState, Modal, PageHeader, SkeletonRow, inputCls } from "@/components/ui";
import { AppEditorForm } from "@/features/admin/AppEditorForm";
import { APP_CATEGORIES, PRESET_PLATFORMS } from "@/features/admin/appAppearance";
import { useAuth } from "@/context/AuthContext";
import { useHubData } from "@/context/HubDataContext";

export default function AdminAppsPage() {
  const { user } = useAuth();
  const { apps, appsLoading, createApp, updateApp, deleteApp } = useHubData();
  const role = user?.role ?? "viewer";

  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AppEntry | null>(null);
  const [deleting, setDeleting] = useState<AppEntry | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const canEdit = role === "admin" || role === "editor";
  const canDelete = role === "admin";

  const platformOptions = useMemo(() => {
    const set = new Set<string>(PRESET_PLATFORMS);
    for (const app of apps) {
      if (app.category === "Platform" && app.name.trim()) {
        set.add(app.name.trim());
      }
      if (app.platform && app.platform !== "None") {
        set.add(app.platform);
      }
    }
    return Array.from(set);
  }, [apps]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((a) =>
      [a.name, a.category, a.description, a.ownerTeam, a.platform ?? "", ...a.tags]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [apps, query]);

  const groupedSections = useMemo(() => {
    const knownKeys = new Set<string>(APP_CATEGORIES.map((c) => c.value));
    const sections: { key: string; heading: string; items: AppEntry[] }[] = APP_CATEGORIES.map(
      (cat) => ({
        key: cat.value,
        heading: cat.heading,
        items: filtered.filter((a) => a.category === cat.value),
      })
    ).filter((s) => s.items.length > 0);

    const otherItems = filtered.filter((a) => !knownKeys.has(a.category));
    if (otherItems.length > 0) {
      sections.push({
        key: "other",
        heading: "OTHER",
        items: otherItems,
      });
    }
    return sections;
  }, [filtered]);

  const confirmDelete = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    const ok = await deleteApp(deleting);
    setDeleteBusy(false);
    if (ok) {
      if (editing?.id === deleting.id) {
        setEditing(null);
      }
      setDeleting(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Admin · /admin"
        title={editing ? `Edit “${editing.name}”` : "Add application / agent"}
        subtitle="Changes appear on the landing page immediately — no code change needed."
        actions={
          editing ? (
            <button
              onClick={() => setEditing(null)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.08] light:border-slate-300 light:bg-white light:text-slate-900 light:hover:bg-slate-100"
            >
              <Plus className="h-4 w-4" aria-hidden /> New application / agent
            </button>
          ) : undefined
        }
      />

      {/* Permission note */}
      <div
        className={cn(
          "mb-5 flex items-start gap-3 rounded-xl border p-4 text-sm",
          canDelete
            ? "border-white/15 bg-white/[0.04] text-white light:border-slate-200 light:bg-white light:text-slate-800"
            : "border-amber-500/30 bg-amber-500/10 text-amber-200 light:border-amber-300 light:bg-amber-50 light:text-amber-900"
        )}
      >
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
        <p className="leading-relaxed">
          Signed in as <strong className="capitalize">{role}</strong>.{" "}
          {role === "admin" &&
            "You can create, edit and delete entries. Deletes are recorded in the activity feed."}
          {role === "editor" &&
            "You can create and edit entries. Deleting an entry requires an Admin — the trash button is disabled."}
          {role === "viewer" &&
            "Viewers can browse but not modify the directory. Switch to an Editor or Admin role to make changes."}
        </p>
      </div>

      {/* Two-column workspace matching the admin design */}
      <div className="grid gap-6 rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 light:border-[#dcd3ca] light:bg-[#fffcf9] light:shadow-[0_1px_3px_rgba(24,18,16,0.06),0_12px_32px_rgba(24,18,16,0.04)]">
        {/* Left column: Add / Edit Form */}
        <div>
          <AppEditorForm
            editing={editing}
            platformOptions={platformOptions}
            disabled={!canEdit}
            onCancelEdit={() => setEditing(null)}
            onCreate={createApp}
            onUpdate={updateApp}
          />
        </div>

        {/* Right column: Existing grouped list */}
        <div className="flex flex-col border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 light:border-[#e6dfd7]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-white light:text-slate-900">
              Existing ({apps.length})
            </h2>
            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-white/45 light:text-slate-400"
                aria-hidden
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                aria-label="Filter existing applications and agents"
                placeholder="Filter..."
                className={cn(inputCls, "py-1.5 pr-3 pl-8 text-xs")}
              />
            </div>
          </div>

          {appsLoading ? (
            <SkeletonRow />
          ) : groupedSections.length === 0 ? (
            <EmptyState
              title={apps.length === 0 ? "No entries yet" : "No matching entries"}
              message={
                apps.length === 0
                  ? "Use the form on the left to add your first application or agent."
                  : "Try another filter term or clear the filter."
              }
              actionLabel={query ? "Clear filter" : undefined}
              onAction={query ? () => setQuery("") : undefined}
            />
          ) : (
            <div className="scroll-thin flex-1 space-y-5 overflow-y-auto pr-1 lg:max-h-[700px]">
              {groupedSections.map((section) => (
                <section key={section.key} aria-label={section.heading}>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <h3 className="text-[11px] font-bold tracking-[0.12em] text-white/45 uppercase light:text-slate-500">
                      {section.heading}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-white/40 light:text-slate-400">
                      {section.items.length}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {section.items.map((a, i) => {
                      const isEditing = editing?.id === a.id;
                      const isComingSoon = Boolean(a.comingSoon || !a.url.trim());
                      return (
                        <motion.li
                          key={a.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: Math.min(i * 0.02, 0.25) }}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border px-3 py-2.5 transition",
                            isEditing
                              ? "border-red-500/60 bg-red-500/[0.08] light:border-red-500 light:bg-red-50"
                              : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04] light:border-[#e6dfd7] light:bg-[#f7f2ec]/75 light:hover:border-[#cfc4b9] light:hover:bg-[#f2ebe3]"
                          )}
                        >
                          <AppTile
                            name={a.name}
                            hue={a.iconHue}
                            icon={a.icon}
                            color={a.color}
                            size="sm"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-semibold text-white light:text-slate-900">{a.name}</p>
                              {isComingSoon && (
                                <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300 light:bg-amber-100 light:text-amber-800">
                                  Coming Soon
                                </span>
                              )}
                            </div>
                            {(a.ownerTeam || (a.platform && a.platform !== "None")) && (
                              <p className="truncate text-[11px] text-white/40 light:text-slate-500">
                                {[
                                  a.platform && a.platform !== "None" ? a.platform : null,
                                  a.ownerTeam || null,
                                ]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setEditing(a)}
                              disabled={!canEdit}
                              aria-label={`Edit ${a.name}`}
                              title={canEdit ? `Edit ${a.name}` : "Editors & Admins only"}
                              className="rounded-lg p-1.5 text-white/50 transition enabled:hover:bg-white/[0.08] enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-35 light:text-slate-400 light:enabled:hover:bg-slate-200/70 light:enabled:hover:text-slate-900"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleting(a)}
                              disabled={!canDelete}
                              aria-label={`Delete ${a.name}`}
                              title={canDelete ? `Delete ${a.name}` : "Admins only"}
                              className="rounded-lg p-1.5 text-white/50 transition enabled:hover:bg-rose-500/15 enabled:hover:text-rose-400 disabled:cursor-not-allowed disabled:opacity-35 light:text-slate-400 light:enabled:hover:bg-rose-100 light:enabled:hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden />
                            </button>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}

          <p className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3.5 text-xs text-white/45 light:border-slate-200 light:text-slate-500">
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/35 light:text-slate-400" aria-hidden />
            <span>
              Tip: leave the URL empty to show a &ldquo;Coming Soon&rdquo; card with no launch link.
            </span>
          </p>
        </div>
      </div>

      {/* Delete confirmation modal */}
      <Modal
        open={!!deleting}
        onClose={() => !deleteBusy && setDeleting(null)}
        title="Delete this entry?"
        subtitle="This removes the application from the directory. The app itself is not uninstalled."
      >
        {deleting && (
          <div>
            <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 light:border-rose-200 light:bg-rose-50">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400 light:text-rose-600" aria-hidden />
              <p className="text-sm leading-relaxed text-white/80 light:text-slate-700">
                <strong>&ldquo;{deleting.name}&rdquo;</strong> ({deleting.category}) will be removed
                from the directory for everyone. This can&apos;t be undone from the UI — you&apos;d
                re-add it with the form.
              </p>
            </div>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                onClick={() => setDeleting(null)}
                disabled={deleteBusy}
                className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/[0.04] disabled:opacity-50 light:border-slate-300 light:text-slate-700 light:hover:bg-slate-100"
              >
                Keep entry
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleteBusy}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-500 disabled:opacity-60"
              >
                {deleteBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Deleting…
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" aria-hidden /> Delete entry
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
