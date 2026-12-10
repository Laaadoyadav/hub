import { cn } from "@/lib/cn";
import { getAppIconComponent } from "@/features/admin/appAppearance";

export function AppTile({
  name,
  hue,
  icon,
  color,
  size = "md",
}: {
  name: string;
  hue: number;
  icon?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
}) {
  const IconComp = getAppIconComponent(icon);
  const initials = name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const dim =
    size === "lg"
      ? "h-14 w-14 text-lg rounded-2xl"
      : size === "sm"
      ? "h-8 w-8 text-[11px] rounded-lg"
      : "h-11 w-11 text-sm rounded-xl";
  const iconDim = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";

  if (IconComp) {
    const tint = color || `hsl(${hue} 65% 52%)`;
    return (
      <div
        aria-hidden
        className={cn("flex shrink-0 items-center justify-center border", dim)}
        style={{
          backgroundColor: `${tint}1f`,
          borderColor: `${tint}40`,
          color: tint,
        }}
      >
        <IconComp className={iconDim} />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center font-bold text-white", dim)}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 55% 42%), hsl(${(hue + 40) % 360} 60% 32%))` }}
    >
      {initials}
    </div>
  );
}

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const palettes = ["bg-red-600", "bg-indigo-600", "bg-amber-600", "bg-rose-600", "bg-sky-600", "bg-emerald-600"];
  const idx = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % palettes.length;
  const dim = size === "lg" ? "h-12 w-12 text-base" : size === "sm" ? "h-7 w-7 text-[10px]" : "h-9 w-9 text-xs";
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white", palettes[idx], dim)}
    >
      {initials}
    </span>
  );
}
