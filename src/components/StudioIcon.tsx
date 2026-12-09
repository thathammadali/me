import {
  Bot,
  Box,
  Boxes,
  CloudCog,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Orbit,
  Scan,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";

type IconProps = {
  name: string;
  category?: string;
  className?: string;
};

/** Returns a tasteful brand/discipline accent hex for each Skill or Tool icon bay. */
export function getIconAccent(name: string, category?: string): string {
  const key = name.toLowerCase();
  if (key.includes("blender")) return "#E87D0D";
  if (key.includes("next")) return "#11151A";
  if (key.includes("react three") || key.includes("three")) return "#4F46E5";
  if (key === "react" || key.includes("react ")) return "#0284C7";
  if (key.includes("typescript")) return "#2563EB";
  if (key.includes("fastapi")) return "#059669";
  if (key.includes("python")) return "#2563EB";
  if (key.includes("postgres") || key.includes("sql") || key.includes("database")) return "#336791";
  if (key.includes("docker")) return "#0EA5E9";
  if (key.includes("gltf") || key.includes("glb")) return "#0D9488";
  if (key.includes("augmented") || key.includes("ar")) return "#0F766E";
  if (key.includes("visualization") || key.includes("render")) return "#EA580C";
  if (key.includes("modeling") || key.includes("animation")) return "#0891B2";
  if (key.includes("environment") || key.includes("asset")) return "#6366F1";
  if (key.includes("full-stack") || key.includes("web") || key.includes("front")) return "#2563EB";
  if (key.includes("backend") || key.includes("api")) return "#059669";
  if (key.includes("devops") || key.includes("deploy") || key.includes("infra")) return "#0284C7";
  if (key.includes("rag") || key.includes("retrieval")) return "#7C3AED";
  if (key.includes("llm") || key.includes("agent")) return "#D97706";
  if (key.includes("ai") || key.includes("ml")) return "#8B5CF6";

  switch (category) {
    case "3d":
      return "#0891B2";
    case "web":
      return "#2563EB";
    case "infra":
      return "#0284C7";
    case "ai":
      return "#7C3AED";
    default:
      return "#0F766E";
  }
}

/**
 * Colored studio icons for Skills and Tools.
 * Uses authentic brand/discipline colors and tailored geometric marks for core tools,
 * falling back cleanly by keyword/category for any entry created in /admin.
 */
export function StudioIcon({ name, category, className = "h-9 w-9" }: IconProps) {
  const key = name.toLowerCase();
  const color = getIconAccent(name, category);

  // Blender (iconic orange aperture with blue core)
  if (key.includes("blender")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M9.6 10.6 4.2 7.2M8.4 14.3 3.2 16.4M11.3 8.4 8.2 4.2" stroke="#E87D0D" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="13.8" cy="13.6" r="5.6" fill="#E87D0D" fillOpacity="0.14" stroke="#E87D0D" strokeWidth="1.8" />
        <circle cx="13.8" cy="13.6" r="2.4" fill="#265787" />
      </svg>
    );
  }

  // Next.js
  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.4" fill="#11151A" />
        <path d="M8.4 16.2V8.2L16.8 18.4" stroke="#E3E6E8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.6 8.2V13.4" stroke="#E3E6E8" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // React Three Fiber / Three.js
  if (key.includes("react three") || key.includes("three")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <polygon points="12,3 21.2,19.2 2.8,19.2" fill="#4F46E5" fillOpacity="0.14" stroke="#4F46E5" strokeWidth="1.7" strokeLinejoin="round" />
        <polygon points="12,9.2 16.8,17.4 7.2,17.4" fill="#0EA5E9" fillOpacity="0.22" stroke="#0284C7" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="14.6" r="1.4" fill="#4F46E5" />
      </svg>
    );
  }

  // React
  if (key === "react" || key.includes("react ")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#0284C7" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#0284C7" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#0EA5E9" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#0284C7" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  // TypeScript
  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="2" fill="#2563EB" />
        <path d="M6.6 11.4h4.8M9 11.4v5.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17.4 12.1c-.5-.6-1.2-.8-2.1-.8-1.2 0-1.9.5-1.9 1.4 0 .8.6 1.1 1.8 1.4 1.2.3 2.1.7 2.1 1.7 0 1-.8 1.6-2.1 1.6-1 0-1.9-.3-2.3-1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // FastAPI
  if (key.includes("fastapi")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.4" fill="#059669" />
        <path d="M13.2 6.2 8.2 13h3.6l-1 4.8L15.8 11h-3.6l1-4.8Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Python (iconic dual blue + amber gold)
  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 3.2c-3.2 0-3 1.4-3 1.4v2.2h3.1v.8H7.2S4.8 7.3 4.8 11s2.1 3.5 2.1 3.5h1.3v-1.7s-.1-2.1 2-2.1h3.5s2 0 2-1.9V5.4s.3-2.2-3.7-2.2Z" fill="#2563EB" />
        <circle cx="10.2" cy="5.5" r="0.8" fill="#FFFFFF" />
        <path d="M12 20.8c3.2 0 3-1.4 3-1.4v-2.2h-3.1v-.8h4.9s2.4.3 2.4-3.4-2.1-3.5-2.1-3.5h-1.3v1.7s.1 2.1-2 2.1h-3.5s-2 0-2 1.9v3.4s-.3 2.2 3.7 2.2Z" fill="#D97706" />
        <circle cx="13.8" cy="18.5" r="0.8" fill="#FFFFFF" />
      </svg>
    );
  }

  // Docker
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="9.8" width="3.1" height="2.7" fill="#0EA5E9" />
        <rect x="8.1" y="9.8" width="3.1" height="2.7" fill="#0284C7" />
        <rect x="12.2" y="9.8" width="3.1" height="2.7" fill="#0EA5E9" />
        <rect x="8.1" y="6.1" width="3.1" height="2.7" fill="#38BDF8" />
        <rect x="12.2" y="6.1" width="3.1" height="2.7" fill="#0284C7" />
        <path d="M2.5 13.8h16c1.5 0 2.5-.8 3-2 .8.5 1.2 1.5.5 2.8-1 2.3-3.5 3.9-7.5 3.9H7.5c-3 0-5-1.9-5-4.7Z" fill="#0284C7" fillOpacity="0.18" stroke="#0284C7" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  // PostgreSQL / Databases
  if (key.includes("postgres") || key.includes("sql") || key.includes("database")) {
    return <Database className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }

  // glTF / GLB
  if (key.includes("gltf") || key.includes("glb")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <polygon points="12,3 20,7.5 12,12 4,7.5" fill="#0D9488" fillOpacity="0.25" stroke="#0D9488" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="4,7.5 12,12 12,21 4,16.5" fill="#0D9488" fillOpacity="0.12" stroke="#0F766E" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="20,7.5 12,12 12,21 20,16.5" fill="#0F766E" fillOpacity="0.2" stroke="#0F766E" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  // Semantic keyword icons with rich studio colors
  if (key.includes("augmented") || key.includes("ar")) {
    return <Scan className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("visualization") || key.includes("render")) {
    return <Orbit className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("modeling") || key.includes("animation")) {
    return <Box className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("environment") || key.includes("asset")) {
    return <Boxes className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("full-stack") || key.includes("web") || key.includes("front")) {
    return <Globe className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("backend") || key.includes("api")) {
    return <Server className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("devops") || key.includes("deploy") || key.includes("infra")) {
    return <CloudCog className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("rag") || key.includes("retrieval")) {
    return <Workflow className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("llm") || key.includes("agent")) {
    return <Bot className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (key.includes("ai") || key.includes("ml")) {
    return <Sparkles className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }

  switch (category) {
    case "3d":
      return <Layers className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
    case "web":
      return <Code2 className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
    case "infra":
      return <Terminal className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
    case "ai":
      return <Cpu className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Wrench className={className} style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
  }
}
