import { env } from "@/config/env";

export const authService = {
  /** GET /oauth2/auth — oauth2-proxy session probe */
  async probeSession(): Promise<boolean> {
    if (!env.apiBaseUrl) return false;
    try {
      const res = await fetch(`${env.apiBaseUrl}/oauth2/auth`, { credentials: "include" });
      return res.ok;
    } catch {
      return false;
    }
  },

  getStartUrl(redirect = "/"): string {
    return `${env.apiBaseUrl}/oauth2/start?rd=${encodeURIComponent(redirect)}`;
  },

  getSignOutUrl(redirect = "/"): string {
    return `${env.apiBaseUrl}/oauth2/sign_out?rd=${encodeURIComponent(redirect)}`;
  },
};
