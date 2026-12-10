import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Check,
  Database,
  Server,
  KeyRound,
} from "lucide-react";
import { SIDEBAR_NAV } from "@/config/navigation";
import { ROLE_LABEL } from "@/config/permissions";
import { cn } from "@/lib/cn";
import { Avatar, RoleBadge, ThemeToggle } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@/context/NavigationContext";
import { useHubData } from "@/context/HubDataContext";

function SidebarContent({ closeMobile }: { closeMobile?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { view, navigate } = useNavigation();
  const { user, signedIn, personas, signOut, switchPersona } = useAuth();
  const { apiMode } = useHubData();

  return (
    <div className="flex h-full flex-col bg-black light:bg-[#ebe4dc]">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 text-black light:bg-red-600 light:text-white light:shadow-sm light:shadow-red-600/25">
          <ShieldCheck className="h-[22px] w-[22px]" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] leading-tight font-bold tracking-[0.14em] text-white uppercase light:text-[#181312]">
            Security Transformation
          </p>
          <p className="text-xs font-medium text-white/45 light:text-[#6e6460]">Hub · Internal directory</p>
        </div>
        {closeMobile && (
          <button
            onClick={closeMobile}
            aria-label="Close menu"
            className="ml-auto rounded-lg p-2 text-white/45 hover:bg-white/[0.08] lg:hidden light:text-[#6e6460] light:hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav aria-label="Primary" className="scroll-thin flex-1 space-y-1 overflow-y-auto px-3">
        <p className="label-xs px-2 pt-1 pb-2 text-white/35 light:text-[#8a7f7a]">Workspace</p>
        {SIDEBAR_NAV.map((item) => {
          const active = view === item.key;
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => {
                navigate(item.key);
                closeMobile?.();
              }}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                active
                  ? "bg-white/[0.07] text-white light:bg-[#fffcf9] light:text-[#181312] light:shadow-xs"
                  : "text-white/70 hover:bg-white/[0.05] hover:text-white light:text-[#574d49] light:hover:bg-black/[0.04] light:hover:text-[#181312]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute left-0 h-5 w-[3px] rounded-full bg-red-500 light:bg-red-600"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  active
                    ? "text-red-400 light:text-red-600"
                    : "text-white/40 group-hover:text-white/70 light:text-[#8a7f7a] light:group-hover:text-[#181312]"
                )}
                aria-hidden
              />
              <span className="min-w-0">
                <span className={cn("block truncate text-sm", active ? "font-bold" : "font-semibold")}>
                  {item.label}
                </span>
                <span className="block truncate text-[11px] text-white/40 light:text-[#786e69]">{item.desc}</span>
              </span>
            </button>
          );
        })}

        {/* Connection card */}
        <div className="mx-1 mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 light:border-[#dcd3ca] light:bg-[#f7f2ec]">
          <p className="label-xs flex items-center gap-1.5 text-white/60 light:text-[#443b38]">
            <span
              className={cn("h-2 w-2 rounded-full", apiMode === "live" ? "bg-emerald-400" : "bg-amber-500")}
              aria-hidden
            />
            Backend connection
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-white/65 light:text-[#635955]">
            {apiMode === "live"
              ? "Live — Express API via Nginx, Okta session active."
              : "Demo fallback — no backend at VITE_API_BASE_URL. Same API contract, data in localStorage."}
          </p>
          <ul className="mt-2.5 space-y-1 text-[11px] text-white/40 light:text-[#786e69]">
            <li className="flex items-center gap-1.5">
              <Server className="h-3 w-3" aria-hidden /> Express · node:sqlite
            </li>
            <li className="flex items-center gap-1.5">
              <KeyRound className="h-3 w-3" aria-hidden /> oauth2-proxy · Okta OIDC · Redis
            </li>
            <li className="flex items-center gap-1.5">
              <Database className="h-3 w-3" aria-hidden /> Langfuse MCP via LiteLLM
            </li>
          </ul>
        </div>
      </nav>

      {/* User / persona switcher */}
      <div className="relative border-t border-white/10 p-3 light:border-[#dcd3ca]">
        {signedIn && user ? (
          <>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-white/[0.05] light:hover:bg-black/[0.04]"
            >
              <Avatar name={user.name} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-white light:text-[#181312]">{user.name}</span>
                <span className="block truncate text-xs text-white/40 light:text-[#786e69]">{user.email}</span>
              </span>
              <RoleBadge role={user.role} />
              <ChevronDown
                className={cn("h-4 w-4 text-white/40 transition light:text-[#786e69]", menuOpen && "rotate-180")}
                aria-hidden
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-3 bottom-full left-3 z-30 mb-2 overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0d] shadow-2xl shadow-black/80 light:border-slate-200 light:bg-white light:shadow-slate-900/15"
                  role="menu"
                >
                  <p className="label-xs border-b border-white/[0.06] px-4 py-2.5 text-white/40 light:border-slate-100 light:text-slate-500">
                    Signed in via Okta OIDC
                  </p>
                  {personas.map((p) => (
                    <button
                      key={p.id}
                      role="menuitem"
                      onClick={() => {
                        switchPersona(p);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm hover:bg-white/[0.05] light:hover:bg-slate-50"
                    >
                      <Avatar name={p.name} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-white light:text-slate-900">{p.name}</span>
                        <span className="block text-xs text-white/40 light:text-slate-500">
                          {ROLE_LABEL[p.role]} · demo persona switch
                        </span>
                      </span>
                      {p.id === user.id && <Check className="h-4 w-4 text-red-400 light:text-red-600" aria-hidden />}
                    </button>
                  ))}
                  <button
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      signOut();
                    }}
                    className="flex w-full items-center gap-2.5 border-t border-white/[0.06] px-4 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10 light:border-slate-100 light:text-rose-600 light:hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden /> Sign out (end session)
                  </button>
                  <p className="border-t border-white/[0.06] bg-white/[0.03] px-4 py-2 text-[11px] leading-snug text-white/40 light:border-slate-100 light:bg-slate-50 light:text-slate-500">
                    In production the persona comes from oauth2-proxy headers — groups map to roles
                    server-side. The switcher only exists to demo permissions here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <button
            onClick={() => navigate("signin")}
            className="label-xs flex w-full items-center justify-center gap-2 bg-white px-4 py-3.5 text-black transition hover:bg-white/90 light:rounded-xl light:bg-slate-900 light:text-white light:hover:bg-slate-800"
          >
            Sign in with Okta
          </button>
        )}
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { view, navigate } = useNavigation();
  const { user, signedIn } = useAuth();
  const current = SIDEBAR_NAV.find((n) => n.key === view);

  return (
    <div className="min-h-screen bg-black text-white transition-colors light:bg-transparent light:text-[#181312]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-white/10 lg:block light:border-[#dcd3ca]">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-black/70 lg:hidden light:bg-[#181312]/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-black shadow-2xl lg:hidden light:border-[#dcd3ca] light:bg-[#ebe4dc]"
            >
              <SidebarContent closeMobile={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main workspace column */}
      <div className="lg:pl-[272px]">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur light:border-[#dcd3ca] light:bg-[#f4efe9]/85">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-white/70 hover:bg-white/[0.08] lg:hidden light:text-[#574d49] light:hover:bg-black/5"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-black lg:hidden light:bg-red-600 light:text-white">
              <ShieldCheck className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-white light:text-[#181312]">
                {current?.label ?? (view === "signin" ? "Sign in" : "Access denied")}
              </p>
              <p className="hidden truncate text-xs text-white/40 sm:block light:text-[#786e69]">
                {current?.desc ?? "Security Transformation Hub"}
              </p>
            </nav>
            <ThemeToggle />
            {signedIn && user ? (
              <button
                onClick={() => navigate("admin-apps")}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] py-1 pr-3 pl-1 transition hover:border-white/30 light:border-[#dcd3ca] light:bg-[#fffcf9] light:hover:border-[#b8aba0]"
                aria-label={`Signed in as ${user.name}, ${ROLE_LABEL[user.role]}`}
              >
                <Avatar name={user.name} size="sm" />
                <span className="hidden text-sm font-medium text-white/80 md:block light:text-[#3b3330]">
                  {user.name.split(" ")[0]}
                </span>
                <RoleBadge role={user.role} />
              </button>
            ) : (
              <button
                onClick={() => navigate("signin")}
                className="label-xs bg-white px-4 py-2.5 text-black hover:bg-white/90 light:rounded-lg light:bg-[#181312] light:text-white light:hover:bg-[#2d2523]"
              >
                Sign in
              </button>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 sm:py-8 lg:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="mx-auto hidden max-w-6xl px-6 pb-8 lg:block">
          <p className="font-mono text-[11px] leading-relaxed tracking-[0.06em] text-white/30 light:text-slate-400">
            SECURITY TRANSFORMATION HUB · REACT 19 + TYPESCRIPT + TAILWIND CSS 4 + MOTION · BACKEND
            UNCHANGED: EXPRESS / NODE:SQLITE · OKTA OIDC VIA OAUTH2-PROXY · REDIS SESSIONS · LANGFUSE
            MCP VIA LITELLM · DOCKER COMPOSE
          </p>
        </footer>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/90 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden light:border-slate-200 light:bg-white/95"
      >
        <div className="grid grid-cols-4">
          {SIDEBAR_NAV.map((item) => {
            const Icon = item.icon;
            const active = view === item.key;
            return (
              <button
                key={item.key}
                onClick={() => navigate(item.key)}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-1 py-2.5 text-[10px] font-semibold",
                  active ? "text-red-400 light:text-red-600" : "text-white/40 light:text-slate-500"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                <span className="max-w-full truncate">{item.short}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
