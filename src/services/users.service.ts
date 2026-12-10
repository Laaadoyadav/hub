import type { OrgUser, Role, RoleChange } from "@/types";
import { SEED_USERS, SEED_ROLE_CHANGES } from "@/mocks/seed";
import { uid } from "@/lib/format";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { requestWithFallback } from "./http";

export const usersService = {
  /** GET /api/users (admin) — identity claims arrive via oauth2-proxy headers */
  list(): Promise<OrgUser[]> {
    return requestWithFallback<OrgUser[]>("/api/users", () =>
      readStorage(STORAGE_KEYS.users, SEED_USERS)
    );
  },

  /** PATCH /api/users/:id/role (admin) -> appends to audit history */
  changeRole(
    userId: string,
    role: Role,
    reason: string,
    changedBy: string
  ): Promise<{ user: OrgUser; change: RoleChange }> {
    return requestWithFallback<{ user: OrgUser; change: RoleChange }>(
      `/api/users/${userId}/role`,
      () => {
        const users = readStorage<OrgUser[]>(STORAGE_KEYS.users, SEED_USERS);
        const user = users.find((u) => u.id === userId)!;
        const fromRole = user.role;
        user.role = role;
        const change: RoleChange = {
          id: uid("rc"),
          userId,
          userName: user.name,
          fromRole,
          toRole: role,
          changedBy,
          reason,
          at: "Just now",
        };
        writeStorage(STORAGE_KEYS.users, users);
        const history = readStorage<RoleChange[]>(STORAGE_KEYS.roleChanges, SEED_ROLE_CHANGES);
        writeStorage(STORAGE_KEYS.roleChanges, [change, ...history]);
        return { user, change };
      },
      { method: "PATCH", body: JSON.stringify({ role, reason }) }
    );
  },

  /** GET /api/audit/role-changes (admin) */
  listRoleChanges(): Promise<RoleChange[]> {
    return requestWithFallback<RoleChange[]>("/api/audit/role-changes", () =>
      readStorage(STORAGE_KEYS.roleChanges, SEED_ROLE_CHANGES)
    );
  },
};
