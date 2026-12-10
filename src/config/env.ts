export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "",
  heroFlowchartUrl: import.meta.env.VITE_HERO_FLOWCHART || "/images/hero-flowchart.png",
  heroBackdropUrl: "/images/hero-bg.jpg",
} as const;
