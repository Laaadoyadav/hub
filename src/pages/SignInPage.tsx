import { useState } from "react";
import { ShieldCheck, Lock, KeyRound, ArrowRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar, RoleBadge } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@/context/NavigationContext";

export default function SignInPage() {
  const { personas, signIn } = useAuth();
  const { navigate } = useNavigation();
  const [selectedId, setSelectedId] = useState(personas[0]?.id);
  const selected = personas.find((p) => p.id === selectedId) ?? personas[0];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0d] lg:grid-cols-2 light:border-slate-200 light:bg-white light:shadow-sm">
        {/* Left: explainer (adapts cleanly to dark crimson or light rose-coral .hero-glow) */}
        <div className="hero-glow relative p-8 text-white sm:p-10 light:text-[#181312]">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 light:bg-white/75 light:text-red-600 light:ring-red-900/15">
            <ShieldCheck className="h-6 w-6" aria-hidden />
          </span>
          <h1 className="font-display mt-6 text-[clamp(26px,3.4vw,44px)] text-white light:text-[#181312]">
            Sign in to the
            <br />
            Security Transformation Hub
          </h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/70 light:text-[#443b38]">
            Authentication is handled by your existing Okta tenant. This frontend never sees or
            stores your password — it only receives a signed session from oauth2-proxy.
          </p>
          <ol className="mt-8 space-y-4">
            {[
              ["You click “Sign in with Okta”", "The browser is sent to /oauth2/start, then to Okta over OIDC."],
              ["MFA & device posture in Okta", "Okta verifies you and returns an ID token to oauth2-proxy."],
              ["Session + role claims", "oauth2-proxy stores the session in Redis and passes X-Auth-Request-Groups to Express. Roles are mapped server-side."],
              ["You land in the Hub", "Every API call below carries the session cookie (credentials: include)."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-black light:bg-[#181312] light:text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t}</span>
                  <span className="block text-[13px] leading-snug text-white/55 light:text-[#5c4f4b]">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15 light:bg-white/70 light:text-[#3b3330] light:ring-red-900/15">Okta OIDC</span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15 light:bg-white/70 light:text-[#3b3330] light:ring-red-900/15">oauth2-proxy</span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15 light:bg-white/70 light:text-[#3b3330] light:ring-red-900/15">Redis sessions</span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15 light:bg-white/70 light:text-[#3b3330] light:ring-red-900/15">Nginx reverse proxy</span>
          </div>
        </div>

        {/* Right: action */}
        <div className="p-8 sm:p-10">
          <h2 className="text-xl font-bold tracking-tight text-white light:text-slate-900">Continue with Okta</h2>
          <p className="mt-1 text-sm text-white/60 light:text-slate-600">
            Use your company account. Access is limited to authorised security groups.
          </p>

          <button
            onClick={() => selected && signIn(selected)}
            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-[15px] font-bold text-black transition hover:bg-white/90 active:scale-[0.99] light:bg-slate-900 light:text-white light:hover:bg-slate-800"
          >
            <Lock className="h-4 w-4" aria-hidden /> Sign in with Okta{" "}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          <p className="mt-2.5 text-center font-mono text-[11px] break-all text-white/45 light:text-slate-500">
            Redirect: GET /oauth2/start → Okta → /oauth2/callback
          </p>

          <div className="my-6 flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-white/15 light:bg-slate-200" />
            <span className="text-[11px] font-bold tracking-wide text-white/45 uppercase light:text-slate-500">
              Demo personas
            </span>
            <span className="h-px flex-1 bg-white/15 light:bg-slate-200" />
          </div>
          <p className="mb-3 text-[13px] leading-relaxed text-white/60 light:text-slate-600">
            No backend is reachable in this preview, so pick a persona to see the Hub as that role.
            In production this list doesn't exist — your Okta groups decide.
          </p>

          <div className="space-y-2" role="radiogroup" aria-label="Choose demo persona">
            {personas.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={selectedId === p.id}
                onClick={() => setSelectedId(p.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition",
                  selectedId === p.id
                    ? "border-red-500 bg-white/[0.04] ring-2 ring-red-500/20 light:border-red-600 light:bg-red-50/60"
                    : "border-white/10 hover:border-white/15 hover:bg-white/[0.04] light:border-slate-200 light:hover:border-slate-300 light:hover:bg-slate-50"
                )}
              >
                <Avatar name={p.name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-white light:text-slate-900">{p.name}</span>
                  <span className="block truncate text-xs text-white/45 light:text-slate-500">
                    {p.email} · {p.groups.join(", ")}
                  </span>
                </span>
                <RoleBadge role={p.role} />
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-white/[0.04] p-4 text-[13px] leading-relaxed text-white/60 light:bg-slate-50 light:text-slate-600">
            <p className="flex items-center gap-1.5 font-semibold text-white/80 light:text-slate-800">
              <KeyRound className="h-4 w-4 text-red-400 light:text-red-600" aria-hidden /> What can each role do?
            </p>
            <p className="mt-1.5">
              <strong className="text-white/80 light:text-slate-900">Viewer</strong> — browse the directory &amp; metrics.{" "}
              <strong className="text-white/80 light:text-slate-900">Editor</strong> — also add/edit apps.{" "}
              <strong className="text-white/80 light:text-slate-900">Admin</strong> — also delete apps and manage roles.
            </p>
          </div>

          <button
            onClick={() => navigate("directory")}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-300 hover:underline light:text-red-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to directory (read-only preview)
          </button>
        </div>
      </div>
    </div>
  );
}
