export type Role = "admin" | "editor" | "viewer";
export type UserStatus = "active" | "invited" | "suspended";

export interface OrgUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  groups: string[];
  status: UserStatus;
  lastActive: string;
}

export interface RoleChange {
  id: string;
  userId: string;
  userName: string;
  fromRole: Role | null;
  toRole: Role;
  changedBy: string;
  reason: string;
  at: string;
}
