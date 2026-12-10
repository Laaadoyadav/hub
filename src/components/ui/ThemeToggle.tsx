import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { useTheme } from "@/context/ThemeContext";

interface ThemeToggleProps {
  variant?: "pill" | "hero";
  className?: string;
}

export function ThemeToggle({ variant = "pill", className }: ThemeToggleProps) {
  const { isLight, toggleTheme } = useTheme();
  const label = isLight ? "Switch to dark mode" : "Switch to light mode";

  if (variant === "hero") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        title={label}
        className={cn(
          "inline-flex items-center justify-center gap-2 border border-white/85 bg-black/45 px-3.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:bg-white hover:text-black light:border-[#181312]/30 light:bg-white/85 light:text-[#181312] light:hover:border-[#181312] light:hover:bg-[#181312] light:hover:text-white",
          className
        )}
      >
        {isLight ? (
          <>
            <Moon className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Dark</span>
          </>
        ) : (
          <>
            <Sun className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Light</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white light:border-[#d8cec4] light:bg-[#fffcf9] light:text-[#3b3330] light:shadow-xs light:hover:border-[#b8aba0] light:hover:bg-[#f7f2ec] light:hover:text-[#181312]",
        className
      )}
    >
      {isLight ? (
        <>
          <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </button>
  );
}

