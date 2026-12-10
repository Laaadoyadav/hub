import { useAuth } from "@/context/AuthContext";
import { useNavigation } from "@/context/NavigationContext";
import { FloatingNav } from "@/features/home/FloatingNav";
import { HeroSection } from "@/features/home/HeroSection";
import { LandingFooter, StatsSection } from "@/features/home/LandingSections";
import BlankPage from "@/pages/BlankPage";

export default function HomePage() {
  const { signedIn, user } = useAuth();
  const { navigate } = useNavigation();

  const handleSignIn = () => navigate("signin");

  return (
    <div className="min-h-screen bg-black text-white transition-colors light:bg-[#f4efe9] light:text-[#181312]">
      <FloatingNav
        signedIn={signedIn}
        userName={user?.name}
        onNavigate={navigate}
        onSignIn={handleSignIn}
      />
      <HeroSection signedIn={signedIn} userName={user?.name} onSignIn={handleSignIn} />
      <StatsSection />
      <LandingFooter onNavigate={navigate} />
      <BlankPage />
    </div>
  );
}
