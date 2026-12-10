import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import type { ViewKey } from "@/types";
import { LANDING_LINKS } from "@/config/navigation";
import { ThemeToggle } from "@/components/ui";
import { cn } from "@/lib/cn";

interface FloatingNavProps {
  signedIn: boolean;
  userName?: string;
  onNavigate: (v: ViewKey) => void;
  onSignIn: () => void;
}

export function FloatingNav({ signedIn, userName, onNavigate, onSignIn }: FloatingNavProps) {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
      )}
    >
      <div className="border-b border-white/10 bg-black/80 backdrop-blur-md light:border-[#dcd3ca] light:bg-[#f4efe9]/90">
        <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[14px] font-extrabold tracking-[0.18em] text-white uppercase light:text-[#181312]"
          >
            Security Transformation <span className="text-white/55 light:text-[#7c2d2a]">Hub</span>
          </button>
          <nav aria-label="Front page" className="hidden items-center gap-7 lg:flex">
            {LANDING_LINKS.map((l) => (
              <button
                key={l.key}
                onClick={() => onNavigate(l.key)}
                className="label-xs text-white/65 transition hover:text-white light:text-[#574d49] light:hover:text-[#181312]"
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={onSignIn}
              className="inline-flex h-10 items-center gap-2 border border-white/80 px-4 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition hover:bg-white hover:text-black light:border-[#181312] light:text-[#181312] light:hover:bg-[#181312] light:hover:text-white"
            >
              {signedIn ? userName?.split(" ")[0] ?? "Account" : "Sign in"}{" "}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="rounded p-2 text-white/80 hover:bg-white/10 lg:hidden light:text-[#574d49] light:hover:bg-black/5"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="border-t border-white/10 px-4 py-3 lg:hidden light:border-[#dcd3ca]">
            {LANDING_LINKS.map((l) => (
              <button
                key={l.key}
                onClick={() => {
                  setOpen(false);
                  onNavigate(l.key);
                }}
                className="label-xs block w-full py-3 text-left text-white/75 hover:text-white light:text-[#574d49] light:hover:text-[#181312]"
              >
                {l.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
