export interface TechStackItem {
  readonly name: string;
  readonly version: string;
  readonly role: string;
}

export interface TechStackGroup {
  readonly layer: string;
  readonly summary: string;
  readonly items: readonly TechStackItem[];
}

export const TECH_STACK: readonly TechStackGroup[] = [
  {
    layer: "Frontend & UI",
    summary: "SPA served statically behind Nginx",
    items: [
      { name: "React", version: "19.2.6", role: "Component UI runtime (React 19)" },
      { name: "TypeScript", version: "5.9.3", role: "Strict static typing across API contracts & state" },
      { name: "Vite", version: "7.3.7", role: "Dev server & production bundler (@vitejs/plugin-react + vite-plugin-singlefile)" },
      { name: "Tailwind CSS", version: "4.1.17", role: "Utility-first styling via @tailwindcss/vite" },
      { name: "Motion", version: "15.0.2", role: "Declarative layout, spring & scroll animations (motion/react)" },
      { name: "Lucide React", version: "1.89.0", role: "Consistent SVG icon system" },
      { name: "clsx + tailwind-merge", version: "2.1.1 / 3.4.0", role: "Conditional & conflict-free class composition" },
      { name: "Google Fonts", version: "Archivo · Inter · JetBrains Mono", role: "125% extended display type, UI sans, and monospace" },
    ],
  },
  {
    layer: "Backend & Data",
    summary: "Existing API & relational store (unchanged)",
    items: [
      { name: "Node.js", version: "22+ LTS", role: "Server runtime with built-in SQLite module" },
      { name: "Express", version: "Existing", role: "REST API for /api/apps, /api/users, /api/audit, /api/metrics & RBAC enforcement" },
      { name: "SQLite (node:sqlite)", version: "Built-in", role: "Persistent storage for directory apps, users & role-change audit log" },
    ],
  },
  {
    layer: "Authentication & Sessions",
    summary: "Zero-password frontend; identity at the proxy edge",
    items: [
      { name: "Okta OIDC", version: "Enterprise IdP", role: "Primary SSO, MFA & group membership claims" },
      { name: "oauth2-proxy", version: "Existing", role: "OIDC relying party; handles /oauth2/* and injects X-Auth-Request-* headers" },
      { name: "Redis", version: "Existing", role: "Server-side session store for oauth2-proxy" },
    ],
  },
  {
    layer: "AI & Observability",
    summary: "Telemetry pipeline powering the Metrics Dashboard",
    items: [
      { name: "LiteLLM", version: "Existing", role: "Unified LLM proxy gateway routing internal AI model calls" },
      { name: "Langfuse (via MCP)", version: "Existing", role: "LLM trace, latency, token cost & model usage metrics exposed through MCP" },
    ],
  },
  {
    layer: "Edge & Deployment",
    summary: "Containerized multi-service topology",
    items: [
      { name: "Nginx", version: "Existing", role: "TLS termination, reverse proxy & auth_request subrequest gate" },
      { name: "Docker Compose", version: "Existing", role: "Local & production orchestration for Nginx, oauth2-proxy, Redis, Express & frontend" },
    ],
  },
] as const;
