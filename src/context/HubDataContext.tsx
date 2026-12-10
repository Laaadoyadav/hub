import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  ActivityItem,
  ApiMode,
  AppEntry,
  CreateAppInput,
  DashboardMetrics,
  MetricRange,
  OrgUser,
  Role,
  RoleChange,
  UpdateAppInput,
} from "@/types";
import { api, getApiMode } from "@/services";
import { ROLE_LABEL } from "@/config/permissions";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { useToast } from "./ToastContext";
import { useAuth } from "./AuthContext";
import { useNavigation } from "./NavigationContext";

interface HubDataContextValue {
  apiMode: ApiMode;
  apps: AppEntry[];
  appsLoading: boolean;
  appsError: string | null;
  reloadApps: () => Promise<void>;
  createApp: (input: CreateAppInput) => Promise<boolean>;
  updateApp: (id: string, input: UpdateAppInput) => Promise<boolean>;
  deleteApp: (app: AppEntry) => Promise<boolean>;
  launchApp: (app: AppEntry) => void;

  users: OrgUser[];
  usersLoading: boolean;
  roleHistory: RoleChange[];
  changeRole: (userId: string, role: Role, reason: string) => Promise<boolean>;

  metrics: DashboardMetrics | null;
  metricsLoading: boolean;
  metricsError: string | null;
  range: MetricRange;
  setRange: (range: MetricRange) => void;
  reloadMetrics: () => Promise<void>;

  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  extraActivity: ActivityItem[];
}

const HubDataContext = createContext<HubDataContextValue | null>(null);

export function HubDataProvider({ children }: { children: ReactNode }) {
  const { pushToast } = useToast();
  const { user: currentUser, syncUser } = useAuth();
  const { view } = useNavigation();

  const [apiMode, setApiMode] = useState<ApiMode>("demo-fallback");

  const [apps, setApps] = useState<AppEntry[]>([]);
  const [appsLoading, setAppsLoading] = useState(true);
  const [appsError, setAppsError] = useState<string | null>(null);

  const [users, setUsers] = useState<OrgUser[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [roleHistory, setRoleHistory] = useState<RoleChange[]>([]);

  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [metricsError, setMetricsError] = useState<string | null>(null);
  const [range, setRange] = useState<MetricRange>("7d");

  const [favorites, setFavorites] = useState<Set<string>>(
    () => new Set(readStorage<string[]>(STORAGE_KEYS.favorites, []))
  );
  const [extraActivity, setExtraActivity] = useState<ActivityItem[]>([]);

  const logActivity = useCallback(
    (action: string, target: string, kind: ActivityItem["kind"]) => {
      setExtraActivity((prev) =>
        [
          {
            id: `a-${Date.now()}`,
            actor: currentUser?.name ?? "You",
            action,
            target,
            at: "Just now",
            kind,
          },
          ...prev,
        ].slice(0, 8)
      );
    },
    [currentUser]
  );

  const reloadApps = useCallback(async () => {
    setAppsLoading(true);
    setAppsError(null);
    try {
      const data = await api.listApps();
      setApps(data);
      setApiMode(getApiMode());
    } catch (err) {
      setAppsError(
        "The directory service didn't respond. Check that Express is running behind Nginx, or that VITE_API_BASE_URL points at it — then retry."
      );
      console.error(err);
    } finally {
      setAppsLoading(false);
    }
  }, []);

  const loadUsers = useCallback(async () => {
    setUsersLoading(true);
    try {
      const [userList, history] = await Promise.all([api.listUsers(), api.listRoleChanges()]);
      setUsers(userList);
      setRoleHistory(history);
      setApiMode(getApiMode());
    } catch (err) {
      console.error(err);
    } finally {
      setUsersLoading(false);
    }
  }, []);

  const fetchMetrics = useCallback(async (targetRange: MetricRange) => {
    setMetricsLoading(true);
    setMetricsError(null);
    try {
      const data = await api.getMetrics(targetRange);
      setMetrics(data);
      setApiMode(getApiMode());
    } catch {
      setMetricsError(
        "Langfuse didn't return metrics via the LiteLLM proxy. The rest of the Hub is unaffected — check the MCP bridge and API key, then retry."
      );
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadApps();
    loadUsers();
    fetchMetrics("7d");
  }, [reloadApps, loadUsers, fetchMetrics]);

  useEffect(() => {
    if (view === "metrics" && range !== "7d") {
      fetchMetrics(range);
    }
  }, [view, range, fetchMetrics]);

  const reloadMetrics = useCallback(() => fetchMetrics(range), [fetchMetrics, range]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeStorage(STORAGE_KEYS.favorites, [...next]);
      return next;
    });
  }, []);

  const createApp = useCallback(
    async (input: CreateAppInput) => {
      try {
        const entry = await api.createApp(input);
        setApps((prev) => [entry, ...prev]);
        logActivity("added", entry.name, "app");
        pushToast("success", "Application added", `“${entry.name}” is now live in the directory.`);
        setApiMode(getApiMode());
        return true;
      } catch {
        pushToast(
          "error",
          "Couldn't add the application",
          "POST /api/apps failed. Check the backend logs and try again."
        );
        return false;
      }
    },
    [logActivity, pushToast]
  );

  const updateApp = useCallback(
    async (id: string, input: UpdateAppInput) => {
      try {
        const updated = await api.updateApp(id, input);
        setApps((prev) => prev.map((a) => (a.id === id ? updated : a)));
        logActivity("updated", updated.name, "app");
        pushToast("success", "Changes saved", `“${updated.name}” was updated via PUT /api/apps/${id}.`);
        return true;
      } catch {
        pushToast(
          "error",
          "Couldn't save changes",
          "PUT /api/apps failed — your edits weren't lost, please retry."
        );
        return false;
      }
    },
    [logActivity, pushToast]
  );

  const deleteApp = useCallback(
    async (app: AppEntry) => {
      try {
        await api.deleteApp(app.id);
        setApps((prev) => prev.filter((a) => a.id !== app.id));
        logActivity("deleted", app.name, "app");
        pushToast("success", "Entry deleted", `“${app.name}” was removed from the directory.`);
        return true;
      } catch {
        pushToast(
          "error",
          "Couldn't delete the entry",
          "DELETE /api/apps requires Admin and a valid session. Nothing was removed."
        );
        return false;
      }
    },
    [logActivity, pushToast]
  );

  const launchApp = useCallback(
    (app: AppEntry) => {
      logActivity("launched", app.name, "launch");
      pushToast(
        "info",
        `Opening ${app.name}…`,
        "In production this hands off to the app behind the same oauth2-proxy session — no second login."
      );
    },
    [logActivity, pushToast]
  );

  const changeRole = useCallback(
    async (userId: string, role: Role, reason: string) => {
      try {
        const { user, change } = await api.changeRole(
          userId,
          role,
          reason,
          currentUser?.name ?? "Maya Chen"
        );
        setUsers((prev) => prev.map((u) => (u.id === userId ? user : u)));
        setRoleHistory((prev) => [change, ...prev]);
        syncUser(user);
        logActivity("changed role of", `${user.name} → ${ROLE_LABEL[role]}`, "role");
        pushToast(
          "success",
          `${user.name} is now ${ROLE_LABEL[role]}`,
          "Recorded in the role-change history with your reason."
        );
        return true;
      } catch {
        pushToast(
          "error",
          "Role change failed",
          "PATCH /api/users/:id/role didn't complete — the previous role is unchanged."
        );
        return false;
      }
    },
    [currentUser, logActivity, pushToast, syncUser]
  );

  return (
    <HubDataContext.Provider
      value={{
        apiMode,
        apps,
        appsLoading,
        appsError,
        reloadApps,
        createApp,
        updateApp,
        deleteApp,
        launchApp,
        users,
        usersLoading,
        roleHistory,
        changeRole,
        metrics,
        metricsLoading,
        metricsError,
        range,
        setRange,
        reloadMetrics,
        favorites,
        toggleFavorite,
        extraActivity,
      }}
    >
      {children}
    </HubDataContext.Provider>
  );
}

export function useHubData(): HubDataContextValue {
  const ctx = useContext(HubDataContext);
  if (!ctx) throw new Error("useHubData must be used within HubDataProvider");
  return ctx;
}
