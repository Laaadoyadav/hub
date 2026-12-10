import type { AppEntry, CreateAppInput, UpdateAppInput } from "@/types";
import { SEED_APPS } from "@/mocks/seed";
import { normalizeSlug, uid } from "@/lib/format";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { requestWithFallback } from "./http";

export const appsService = {
  /** GET /api/apps */
  list(): Promise<AppEntry[]> {
    return requestWithFallback<AppEntry[]>("/api/apps", () =>
      readStorage(STORAGE_KEYS.apps, SEED_APPS)
    );
  },

  /** POST /api/apps (editor+) */
  create(input: CreateAppInput): Promise<AppEntry> {
    return requestWithFallback<AppEntry>(
      "/api/apps",
      () => {
        const apps = readStorage<AppEntry[]>(STORAGE_KEYS.apps, SEED_APPS);
        const entry: AppEntry = {
          ...input,
          id: uid("app"),
          slug: normalizeSlug(input.name),
          updatedAt: new Date().toISOString().slice(0, 10),
        };
        writeStorage(STORAGE_KEYS.apps, [entry, ...apps]);
        return entry;
      },
      { method: "POST", body: JSON.stringify(input) }
    );
  },

  /** PUT /api/apps/:id (editor+) */
  update(id: string, input: UpdateAppInput): Promise<AppEntry> {
    return requestWithFallback<AppEntry>(
      `/api/apps/${id}`,
      () => {
        const apps = readStorage<AppEntry[]>(STORAGE_KEYS.apps, SEED_APPS).map((a) =>
          a.id === id
            ? {
                ...a,
                ...input,
                slug: normalizeSlug(input.name),
                updatedAt: new Date().toISOString().slice(0, 10),
              }
            : a
        );
        writeStorage(STORAGE_KEYS.apps, apps);
        return apps.find((a) => a.id === id)!;
      },
      { method: "PUT", body: JSON.stringify(input) }
    );
  },

  /** DELETE /api/apps/:id (admin) */
  remove(id: string): Promise<void> {
    return requestWithFallback<void>(
      `/api/apps/${id}`,
      () => {
        const next = readStorage<AppEntry[]>(STORAGE_KEYS.apps, SEED_APPS).filter(
          (a) => a.id !== id
        );
        writeStorage(STORAGE_KEYS.apps, next);
      },
      { method: "DELETE" }
    );
  },
};
