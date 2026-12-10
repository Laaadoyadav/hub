import { AppProviders } from "@/context/AppProviders";
import { AppRouter } from "@/routes/AppRouter";
import { AccessRequestModal } from "@/components/common/AccessRequestModal";

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
      <AccessRequestModal />
    </AppProviders>
  );
}
