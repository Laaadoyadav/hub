import type { ReactNode } from "react";
import { ThemeProvider } from "./ThemeContext";
import { ToastProvider } from "./ToastContext";
import { NavigationProvider } from "./NavigationContext";
import { AuthProvider } from "./AuthContext";
import { HubDataProvider } from "./HubDataContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <NavigationProvider>
          <AuthProvider>
            <HubDataProvider>{children}</HubDataProvider>
          </AuthProvider>
        </NavigationProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
