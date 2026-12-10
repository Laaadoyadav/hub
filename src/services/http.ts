/**
 * Shared HTTP transport for the existing Express + node:sqlite backend behind Nginx.
 *
 * Sends session cookies with credentials: "include" (Okta OIDC via oauth2-proxy).
 * Falls back to a contract-identical localStorage adapter when VITE_API_BASE_URL
 * is unreachable so standalone previews stay interactive.
 */
import { env } from "@/config/env";
import type { ApiMode } from "@/types";

let currentMode: ApiMode = "demo-fallback";

export const getApiMode = (): ApiMode => currentMode;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function liveFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`${env.apiBaseUrl}${path}`, {
      ...init,
      credentials: "include",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    currentMode = "live";
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

export async function requestWithFallback<T>(
  path: string,
  fallback: () => Promise<T> | T,
  init?: RequestInit
): Promise<T> {
  if (env.apiBaseUrl) {
    try {
      return await liveFetch<T>(path, init);
    } catch {
      // Backend unreachable; fall through to local contract-identical adapter
    }
  }
  await delay(280);
  return fallback();
}
