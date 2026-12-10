import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow && <p className="label-xs mb-2 font-mono text-red-400 light:text-red-600">{eyebrow}</p>}
        <h1 className="font-display text-[clamp(26px,3.6vw,46px)] text-white light:text-slate-900">{title}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-white/60 light:text-slate-600">{subtitle}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
