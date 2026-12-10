import type { Role, ViewKey } from "@/types";

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Admin",
  editor: "Editor",
  viewer: "Viewer",
};

export const ROLE_RANK: Record<Role, number> = {
  viewer: 0,
  editor: 1,
  admin: 2,
};

/** Minimum role required to view/use a route. */
export const REQUIRED_ROLE: Partial<Record<ViewKey, Role>> = {
  "admin-apps": "editor",
};

export function hasRequiredRole(userRole: Role | undefined, required?: Role): boolean {
  if (!required) return true;
  if (!userRole) return false;
  return ROLE_RANK[userRole] >= ROLE_RANK[required];
}
