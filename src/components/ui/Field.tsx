import type { ReactNode } from "react";

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-white/90 light:text-slate-800">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-xs font-medium text-rose-400 light:text-rose-600">
          {error}
        </span>
      ) : hint ? (
        <span className="mt-1 block text-xs text-white/45 light:text-slate-500">{hint}</span>
      ) : null}
    </label>
  );
}

export const inputCls =
  "w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 transition focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/25 light:border-[#d8cec4] light:bg-[#f9f6f2] light:text-[#181312] light:placeholder:text-[#9c918b] light:focus:bg-white";
