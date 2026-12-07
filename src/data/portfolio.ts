export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  architecture: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface OpenSourceItem {
  organization: string;
  role: string;
  summary: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: "Meetri Infotech",
    role: "Software Engineer",
    period: "2024 – Present",
    description:
      "Building full-stack web applications, backend APIs, and reusable UI architecture for production client systems. Focused on maintainable TypeScript codebases, relational data modeling, and reliable delivery.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    organization: "Linux Foundation (LFX '23)",
    role: "Mentor & Mentee — Meshery / Layer5",
    period: "2023",
    description:
      "Selected for the LFX Mentorship program within the CNCF ecosystem, working on distributed client-side policy evaluation using WebAssembly (WASM) and Rego for Meshery, and later mentoring incoming contributors.",
    technologies: ["WebAssembly", "Rego", "Meshery", "Open Source"],
  },
  {
    organization: "Layer5",
    role: "Visual Designer",
    period: "Prior",
    description:
      "Designed user interfaces, developer documentation visuals, and reusable component patterns across Layer5's cloud-native projects and the Sistent design system before transitioning full-time into software engineering.",
    technologies: ["Design Systems", "Sistent", "Figma", "UI Architecture"],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    slug: "engineer-os",
    name: "EngineerOS",
    tagline:
      "A mastery-driven training system for engineers with prerequisite graphs, spaced recall, and timed interview rooms.",
    problem:
      "Most learning platforms treat passive video consumption as progress. EngineerOS enforces a strict rule: reading a lesson moves nothing — mastery requires scored, evidence-backed answers across conceptual, debugging, system design, and incident-response drills.",
    architecture:
      "Separates a NestJS + Prisma control plane (source of truth for the 40-phase, 303-topic prerequisite graph and 8-rung mastery engine) from a Next.js 15 client communicating through a cookie-only gateway.",
    technologies: ["Next.js", "NestJS", "Prisma", "TypeScript", "PostgreSQL"],
    githubUrl: "https://github.com/ritiksaxena124/engineer-os",
  },
  {
    slug: "hourloom",
    name: "Hourloom (LMS Platform)",
    tagline:
      "Multi-portal course, cohort, and 1:1 booking platform built for independent teachers.",
    problem:
      "Independent instructors need separate workflows for curriculum authoring, student booking, and operational oversight without duplicating business logic or drifting UI conventions.",
    architecture:
      "Three independent Next.js portals (teacher, student, ops) plus a static docs/marketing site backed by a single NestJS modular monolith REST API and PostgreSQL, sharing a unified UI and domain package.",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Docker", "TypeScript"],
    githubUrl: "https://github.com/ritiksaxena124/lms-platform",
  },
  {
    slug: "draw-app",
    name: "Draw App",
    tagline:
      "Collaborative canvas workspace structured as a shared-UI TypeScript monorepo.",
    problem:
      "Interactive drawing tools require responsive canvas state paired with clean, reusable interface primitives across web and documentation surfaces.",
    architecture:
      "Turborepo monorepo pairing Next.js applications with a shared internal `@repo/ui` component package and strict workspace TypeScript configuration.",
    technologies: ["TypeScript", "Next.js", "Turborepo", "pnpm"],
    githubUrl: "https://github.com/ritiksaxena124/draw-app",
  },
  {
    slug: "kcfin-capital",
    name: "KCFin Capital",
    tagline:
      "Production corporate web platform with structured service pages and responsive typography.",
    problem:
      "Financial advisory firms need clear information hierarchy and fast-loading pages that communicate trust without visual clutter.",
    architecture:
      "Built with Next.js App Router and TypeScript, optimized for static delivery and clean mobile-to-desktop reading ergonomics.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/ritiksaxena124/kcfin-capital-website",
    liveUrl: "https://kcfin-capital-website.vercel.app",
  },
  {
    slug: "carepulse",
    name: "CarePulse",
    tagline:
      "Patient intake and appointment scheduling interface designed for clarity under time pressure.",
    problem:
      "Clinical intake forms often overwhelm patients and staff with dense, error-prone steps.",
    architecture:
      "Next.js TypeScript application focused on structured multi-step form flows, clear validation states, and accessible controls.",
    technologies: ["Next.js", "TypeScript", "React"],
    githubUrl: "https://github.com/ritiksaxena124/carepulse",
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    organization: "Meshery & CNCF Ecosystem",
    role: "LFX '23 Mentee & Mentor",
    summary:
      "Contributed to distributed client-side policy evaluation using WebAssembly and Rego in Meshery, and mentored new contributors navigating cloud-native workflows.",
    url: "https://github.com/meshery/meshery",
  },
  {
    organization: "Layer5 & Sistent Design System",
    role: "Visual Designer & Contributor",
    summary:
      "Collaborated with maintainers on UI consistency, component specifications, and documentation across Layer5's open-source ecosystem.",
    url: "https://github.com/layer5io",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & Product Engineering",
    items: ["React", "Next.js", "TypeScript", "UI architecture", "Design systems"],
  },
  {
    category: "Backend & Systems",
    items: ["Node.js", "NestJS", "Express", "FastAPI", "REST APIs", "Microservices"],
  },
  {
    category: "Data & Infrastructure",
    items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Linux", "CI/CD"],
  },
  {
    category: "AI & Agentic Systems",
    items: ["LLM integrations", "LangGraph", "Tool calling", "MCP", "RAG", "Multi-agent workflows"],
  },
  {
    category: "Design",
    items: ["Figma", "Component architecture", "Accessibility", "Design systems"],
  },
];
