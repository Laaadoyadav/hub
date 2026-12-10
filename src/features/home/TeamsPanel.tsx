import { ShieldAlert, Scale, Activity, Siren, Flame, Cloud } from "lucide-react";

const TEAMS = [
  { icon: ShieldAlert, label: "Vulnerability Management" },
  { icon: Scale, label: "Governance, Risk & Compliance" },
  { icon: Activity, label: "Security Monitoring & Analysis" },
  { icon: Siren, label: "Security Operations Centre" },
  { icon: Flame, label: "Incident Response" },
  { icon: Cloud, label: "Cloud Security" },
];

export function TeamsPanel({ className }: { className?: string }) {
  return (
    <aside aria-label="Teams adopting AI" className={className}>
      <div className="rounded-2xl border border-white/20 bg-black/75 p-5 shadow-2xl shadow-black/70 backdrop-blur-md light:border-red-900/15 light:bg-white/85 light:shadow-xl light:shadow-red-950/10">
        <h2 className="font-display text-[21px] leading-[1.05] text-red-400 light:text-red-700">Teams Adopting AI</h2>
        <ul className="mt-4 divide-y divide-white/15 border-t border-white/15 light:divide-[#e7dcd5] light:border-[#e7dcd5]">
          {TEAMS.map((t) => (
            <li key={t.label} className="flex items-center gap-3 py-3">
              <t.icon className="h-4 w-4 shrink-0 text-red-400 light:text-red-600" aria-hidden />
              <span className="text-[13px] leading-snug font-semibold text-white/95 light:text-[#1f1817]">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
