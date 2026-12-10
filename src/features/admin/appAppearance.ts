import {
  Activity,
  AppWindow,
  Bot,
  Bug,
  Cloud,
  Cpu,
  Database,
  FileSearch,
  Gauge,
  Globe,
  KeyRound,
  Layers,
  Lightbulb,
  Lock,
  Mail,
  Network,
  Radar,
  Search,
  Share2,
  Shield,
  ShieldCheck,
  Target,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const APP_CATEGORIES = [
  { value: "Custom Applications", label: "Custom Applications", heading: "CUSTOM APPLICATIONS" },
  { value: "Agents", label: "Agents", heading: "AGENTS" },
  { value: "Platform", label: "Platform", heading: "PLATFORM" },
] as const;

export interface AppIconOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const APP_ICONS: AppIconOption[] = [
  { id: "radar", label: "Radar", icon: Radar },
  { id: "globe", label: "Globe", icon: Globe },
  { id: "layers", label: "Layers", icon: Layers },
  { id: "target", label: "Target", icon: Target },
  { id: "bug", label: "Bug", icon: Bug },
  { id: "share2", label: "Workflow", icon: Share2 },
  { id: "bot", label: "Agent Bot", icon: Bot },
  { id: "zap", label: "Zap", icon: Zap },

  { id: "activity", label: "Activity", icon: Activity },
  { id: "wrench", label: "Wrench", icon: Wrench },
  { id: "lightbulb", label: "Advisor", icon: Lightbulb },
  { id: "file-search", label: "Document Audit", icon: FileSearch },
  { id: "gauge", label: "Risk Gauge", icon: Gauge },
  { id: "search", label: "Search", icon: Search },
  { id: "shield", label: "Shield", icon: Shield },
  { id: "shield-check", label: "Verified Shield", icon: ShieldCheck },

  { id: "lock", label: "Lock", icon: Lock },
  { id: "key-round", label: "Key", icon: KeyRound },
  { id: "app-window", label: "Application", icon: AppWindow },
  { id: "cloud", label: "Cloud", icon: Cloud },
  { id: "database", label: "Database", icon: Database },
  { id: "cpu", label: "Compute", icon: Cpu },
  { id: "network", label: "Network", icon: Network },
  { id: "mail", label: "Mail", icon: Mail },
];

export const APP_COLORS: string[] = [
  "#b91c1c",
  "#2563eb",
  "#3b38d4",
  "#ea580c",
  "#ef4444",
  "#7c3aed",
  "#22c55e",
  "#38bdf8",
  "#d97706",
  "#16a34a",
  "#14b8a6",
  "#9333ea",
  "#5b21b6",
  "#3b82f6",
  "#64748b",
  "#db2777",
  "#84cc16",
];

export const DEFAULT_ICON = APP_ICONS[0].id;
export const DEFAULT_COLOR = APP_COLORS[0];

export const PRESET_PLATFORMS = [
  "N8N",
  "LibreChat / SIMBA",
  "LiteLLM",
  "Langfuse",
  "MCP Gateway",
];

export function getAppIconComponent(iconId?: string): LucideIcon | null {
  if (!iconId) return null;
  return APP_ICONS.find((item) => item.id === iconId)?.icon ?? null;
}

/** Converts a #rrggbb hex string to an approximate 0-360 HSL hue. */
export function hexToHue(hex?: string): number {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return 0;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const d = max - min;
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return Math.round(h * 60);
}

