import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { ViewKey } from "@/types";
import { PAGE_TITLES, ROUTE_PATHS, resolveViewFromPath } from "@/config/navigation";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

interface NavigationContextValue {
  view: ViewKey;
  dirCategory: string;
  navigate: (next: ViewKey) => void;
  goDirectory: (category?: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

function syncBrowserUrl(view: ViewKey): void {
  try {
    if (window.location.protocol === "file:") return;
    const targetPath = ROUTE_PATHS[view];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view }, "", targetPath);
    }
  } catch {
    // Sandboxed iframes or restricted origins may disallow pushState
  }
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewKey>(() => {
    try {
      return resolveViewFromPath(window.location.pathname);
    } catch {
      return "home";
    }
  });
  const [dirCategory, setDirCategory] = useState<string>("All");

  useDocumentTitle(PAGE_TITLES[view]);

  useEffect(() => {
    const onPopState = () => {
      setView(resolveViewFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: ViewKey) => {
    setView(next);
    syncBrowserUrl(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goDirectory = useCallback(
    (category?: string) => {
      setDirCategory(category ?? "All");
      navigate("directory");
    },
    [navigate]
  );

  return (
    <NavigationContext.Provider value={{ view, dirCategory, navigate, goDirectory }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error("useNavigation must be used within NavigationProvider");
  return ctx;
}
