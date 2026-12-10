import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { OrgUser, Role } from "@/types";
import { DEMO_PERSONAS } from "@/mocks/seed";
import { REQUIRED_ROLE, ROLE_LABEL, ROLE_RANK, hasRequiredRole } from "@/config/permissions";
import { useToast } from "./ToastContext";
import { useNavigation } from "./NavigationContext";

interface AuthContextValue {
  user: OrgUser | null;
  signedIn: boolean;
  personas: OrgUser[];
  signIn: (persona: OrgUser) => void;
  signOut: () => void;
  switchPersona: (persona: OrgUser) => void;
  syncUser: (updated: OrgUser) => void;
  hasRole: (required?: Role) => boolean;
  requestModalOpen: boolean;
  openAccessRequest: () => void;
  closeAccessRequest: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<OrgUser | null>(null);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const { pushToast } = useToast();
  const { view, navigate } = useNavigation();

  const signIn = useCallback(
    (persona: OrgUser) => {
      setUser(persona);
      navigate("directory");
      pushToast(
        "success",
        `Signed in as ${persona.name}`,
        `Okta OIDC session established · ${ROLE_LABEL[persona.role]} role from groups.`
      );
    },
    [navigate, pushToast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    navigate("directory");
    pushToast(
      "info",
      "Signed out",
      "Your oauth2-proxy session would now be ended and the Redis entry cleared."
    );
  }, [navigate, pushToast]);

  const switchPersona = useCallback(
    (persona: OrgUser) => {
      setUser(persona);
      pushToast(
        "info",
        `Now viewing as ${persona.name}`,
        `${ROLE_LABEL[persona.role]} permissions apply. In production this identity comes from Okta.`
      );
      const needed = REQUIRED_ROLE[view];
      if (needed && ROLE_RANK[persona.role] < ROLE_RANK[needed]) {
        navigate("directory");
      }
    },
    [navigate, pushToast, view]
  );

  const syncUser = useCallback((updated: OrgUser) => {
    setUser((prev) => (prev && prev.id === updated.id ? updated : prev));
  }, []);

  const hasRole = useCallback(
    (required?: Role) => hasRequiredRole(user?.role, required),
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        signedIn: !!user,
        personas: DEMO_PERSONAS,
        signIn,
        signOut,
        switchPersona,
        syncUser,
        hasRole,
        requestModalOpen,
        openAccessRequest: () => setRequestModalOpen(true),
        closeAccessRequest: () => setRequestModalOpen(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
