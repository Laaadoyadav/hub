import { motion } from "motion/react";
import { ShieldAlert, KeyRound, LifeBuoy, UserCog, Clock3, UsersRound } from "lucide-react";
import { ROLE_LABEL } from "@/config/permissions";
import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@/context/NavigationContext";

export default function AccessDeniedPage({ required = "a higher role" }: { required?: string }) {
  const { user, openAccessRequest } = useAuth();
  const { navigate } = useNavigation();

  const personaName = user?.name;
  const personaRole = user ? ROLE_LABEL[user.role] : undefined;

  const reasons = [
    {
      icon: UsersRound,
      title: "Your role isn't enough for this page",
      text: `This area requires ${required}. You're signed in${personaName ? ` as ${personaName}` : ""}${personaRole ? ` with the ${personaRole} role` : ""}. Ask an admin to change your role in Access Management.`,
    },
    {
      icon: UserCog,
      title: "Your Okta group may not include this app",
      text: "Roles come from oauth2-proxy group claims (e.g. security-admins). If your group changed in Okta, sign out and back in to refresh the session in Redis.",
    },
    {
      icon: Clock3,
      title: "Session expired or step-up required",
      text: "Sensitive actions can require a fresh MFA check. Returning to Okta and signing in again usually resolves this within a minute.",
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl">
      <div className="rounded-3xl border border-white/10 bg-[#0c0c0d] p-8 text-center sm:p-10 light:border-slate-200 light:bg-white light:shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/30 light:bg-amber-50 light:text-amber-600 light:ring-amber-200">
          <ShieldAlert className="h-8 w-8" aria-hidden />
        </span>
        <p className="label-xs mt-5 font-mono text-amber-300 light:text-amber-700">403 · Access denied</p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl light:text-slate-900">
          You don't have access to this page
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-white/60 light:text-slate-600">
          The Hub understood who you are — it just can't show this. Here's what's most likely going
          on and how to fix it.
        </p>

        <div className="mt-7 space-y-3 text-left">
          {reasons.map((r) => (
            <div key={r.title} className="flex gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 light:border-slate-200 light:bg-slate-50">
              <r.icon className="mt-0.5 h-5 w-5 shrink-0 text-red-400 light:text-red-600" aria-hidden />
              <div>
                <h2 className="text-sm font-bold text-white light:text-slate-900">{r.title}</h2>
                <p className="mt-0.5 text-[13px] leading-relaxed text-white/60 light:text-slate-600">{r.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <button
            onClick={openAccessRequest}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black hover:bg-white/90 light:bg-slate-900 light:text-white light:hover:bg-slate-800"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden /> Request access
          </button>
          <button
            onClick={() => navigate("signin")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0c0c0d] px-5 py-3 text-sm font-semibold text-white/80 hover:bg-white/[0.04] light:border-slate-300 light:bg-white light:text-slate-700 light:hover:bg-slate-100"
          >
            <KeyRound className="h-4 w-4" aria-hidden /> Sign in as someone else
          </button>
          <button
            onClick={() => navigate("directory")}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-red-300 hover:bg-white/[0.06] light:text-red-600 light:hover:bg-red-50"
          >
            Back to directory
          </button>
        </div>

        <p className="mt-5 font-mono text-[11px] text-white/45 light:text-slate-500">
          Express: 403 FORBIDDEN_ROLE · oauth2-proxy: session valid · Redis: claims refreshed{" "}
          <span className="text-white/30 light:text-slate-300">|</span> support: #security-hub-help
        </p>
      </div>
    </motion.div>
  );
}
