import { useTheme } from "@/context/ThemeContext";

const MONO = '"JetBrains Mono", ui-monospace, monospace';
const SANS = "Inter, ui-sans-system, sans-serif";

interface TileDef {
  n: string;
  g: string;
  c: string;
  lightC?: string;
}

const MCP_TILES: TileDef[] = [
  { n: "Splunk", g: "S", c: "#84cc16", lightC: "#65a30d" },
  { n: "ExtraHop", g: "E", c: "#60a5fa", lightC: "#2563eb" },
  { n: "CrowdStrike", g: "C", c: "#ff5a4d", lightC: "#dc2626" },
  { n: "LogicGate", g: "L", c: "#f3f4f6", lightC: "#475569" },
  { n: "Rapid7", g: "7", c: "#fb923c", lightC: "#ea580c" },
  { n: "Wiz", g: "W", c: "#38bdf8", lightC: "#0284c7" },
  { n: "Armis", g: "A", c: "#2dd4bf", lightC: "#0d9488" },
  { n: "Langfuse", g: "Lf", c: "#c084fc", lightC: "#7c3aed" },
  { n: "More MCPs", g: "+", c: "#ffffff", lightC: "#1e1b1c" },
];

const APP_TILES: TileDef[] = [
  { n: "DarkWatch", g: "D", c: "#fbbf24", lightC: "#d97706" },
  { n: "OverWatch", g: "O", c: "#34d399", lightC: "#059669" },
  { n: "CVEWatcher", g: "!", c: "#ff5a4d", lightC: "#dc2626" },
  { n: "ToolStack", g: "T", c: "#38bdf8", lightC: "#0284c7" },
  { n: "MitreApp", g: "M", c: "#fb923c", lightC: "#ea580c" },
  { n: "OSINT", g: "G", c: "#a78bfa", lightC: "#7c3aed" },
];

const AGENTS: {
  n: string;
  g: string;
  c: string;
  lightC: string;
  cx: number;
  railY: number;
  side: "L" | "R";
}[] = [
  { n: "ARGUS",  g: "A", c: "#f59e0b", lightC: "#d97706", cx: 194, railY: 626, side: "L" },
  { n: "VECTOR", g: "V", c: "#a78bfa", lightC: "#7c3aed", cx: 306, railY: 612, side: "L" },
  { n: "CUSTOS", g: "C", c: "#38bdf8", lightC: "#0284c7", cx: 418, railY: 598, side: "L" },
  { n: "ASPEN",  g: "S", c: "#34d399", lightC: "#059669", cx: 658, railY: 598, side: "R" },
  { n: "VULEX",  g: "X", c: "#818cf8", lightC: "#4f46e5", cx: 770, railY: 612, side: "R" },
  { n: "ARDWIZ", g: "Z", c: "#fb7185", lightC: "#e11d48", cx: 882, railY: 626, side: "R" },
];

function FlowLine({
  d,
  dur,
  color = "#ff5a4d",
  trackColor,
  dotFill,
}: {
  d: string;
  dur: string;
  color?: string;
  trackColor: string;
  dotFill: string;
}) {
  return (
    <g fill="none">
      <path d={d} stroke={trackColor} strokeWidth="1.35" strokeLinejoin="round" />
      <path
        d={d}
        stroke={color}
        strokeWidth="1.9"
        strokeDasharray="6 8"
        strokeLinejoin="round"
        className="flow-dash"
        style={{ animationDuration: dur }}
        opacity="0.95"
      />
      <circle r="3.4" fill={dotFill} stroke={color} strokeWidth="1.5">
        <animateMotion dur={dur} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

export function DataFlowDiagram() {
  const { isLight } = useTheme();
  const mcpCenterXs = MCP_TILES.map((_, i) => 464 + i * 66);

  // Theme-adaptive tokens
  const primaryFlow = isLight ? "#dc2626" : "#ff5a4d";
  const accentFlow = isLight ? "#7c3aed" : "#c084fc";
  const trackColor = isLight ? "rgba(30, 27, 28, 0.16)" : "rgba(255,255,255,0.2)";
  const branchStroke = isLight ? "rgba(30, 27, 28, 0.2)" : "rgba(255,255,255,0.24)";
  const dotFill = isLight ? "#fffaf7" : "#ffffff";

  const headingColor = isLight ? "#1e1b1c" : "#ffffff";
  const labelColor = isLight ? "#1e1b1c" : "#ffffff";
  const labelMuted = isLight ? "rgba(30, 27, 28, 0.88)" : "rgba(255,255,255,0.92)";
  const footerCaption = isLight ? "rgba(30, 27, 28, 0.65)" : "rgba(255,255,255,0.72)";

  const panelBg = isLight ? "rgba(255, 252, 249, 0.88)" : "rgba(12,8,9,0.84)";
  const panelBgStrong = isLight ? "rgba(255, 253, 251, 0.94)" : "rgba(14,10,11,0.92)";
  const panelStroke = isLight ? "rgba(153, 27, 27, 0.16)" : "rgba(255,255,255,0.22)";
  const pillBg = isLight ? "rgba(255, 252, 249, 0.95)" : "rgba(14,10,11,0.94)";
  const pillStroke = isLight ? "rgba(30, 27, 28, 0.2)" : "rgba(255,255,255,0.28)";
  const tileBg = isLight ? "#ffffff" : "#181416";
  const tileStroke = isLight ? "rgba(30, 27, 28, 0.14)" : "rgba(255,255,255,0.22)";
  const rackLine = isLight ? "rgba(30, 27, 28, 0.25)" : "rgba(255,255,255,0.3)";
  const cloudFill = isLight ? "#dc2626" : "#ffffff";
  const cloudBubbleBg = isLight ? "rgba(220, 38, 38, 0.08)" : "rgba(255,255,255,0.08)";
  const cloudBubbleStroke = isLight ? "rgba(220, 38, 38, 0.28)" : "rgba(255,255,255,0.34)";

  const liteLlmStroke = isLight ? "rgba(220, 38, 38, 0.55)" : "rgba(255,90,77,0.75)";
  const liteLlmCircleBg = isLight ? "rgba(220, 38, 38, 0.12)" : "rgba(255,90,77,0.16)";
  const langfuseStroke = isLight ? "rgba(124, 58, 237, 0.52)" : "rgba(192,132,252,0.68)";
  const langfuseCircleBg = isLight ? "rgba(124, 58, 237, 0.12)" : "rgba(192,132,252,0.16)";
  const langfuseBars = isLight ? "#7c3aed" : "#d8b4fe";

  const MAIN_FLOWS: { d: string; dur: string; color?: string }[] = [
    { d: "M136 172 V214 H160 V248", dur: "3.0s" },
    { d: "M200 172 V214 H182 V248", dur: "3.4s" },
    { d: "M860 152 V194 H216 V248", dur: "4.6s" },
    { d: "M926 152 V194 H916 V248", dur: "2.8s", color: accentFlow },
    { d: "M992 152 V194 H916 V248", dur: "3.2s", color: accentFlow },
    { d: "M252 286 H340", dur: "2.2s" },
    { d: "M340 318 H252", dur: "2.6s" },
    { d: "M736 286 H844", dur: "2.4s", color: accentFlow },
    { d: "M736 318 H844", dur: "2.9s", color: accentFlow },
    { d: "M180 390 V428 H310 V462", dur: "3.2s" },
    { d: "M538 392 V462", dur: "2.1s" },
    { d: "M916 390 V428 H766 V462", dur: "3.4s", color: accentFlow },
  ];

  return (
    <svg
      viewBox="0 0 1060 740"
      preserveAspectRatio="xMinYMid meet"
      role="img"
      aria-label="Security Transformation Hub AI architecture data flow diagram"
      className="pointer-events-none h-full w-full"
    >
      {/* ============ LAYER 1: CONNECTOR LINES ============ */}
      <g>
        {mcpCenterXs.slice(0, 7).map((cx, i) => (
          <g key={i}>
            <line x1={cx} y1={152} x2={cx} y2={194} stroke={branchStroke} strokeWidth="1.3" />
            <circle cx={cx} cy={194} r="2.6" fill={primaryFlow} />
          </g>
        ))}
        <line x1={180} y1={344} x2={180} y2={358} stroke={liteLlmStroke} strokeWidth="1.6" />
        <line x1={916} y1={344} x2={916} y2={358} stroke={langfuseStroke} strokeWidth="1.6" />
        {MAIN_FLOWS.map((f) => (
          <FlowLine
            key={f.d}
            d={f.d}
            dur={f.dur}
            color={f.color ?? primaryFlow}
            trackColor={trackColor}
            dotFill={dotFill}
          />
        ))}
      </g>

      {/* ============ LAYER 2: TOP TIER — INFRASTRUCTURE & MCP SERVERS ============ */}
      <text x="195" y="25" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" letterSpacing="2.2" fill={headingColor}>
        PRIVATE MODEL INFRASTRUCTURE
      </text>
      <rect x="48" y="38" width="116" height="27" rx="13.5" fill={pillBg} stroke={pillStroke} strokeWidth="1.1" />
      <circle cx="65" cy="51.5" r="3.5" fill="#ea580c" />
      <text x="112" y="55.5" textAnchor="middle" fontFamily={SANS} fontSize="11.5" fontWeight="600" fill={labelColor}>AWS Cloud</text>

      <rect x="176" y="38" width="170" height="27" rx="13.5" fill={pillBg} stroke={pillStroke} strokeWidth="1.1" />
      <circle cx="193" cy="51.5" r="3.5" fill={isLight ? "#2563eb" : "#60a5fa"} />
      <text x="267" y="55.5" textAnchor="middle" fontFamily={SANS} fontSize="11.5" fontWeight="600" fill={labelColor}>Hosted Local Model</text>

      <rect x="20" y="76" width="350" height="96" rx="20" fill={panelBg} stroke={panelStroke} strokeWidth="1.2" />
      {[64, 120, 176].map((x, i) => (
        <g key={i}>
          <rect x={x} y="92" width="44" height="64" rx="7" fill={tileBg} stroke={tileStroke} strokeWidth="1.1" />
          {[0, 1, 2].map((j) => (
            <line key={j} x1={x + 8} y1={108 + j * 15} x2={x + 36} y2={108 + j * 15} stroke={rackLine} strokeWidth="2.2" strokeLinecap="round" />
          ))}
          <circle cx={x + 36} cy="99" r="2.8" fill={primaryFlow} />
        </g>
      ))}
      <circle cx="294" cy="124" r="24" fill={cloudBubbleBg} stroke={cloudBubbleStroke} strokeWidth="1.2" />
      <path d="M284 132 a7.5 7.5 0 0 1 1.5-14 a9 9 0 0 1 16.5-2.5 a6.5 6.5 0 0 1 1.5 16.5 z" fill={cloudFill} opacity="0.92" />

      <text x="728" y="25" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" letterSpacing="2.2" fill={headingColor}>
        MCP SERVERS
      </text>
      <rect x="420" y="42" width="616" height="110" rx="20" fill={panelBg} stroke={panelStroke} strokeWidth="1.2" />
      {MCP_TILES.map((t, i) => {
        const cx = mcpCenterXs[i];
        const color = isLight && t.lightC ? t.lightC : t.c;
        return (
          <g key={t.n}>
            <rect x={cx - 26} y="56" width="52" height="48" rx="11" fill={tileBg} stroke={tileStroke} strokeWidth="1.1" />
            <text x={cx} y="86" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize={t.g.length > 1 ? 13 : 16} fill={color}>{t.g}</text>
            <text x={cx} y="125" textAnchor="middle" fontFamily={SANS} fontWeight="600" fontSize="9.5" fill={labelMuted}>{t.n}</text>
          </g>
        );
      })}

      {/* ============ LAYER 3: MIDDLE TIER — LITELLM, APPLICATIONS STACK, LANGFUSE ============ */}
      <rect x="108" y="248" width="144" height="96" rx="22" fill={panelBgStrong} stroke={liteLlmStroke} strokeWidth="1.6" />
      <circle cx="180" cy="282" r="20" fill={liteLlmCircleBg} stroke={liteLlmStroke} strokeWidth="1.2" />
      <path d="M183 270 l-10 15 h7.5 l-4 12 12.5 -17 h-7.5 z" fill={primaryFlow} />
      <text x="180" y="328" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="14.5" fill={labelColor}>LiteLLM</text>

      <rect x="84" y="358" width="192" height="32" rx="16" fill={pillBg} stroke={pillStroke} strokeWidth="1.1" />
      <text x="180" y="378" textAnchor="middle" fontFamily={SANS} fontWeight="600" fontSize="12" fill={labelColor}>Model &amp; MCP Gateway</text>

      <text x="538" y="232" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" letterSpacing="2.2" fill={headingColor}>
        APPLICATIONS STACK
      </text>
      <rect x="340" y="244" width="396" height="148" rx="20" fill={panelBg} stroke={panelStroke} strokeWidth="1.2" />
      {APP_TILES.map((t, i) => {
        const x = 355 + (i % 3) * 126;
        const y = 258 + Math.floor(i / 3) * 66;
        const color = isLight && t.lightC ? t.lightC : t.c;
        return (
          <g key={t.n}>
            <rect x={x} y={y} width="114" height="54" rx="12" fill={tileBg} stroke={tileStroke} strokeWidth="1.1" />
            <circle cx={x + 57} cy={y + 19} r="10.5" fill={color + "22"} stroke={color} strokeWidth="1.3" />
            <text x={x + 57} y={y + 23} textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="10.5" fill={color}>{t.g}</text>
            <text x={x + 57} y={y + 45} textAnchor="middle" fontFamily={SANS} fontWeight="600" fontSize="11" fill={labelColor}>{t.n}</text>
          </g>
        );
      })}

      <rect x="844" y="248" width="144" height="96" rx="22" fill={panelBgStrong} stroke={langfuseStroke} strokeWidth="1.6" />
      <circle cx="916" cy="282" r="20" fill={langfuseCircleBg} stroke={langfuseStroke} strokeWidth="1.2" />
      <g stroke={langfuseBars} strokeWidth="2.6" strokeLinecap="round">
        <line x1="907" y1="291" x2="907" y2="280" />
        <line x1="916" y1="291" x2="916" y2="272" />
        <line x1="925" y1="291" x2="925" y2="283" />
      </g>
      <text x="916" y="328" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="14.5" fill={labelColor}>Langfuse</text>

      <rect x="816" y="358" width="200" height="32" rx="16" fill={pillBg} stroke={pillStroke} strokeWidth="1.1" />
      <text x="916" y="378" textAnchor="middle" fontFamily={SANS} fontWeight="600" fontSize="12" fill={labelColor}>Observability &amp; Tracing</text>

      {/* ============ LAYER 4: BOTTOM TIER — 6 AI AGENTS & SIMBA (LIBRECHAT) ============ */}
      <rect x="118" y="462" width="840" height="218" rx="24" fill={panelBg} stroke={panelStroke} strokeWidth="1.2" />

      {AGENTS.map((a, idx) => {
        const targetX = a.side === "L" ? 502 : 574;
        const path = `M${a.cx} 552 V${a.railY} H${targetX}`;
        const color = isLight ? a.lightC : a.c;
        return (
          <FlowLine
            key={a.n}
            d={path}
            dur={`${2.4 + (idx % 3) * 0.45}s`}
            color={color}
            trackColor={trackColor}
            dotFill={dotFill}
          />
        );
      })}

      {AGENTS.map((a) => {
        const color = isLight ? a.lightC : a.c;
        return (
          <g key={a.n}>
            <text x={a.cx} y="492" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="11" letterSpacing="1.4" fill={headingColor}>
              {a.n}
            </text>
            <rect x={a.cx - 38} y="502" width="76" height="50" rx="13" fill={tileBg} stroke={color + "99"} strokeWidth="1.3" />
            <circle cx={a.cx} cy="527" r="14" fill={color + "26"} stroke={color} strokeWidth="1.5" />
            <text x={a.cx} y="532" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="13" fill={isLight ? color : "#ffffff"}>{a.g}</text>
          </g>
        );
      })}

      <circle cx="538" cy="612" r="36" fill={tileBg} stroke={liteLlmStroke} strokeWidth="1.8" />
      <path d="M521 596 l-6 -10 11 3.5 z M555 596 l6 -10 -11 3.5 z" fill={tileBg} stroke={liteLlmStroke} strokeWidth="1.4" />
      <rect x="524" y="597" width="28" height="23" rx="8" fill={isLight ? "rgba(220,38,38,0.08)" : "rgba(255,255,255,0.06)"} stroke={labelColor} strokeWidth="1.6" />
      <circle cx="532" cy="608" r="2.5" fill={primaryFlow} />
      <circle cx="544" cy="608" r="2.5" fill={primaryFlow} />
      <path d="M534 615 q4 3 8 0" fill="none" stroke={labelColor} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="538" y1="597" x2="538" y2="589" stroke={labelColor} strokeWidth="1.6" />
      <circle cx="538" cy="587" r="2.6" fill={primaryFlow} />

      <rect x="274" y="640" width="132" height="28" rx="14" fill={isLight ? "#dc2626" : "#ef4444"} />
      <text x="340" y="658" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="11.5" fill="#ffffff">✦ 6 AI Agents</text>

      <rect x="444" y="662" width="188" height="30" rx="15" fill={pillBg} stroke={pillStroke} strokeWidth="1.2" />
      <text x="538" y="681" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="12.5" fill={labelColor}>Simba (LibreChat)</text>

      <text x="538" y="724" textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1.2" fill={footerCaption}>
        A conceptual view, not a deployment map · Live data flow
      </text>
    </svg>
  );
}
