import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import type { AppEntry, CreateAppInput, UpdateAppInput } from "@/types";
import { cn } from "@/lib/cn";
import { inputCls } from "@/components/ui";
import {
  APP_CATEGORIES,
  APP_COLORS,
  APP_ICONS,
  DEFAULT_COLOR,
  DEFAULT_ICON,
  hexToHue,
} from "@/features/admin/appAppearance";

export type AdminAppFormState = {
  name: string;
  description: string;
  category: string;
  url: string;
  icon: string;
  color: string;
  platform: string;
  team: string;
  comingSoon: boolean;
};

const createBlankForm = (): AdminAppFormState => ({
  name: "",
  description: "",
  category: "",
  url: "",
  icon: DEFAULT_ICON,
  color: DEFAULT_COLOR,
  platform: "None",
  team: "",
  comingSoon: false,
});

function FieldLabel({
  label,
  required,
  error,
}: {
  label: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <span className="text-[11px] font-bold tracking-[0.12em] text-white/70 uppercase light:text-slate-600">
        {label}
        {required && <span className="ml-0.5 text-red-400 light:text-red-600">*</span>}
      </span>
      {error && (
        <span role="alert" className="text-xs font-medium text-rose-400 light:text-rose-600">
          {error}
        </span>
      )}
    </div>
  );
}

interface AppEditorFormProps {
  editing: AppEntry | null;
  platformOptions: string[];
  disabled?: boolean;
  onCancelEdit?: () => void;
  onCreate: (input: CreateAppInput) => Promise<boolean>;
  onUpdate: (id: string, input: UpdateAppInput) => Promise<boolean>;
}

export function AppEditorForm({
  editing,
  platformOptions,
  disabled,
  onCancelEdit,
  onCreate,
  onUpdate,
}: AppEditorFormProps) {
  const [form, setForm] = useState<AdminAppFormState>(createBlankForm);
  const [errors, setErrors] = useState<Partial<Record<keyof AdminAppFormState, string>>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        description: editing.description,
        category: editing.category,
        url: editing.url,
        icon: editing.icon || DEFAULT_ICON,
        color: editing.color || DEFAULT_COLOR,
        platform: editing.platform || "None",
        team: editing.ownerTeam || "",
        comingSoon: Boolean(editing.comingSoon || !editing.url.trim()),
      });
    } else {
      setForm(createBlankForm());
    }
    setErrors({});
  }, [editing]);

  const set = <K extends keyof AdminAppFormState>(k: K, v: AdminAppFormState[K]) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || saving) return;

    const errs: Partial<Record<keyof AdminAppFormState, string>> = {};
    if (form.name.trim().length < 2) {
      errs.name = "Enter at least 2 characters.";
    }
    if (form.description.trim().length < 5) {
      errs.description = "Enter a short summary.";
    }
    if (!form.category.trim()) {
      errs.category = "Select a category.";
    }
    const trimmedUrl = form.url.trim();
    if (trimmedUrl && !trimmedUrl.startsWith("/") && !/^https?:\/\//i.test(trimmedUrl)) {
      errs.url = "Start with https://, http://, or /";
    }

    setErrors(errs);
    if (Object.keys(errs).length) return;

    const isComingSoon = form.comingSoon || !trimmedUrl;
    const teamValue = form.team.trim();
    const today = new Date().toISOString().slice(0, 10);

    const payload: CreateAppInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      url: isComingSoon ? "" : trimmedUrl,
      icon: form.icon,
      color: form.color,
      iconHue: hexToHue(form.color),
      platform: form.platform === "None" ? "" : form.platform,
      ownerTeam: teamValue || "Security Engineering",
      owner: editing?.owner || teamValue || "Security Team",
      status: isComingSoon ? "beta" : editing?.status ?? "live",
      sso: editing?.sso ?? true,
      access: editing?.access ?? "security-team",
      tags: editing?.tags ?? [],
      lastReviewed: editing?.lastReviewed ?? today,
      comingSoon: isComingSoon,
    };

    setSaving(true);
    const ok = editing
      ? await onUpdate(editing.id, { ...payload, slug: editing.slug })
      : await onCreate(payload);
    setSaving(false);

    if (ok) {
      if (editing) {
        onCancelEdit?.();
      } else {
        setForm(createBlankForm());
      }
      setErrors({});
    }
  };

  const categoryInList = APP_CATEGORIES.some((c) => c.value === form.category);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <FieldLabel label="Name" required error={errors.name} />
        <input
          type="text"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          disabled={disabled}
          placeholder="e.g. Threat Intel Platform"
          className={cn(inputCls, "disabled:cursor-not-allowed disabled:opacity-50")}
        />
      </div>

      <div>
        <FieldLabel label="Description" required error={errors.description} />
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          disabled={disabled}
          placeholder="Short summary shown on the card"
          className={cn(inputCls, "resize-none disabled:cursor-not-allowed disabled:opacity-50")}
        />
      </div>

      <div>
        <FieldLabel label="Category" required error={errors.category} />
        <select
          value={form.category}
          onChange={(e) => set("category", e.target.value)}
          disabled={disabled}
          className={cn(
            inputCls,
            !form.category && "text-white/45 light:text-slate-400",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          <option value="" className="bg-[#0c0c0d] text-white/60 light:bg-white light:text-slate-500">
            Select...
          </option>
          {APP_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value} className="bg-[#0c0c0d] text-white light:bg-white light:text-slate-900">
              {c.label}
            </option>
          ))}
          {form.category && !categoryInList && (
            <option value={form.category} className="bg-[#0c0c0d] text-white light:bg-white light:text-slate-900">
              {form.category}
            </option>
          )}
        </select>
      </div>

      <div>
        <FieldLabel label="Link (URL)" error={errors.url} />
        <input
          type="url"
          value={form.url}
          onChange={(e) => set("url", e.target.value)}
          disabled={disabled}
          placeholder="https://..."
          className={cn(inputCls, "font-mono text-[13px] disabled:cursor-not-allowed disabled:opacity-50")}
        />
      </div>

      <div>
        <FieldLabel label="Icon" />
        <div className="grid grid-cols-8 gap-2">
          {APP_ICONS.map((item) => {
            const IconComp = item.icon;
            const selected = form.icon === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                onClick={() => set("icon", item.id)}
                title={item.label}
                aria-label={`Select ${item.label} icon`}
                aria-pressed={selected}
                style={
                  selected
                    ? { backgroundColor: form.color, borderColor: form.color }
                    : undefined
                }
                className={cn(
                  "flex h-9 items-center justify-center rounded-lg border transition",
                  selected
                    ? "text-white shadow-sm ring-1 ring-white/25 light:ring-slate-900/15"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:bg-white/[0.06] hover:text-white light:border-slate-200 light:bg-slate-50 light:text-slate-600 light:hover:border-slate-300 light:hover:bg-slate-100 light:hover:text-slate-900",
                  "disabled:cursor-not-allowed disabled:opacity-50"
                )}
              >
                <IconComp className="h-4 w-4" aria-hidden />
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <FieldLabel label="Color" />
        <div className="flex flex-wrap gap-2.5">
          {APP_COLORS.map((hex) => {
            const selected = form.color.toLowerCase() === hex.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                disabled={disabled}
                onClick={() => set("color", hex)}
                aria-label={`Select color ${hex}`}
                aria-pressed={selected}
                style={{ backgroundColor: hex }}
                className={cn(
                  "h-7 w-7 rounded-full transition",
                  selected
                    ? "scale-105 ring-2 ring-white ring-offset-2 ring-offset-[#0c0c0d] light:ring-slate-900 light:ring-offset-white"
                    : "opacity-85 hover:scale-105 hover:opacity-100",
                  "disabled:cursor-not-allowed disabled:opacity-40"
                )}
              />
            );
          })}
        </div>
      </div>

      <div>
        <FieldLabel label="Platform" />
        <select
          value={form.platform}
          onChange={(e) => set("platform", e.target.value)}
          disabled={disabled}
          className={cn(inputCls, "disabled:cursor-not-allowed disabled:opacity-50")}
        >
          <option value="None" className="bg-[#0c0c0d] text-white light:bg-white light:text-slate-900">
            None
          </option>
          {platformOptions.map((p) => (
            <option key={p} value={p} className="bg-[#0c0c0d] text-white light:bg-white light:text-slate-900">
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <FieldLabel label="Team" />
        <input
          type="text"
          value={form.team}
          onChange={(e) => set("team", e.target.value)}
          disabled={disabled}
          placeholder="e.g. Vulnerability Management"
          className={cn(inputCls, "disabled:cursor-not-allowed disabled:opacity-50")}
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 pt-0.5 text-sm text-white/80 select-none light:text-slate-700">
        <input
          type="checkbox"
          checked={form.comingSoon}
          onChange={(e) => set("comingSoon", e.target.checked)}
          disabled={disabled}
          className="h-4 w-4 rounded border-white/25 bg-white/[0.04] accent-[#b91c1c] focus:ring-2 focus:ring-red-500/30 light:border-slate-300 light:bg-white"
        />
        <span>Mark as &ldquo;Coming Soon&rdquo; (hides the launch link)</span>
      </label>

      <div className="flex flex-wrap items-center gap-2.5 pt-2">
        <button
          type="submit"
          disabled={disabled || saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#b91c1c] px-5 py-2.5 text-sm font-bold text-white transition enabled:hover:bg-[#dc2626] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Saving…
            </>
          ) : (
            <>
              <Save className="h-4 w-4" aria-hidden /> {editing ? "Save changes" : "Add"}
            </>
          )}
        </button>

        {editing && onCancelEdit && (
          <button
            type="button"
            disabled={saving}
            onClick={onCancelEdit}
            className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/[0.05] disabled:opacity-50 light:border-slate-300 light:text-slate-700 light:hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

