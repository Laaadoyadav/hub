import { useNavigation } from "@/context/NavigationContext";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { RoleGuard } from "@/components/common/RoleGuard";
import HomePage from "@/pages/HomePage";
import MetricsPage from "@/pages/MetricsPage";
import AdminAppsPage from "@/pages/AdminAppsPage";
import SignInPage from "@/pages/SignInPage";
import AccessDeniedPage from "@/pages/AccessDeniedPage";

export function AppRouter() {
  const { view } = useNavigation();

  if (view === "home") {
    return <HomePage />;
  }

  return (
    <DashboardLayout>
      {view === "metrics" && <MetricsPage />}
      {view === "signin" && <SignInPage />}
      {view === "denied" && <AccessDeniedPage />}
      {view === "admin-apps" && (
        <RoleGuard requiredRole="editor" requiredLabel="Editor role (security-editors group) or Admin">
          <AdminAppsPage />
        </RoleGuard>
      )}
    </DashboardLayout>
  );
}
