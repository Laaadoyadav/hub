import {
  LayoutGrid,
  BarChart3,
  Wrench,
  Home,
  type LucideIcon,
} from "lucide-react";
import type { ViewKey } from "@/types";

export interface NavItem {
  key: ViewKey;
  path: string;
  label: string;
  short: string;
  icon: LucideIcon;
  desc: string;
}

export const SIDEBAR_NAV: NavItem[] = [
  { key: "home", path: "/", label: "Front page", short: "Home", icon: Home, desc: "Security Transformation Hub" },
  { key: "directory", path: "/directory", label: "Application Directory", short: "Directory", icon: LayoutGrid, desc: "Browse internal apps" },
  { key: "metrics", path: "/metrics", label: "Metrics Dashboard", short: "Metrics", icon: BarChart3, desc: "Langfuse via LiteLLM" },
  { key: "admin-apps", path: "/admin", label: "App Management", short: "Manage", icon: Wrench, desc: "Admin · CRUD entries" },
];

export const LANDING_LINKS: { key: ViewKey; label: string }[] = [
  { key: "directory", label: "Directory" },
  { key: "metrics", label: "Metrics" },
  { key: "admin-apps", label: "App Management" },
];

export const ROUTE_PATHS: Record<ViewKey, string> = {
  home: "/",
  directory: "/directory",
  metrics: "/metrics",
  "admin-apps": "/admin",
  signin: "/sign-in",
  denied: "/access-denied",
};

export const PAGE_TITLES: Record<ViewKey, string> = {
  home: "Security Transformation Hub",
  directory: "Application Directory · Security Transformation Hub",
  metrics: "Metrics · Security Transformation Hub",
  "admin-apps": "App Management · Security Transformation Hub",
  signin: "Sign in · Security Transformation Hub",
  denied: "Access denied · Security Transformation Hub",
};

export function resolveViewFromPath(pathname: string): ViewKey {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/admin/apps") return "admin-apps";
  const match = (Object.entries(ROUTE_PATHS) as [ViewKey, string][]).find(
    ([, path]) => path === clean
  );
  return match ? match[0] : "home";
}
