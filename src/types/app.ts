export type AppStatus = "live" | "beta" | "maintenance" | "deprecated";
export type AccessLevel = "all-staff" | "security-team" | "admins";
export type AppCategory = "Custom Applications" | "Agents" | "Platform" | (string & {});

export interface AppEntry {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: AppCategory;
  url: string;
  status: AppStatus;
  owner: string;
  ownerTeam: string;
  sso: boolean;
  access: AccessLevel;
  tags: string[];
  lastReviewed: string;
  updatedAt: string;
  iconHue: number; // 0-360 for tile tint
  icon?: string;
  color?: string;
  platform?: string;
  comingSoon?: boolean;
}

export type CreateAppInput = Omit<AppEntry, "id" | "slug" | "updatedAt">;
export type UpdateAppInput = Omit<AppEntry, "id" | "updatedAt">;


