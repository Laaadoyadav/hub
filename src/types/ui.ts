export type ViewKey =
  | "home"
  | "directory"
  | "metrics"
  | "admin-apps"
  | "signin"
  | "denied";

export type ApiMode = "live" | "demo-fallback";

export interface Toast {
  id: number;
  kind: "success" | "error" | "info";
  title: string;
  message?: string;
}
