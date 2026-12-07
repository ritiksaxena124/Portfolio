import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function SkillIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  const props: IconProps = {
    className: "h-4 w-4 shrink-0",
    "aria-hidden": true,
  };

  if (key === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (key === "next.js") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="10" fill="currentColor" />
        <path
          d="M8.5 16V8L16.5 18.2"
          stroke="var(--background)"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 8V13"
          stroke="var(--background)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "typescript") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
        <path
          d="M7 11.2H12M9.5 11.2V17.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M17.2 12.1C16.7 11.4 15.8 11.1 14.9 11.2C13.9 11.3 13.3 11.9 13.3 12.7C13.3 14.2 17.4 13.8 17.4 15.9C17.4 17 16.5 17.6 15.2 17.6C14.1 17.6 13.3 17.1 12.9 16.4"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "ui architecture" || key === "component architecture") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#8B5CF6" />
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#EC4899" />
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#06B6D4" />
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#F59E0B" />
      </svg>
    );
  }

  if (key === "design systems") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="9" cy="9" r="5" fill="#6366F1" fillOpacity="0.85" />
        <circle cx="15" cy="9" r="5" fill="#EC4899" fillOpacity="0.8" />
        <circle cx="12" cy="14.5" r="5" fill="#14B8A6" fillOpacity="0.85" />
      </svg>
    );
  }

  if (key === "node.js") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
          fill="#539E43"
        />
        <path
          d="M12 7.5L16 9.8V14.2L12 16.5L8 14.2V9.8L12 7.5Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
      </svg>
    );
  }

  if (key === "nestjs") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 3C7.5 3 4 6.4 4 11C4 15.8 7.8 20.5 12 21C16.2 20.5 20 15.8 20 11C20 6.4 16.5 3 12 3Z"
          fill="#E0234E"
        />
        <path
          d="M8.5 15.5V8.5L15.5 15.5V8.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === "express") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#374151" />
        <path
          d="M6.5 14.5L10.5 9.5M6.5 9.5L10.5 14.5M13.5 14.5L17.5 9.5M13.5 9.5L17.5 14.5"
          stroke="#F9FAFB"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "fastapi") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="10" fill="#009688" />
        <path
          d="M13 6L8 13H12L11 18L16 11H12L13 6Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "rest apis") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="3" y="5" width="7" height="5" rx="1.5" fill="#0EA5E9" />
        <rect x="14" y="14" width="7" height="5" rx="1.5" fill="#10B981" />
        <path
          d="M10 7.5H15C16.4 7.5 17.5 8.6 17.5 10V14M14 16.5H9C7.6 16.5 6.5 15.4 6.5 14V10"
          stroke="#64748B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "microservices") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="5.5" r="2.8" fill="#F97316" />
        <circle cx="6" cy="16.5" r="2.8" fill="#3B82F6" />
        <circle cx="18" cy="16.5" r="2.8" fill="#10B981" />
        <path
          d="M10.5 7.8L7.4 14M13.5 7.8L16.6 14M8.8 16.5H15.2"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (key === "postgresql") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#336791" />
        <path
          d="M4.5 6.5V17.5C4.5 19.3 7.9 20.7 12 20.7C16.1 20.7 19.5 19.3 19.5 17.5V6.5"
          fill="#336791"
          fillOpacity="0.85"
        />
        <path
          d="M4.5 12C4.5 13.8 7.9 15.2 12 15.2C16.1 15.2 19.5 13.8 19.5 12"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeOpacity="0.8"
        />
      </svg>
    );
  }

  if (key === "mongodb") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 2.5C15.8 6.8 17 10.6 17 13.6C17 17.1 14.8 19.7 12 21.5C9.2 19.7 7 17.1 7 13.6C7 10.6 8.2 6.8 12 2.5Z"
          fill="#47A248"
        />
        <path
          d="M12 6.5V19.5"
          stroke="#E8F5E9"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "redis") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M12 4L20.5 8L12 12L3.5 8L12 4Z" fill="#DC382D" />
        <path
          d="M3.5 12L12 16L20.5 12"
          stroke="#DC382D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 16L12 20L20.5 16"
          stroke="#A41E11"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === "docker") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="6" y="7" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="10" y="7" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="10" y="3.8" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="14" y="7" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="6" y="10.2" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="10" y="10.2" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <rect x="14" y="10.2" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        <path
          d="M3 14H19.5C20.5 14 21.5 13.3 22 12.2C20.8 11.7 19.6 12 19.1 12.6C18.7 15.8 16.4 19 11.2 19C6.2 19 3.5 16.5 3 14Z"
          fill="#2496ED"
        />
      </svg>
    );
  }

  if (key === "linux") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="11.5" r="7.5" fill="#1F2937" />
        <ellipse cx="12" cy="13.5" rx="4.5" ry="5" fill="#F9FAFB" />
        <circle cx="10.2" cy="9.2" r="1.1" fill="#FFFFFF" />
        <circle cx="13.8" cy="9.2" r="1.1" fill="#FFFFFF" />
        <path d="M10.5 11.2H13.5L12 12.8L10.5 11.2Z" fill="#F59E0B" />
        <ellipse cx="8.8" cy="18.8" rx="2.4" ry="1.2" fill="#F59E0B" />
        <ellipse cx="15.2" cy="18.8" rx="2.4" ry="1.2" fill="#F59E0B" />
      </svg>
    );
  }

  if (key === "ci/cd") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="7" cy="12" r="3" fill="#22C55E" />
        <circle cx="17" cy="12" r="3" fill="#3B82F6" />
        <path
          d="M10 12H14M17 9A5 5 0 0 0 7 9"
          stroke="#10B981"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (
    key === "llm integrations" ||
    key === "langgraph" ||
    key === "tool calling" ||
    key === "mcp" ||
    key === "rag" ||
    key === "multi-agent workflows"
  ) {
    const colorMap: Record<string, string> = {
      "llm integrations": "#8B5CF6",
      langgraph: "#14B8A6",
      "tool calling": "#F59E0B",
      mcp: "#3B82F6",
      rag: "#EC4899",
      "multi-agent workflows": "#6366F1",
    };
    const fill = colorMap[key] ?? "#8B5CF6";
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 3L14.3 9.7L21 12L14.3 14.3L12 21L9.7 14.3L3 12L9.7 9.7L12 3Z"
          fill={fill}
        />
      </svg>
    );
  }

  if (key === "figma") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M8.5 3H12V9H8.5A3 3 0 0 1 8.5 3Z" fill="#F24E1E" />
        <path d="M12 3H15.5A3 3 0 0 1 15.5 9H12V3Z" fill="#FF7262" />
        <path d="M8.5 9H12V15H8.5A3 3 0 0 1 8.5 9Z" fill="#A259FF" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        <path d="M8.5 15H12V18A3 3 0 1 1 8.5 15Z" fill="#0ACF83" />
      </svg>
    );
  }

  if (key === "accessibility") {
    return (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="9.5" fill="#2563EB" />
        <circle cx="12" cy="7.5" r="1.5" fill="#FFFFFF" />
        <path
          d="M7.5 10.5H16.5M12 10.5V14.5L9.8 18M12 14.5L14.2 18"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="5" fill="#10B981" />
    </svg>
  );
}
