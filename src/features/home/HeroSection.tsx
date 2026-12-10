import { useEffect, useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { env } from "@/config/env";
import { ThemeToggle } from "@/components/ui";
import { cn } from "@/lib/cn";
import { DataFlowDiagram } from "./DataFlowDiagram";
import { TeamsPanel } from "./TeamsPanel";

function HeroArtwork() {
  const [hasCustomFlowchart, setHasCustomFlowchart] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setHasCustomFlowchart(img.naturalWidth > 0);
    img.onerror = () => setHasCustomFlowchart(false);
    img.src = env.heroFlowchartUrl;
  }, []);

  return (
    <>
      <img
        src={env.heroBackdropUrl}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 light:opacity-0"
      />
      <div className="hero-glow absolute inset-0 opacity-45 transition-opacity duration-300 light:opacity-100" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/20 light:from-white/35 light:via-rose-50/15 light:to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-black/55 to-transparent light:from-[#f9d1ca]/55"
      />

      {hasCustomFlowchart ? (
        <img
          src={env.heroFlowchartUrl}
          alt=""
          aria-hidden
          className="relative z-[2] mx-auto block h-auto w-full object-contain px-4 pt-20 pb-8 lg:absolute lg:top-[11%] lg:bottom-[10%] lg:left-[2.8%] lg:h-[79%] lg:w-[66.5%] lg:p-0"
        />
      ) : (
        <div className="relative z-[2] flex flex-col gap-5 px-4 pt-20 pb-6 sm:px-6 lg:static lg:block lg:p-0">
          <div className="w-full lg:absolute lg:top-[11.5%] lg:bottom-[10%] lg:left-[2.6%] lg:w-[65%] xl:w-[66.5%]">
            <DataFlowDiagram />
          </div>
          <TeamsPanel className="w-full lg:absolute lg:top-[54.5%] lg:right-[9.8%] lg:w-[19.5%] lg:min-w-[205px] lg:max-w-[268px] lg:-translate-y-1/2" />
        </div>
      )}
    </>
  );
}

interface HeroSectionProps {
  signedIn: boolean;
  userName?: string;
  onSignIn: () => void;
}

export function HeroSection({ signedIn, userName, onSignIn }: HeroSectionProps) {
  const scrollToContent = () =>
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative bg-black px-4 pt-5 pb-8 sm:px-6 lg:h-[100vh] lg:max-h-[1040px] lg:min-h-[660px] lg:px-0 lg:pt-0 lg:pb-0 light:bg-[#f4efe9]">
      <div className="relative mx-auto h-full w-full max-w-[1920px]">
        {/* Wordmark — top-left black margin */}
        <p className="mb-4 text-[17px] font-extrabold tracking-[0.18em] text-white uppercase sm:text-[19px] lg:absolute lg:top-[2.9%] lg:left-[2.6%] lg:mb-0 lg:text-[18px] xl:text-[21px] light:text-[#181312]">
          Security Transformation <span className="text-white/60 light:text-[#7c2d2a]">Hub</span>
        </p>

        {/* Stepped, masked hero panel */}
        <div className="hero-mask relative overflow-hidden rounded-[28px] lg:absolute lg:inset-0 lg:rounded-none">
          <HeroArtwork />

          {/* Outlined CTA + Theme toggle — top right of the raised block */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2 sm:top-5 sm:right-6 lg:top-[5.6%] lg:right-[6.4%]">
            <ThemeToggle variant="hero" className="h-11 sm:h-12 lg:h-[58px]" />
            <button
              onClick={onSignIn}
              className="inline-flex h-11 items-center justify-center gap-2.5 border border-white/85 bg-black/35 px-4 text-[12px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:bg-white hover:text-black sm:h-12 sm:px-6 lg:h-[58px] lg:min-w-[205px] light:border-[#181312]/30 light:bg-white/85 light:text-[#181312] light:hover:border-[#181312] light:hover:bg-[#181312] light:hover:text-white"
            >
              {signedIn ? `Continue as ${userName?.split(" ")[0] ?? "you"}` : "Sign in with Okta"}{" "}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </div>

        {/* Vertical scroll tab — in the right-edge notch of the mask */}
        <button
          onClick={scrollToContent}
          aria-label="Scroll to discover"
          className="group absolute top-[38.6%] right-[3.65%] hidden items-center justify-center lg:flex lg:h-[34.1%] lg:w-[5.2%] lg:flex-col"
        >
          <span
            className="label-xs flex items-center gap-3 text-white/90 transition group-hover:text-white light:text-slate-700 light:group-hover:text-slate-950"
            style={{ writingMode: "vertical-rl" }}
          >
            Scroll to discover{" "}
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-y-1" aria-hidden />
          </span>
        </button>

        {/* Bottom-left identity mark */}
        <div className="mt-5 flex items-center gap-3.5 lg:absolute lg:bottom-[2.6%] lg:left-[3.2%] lg:mt-0">
          <span aria-hidden className="grid h-7 w-7 grid-cols-3 gap-0.5 opacity-90">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "rounded-[1px]",
                  (Math.floor(i / 3) + i) % 2 === 0
                    ? "bg-white light:bg-slate-900"
                    : "bg-white/20 light:bg-slate-300"
                )}
              />
            ))}
          </span>
          <p className="font-mono text-[11px] leading-[1.35] tracking-[0.14em] text-white/75 uppercase light:text-slate-500">
            Protected by Okta
            <br />
            <strong className="font-bold text-white light:text-slate-900">Measured by Langfuse</strong>
          </p>
        </div>

        {/* Mobile scroll hint */}
        <button
          onClick={scrollToContent}
          className="label-xs mx-auto mt-6 flex items-center gap-2 text-white/65 lg:hidden light:text-slate-600"
        >
          Scroll to discover <ArrowDown className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </section>
  );
}
