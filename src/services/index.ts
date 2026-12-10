import { removeStorage, STORAGE_KEYS } from "@/lib/storage";
import { appsService } from "./apps.service";
import { usersService } from "./users.service";
import { metricsService } from "./metrics.service";
import { authService } from "./auth.service";

export { getApiMode } from "./http";
export { appsService } from "./apps.service";
export { usersService } from "./users.service";
export { metricsService } from "./metrics.service";
export { authService } from "./auth.service";

/** Unified API facade preserving the exact Express/oauth2-proxy contract. */
export const api = {
  listApps: appsService.list,
  createApp: appsService.create,
  updateApp: appsService.update,
  deleteApp: appsService.remove,
  listUsers: usersService.list,
  changeRole: usersService.changeRole,
  listRoleChanges: usersService.listRoleChanges,
  getMetrics: metricsService.getLangfuseMetrics,
  probeSession: authService.probeSession,
};

export function resetDemoData(): void {
  removeStorage(STORAGE_KEYS.apps);
  removeStorage(STORAGE_KEYS.users);
  removeStorage(STORAGE_KEYS.roleChanges);
}
