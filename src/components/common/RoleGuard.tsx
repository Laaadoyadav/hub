import type { ReactNode } from "react";
import type { Role } from "@/types";
import { useAuth } from "@/context/AuthContext";
import AccessDeniedPage from "@/pages/AccessDeniedPage";

interface RoleGuardProps {
  requiredRole: Role;
  requiredLabel: string;
  children: ReactNode;
}

export function RoleGuard({ requiredRole, requiredLabel, children }: RoleGuardProps) {
  const { hasRole } = useAuth();

  if (!hasRole(requiredRole)) {
    return <AccessDeniedPage required={requiredLabel} />;
  }

  return <>{children}</>;
}
