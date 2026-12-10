import type { ViewKey } from "@/types";
import { motion } from "motion/react";
import { LANDING_LINKS } from "@/config/navigation";

const fade = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

export function StatsSection() {
  const stats = [
    { value: "15", label: "Applications listed" },
    { value: "06", label: "Categories" },
    { value: "93%", label: "Behind Okta SSO" },
    { value: "51,567", label: "AI traces · last 7 days" },
  ];

  return (
    <section className="border-t border-white/10 light:border-[#dcd3ca] light:bg-[#f7f2ec]">
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10 light:lg:divide-[#dcd3ca]">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              {...fade}
              transition={{ ...fade.transition }}
              className="border-b border-white/10 py-10 lg:border-b-0 lg:px-8 lg:py-16 light:border-[#dcd3ca]"
            >
              <p className="font-display text-[clamp(38px,5.4vw,96px)] text-white light:text-[#181312]">
                {s.value}
              </p>
              <p className="label-xs mt-3 text-white/45 light:text-red-700/80">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingFooter({ onNavigate }: { onNavigate: (v: ViewKey) => void }) {
  return (
    <footer className="border-t border-white/10 light:border-[#dcd3ca] light:bg-[#ebe4dc]">
      <div className="mx-auto grid max-w-[1680px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <p className="text-[13px] font-bold tracking-[0.2em] text-white uppercase light:text-[#181312]">
            Security Transformation <span className="text-white/45 light:text-[#7c2d2a]">Hub</span>
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2">
          {LANDING_LINKS.map((l) => (
            <button
              key={l.key}
              onClick={() => onNavigate(l.key)}
              className="label-xs py-1.5 text-left text-white/60 transition hover:text-white light:text-[#574d49] light:hover:text-[#181312]"
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="text-sm leading-relaxed text-white/45 lg:text-right light:text-[#635955]">
          <p>Express · node:sqlite · oauth2-proxy · Redis · Nginx · Langfuse MCP via LiteLLM · Docker Compose</p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.12em] uppercase">
            Internal use only · Authorised security groups
          </p>
        </div>
      </div>
    </footer>
  );
}
