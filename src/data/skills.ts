export type CapabilityDomain = "backend" | "edge" | "ai" | "infra";

export type CapabilityTier = 4 | 3 | 2 | 1;

export type CapabilityTierLabel = "PRIMARY" | "DEPLOYED" | "APPLIED" | "FAMILIAR";

export interface Capability {
  id: string;
  domain: CapabilityDomain;
  core: boolean;
  name: string;
  tier: CapabilityTier;
  tierLabel: CapabilityTierLabel;
  proofShort: string;
  evidence: string;
  /** Optional anchor target when tracing proof back to 01_ARCHIVE. */
  archiveHref?: string;
}

export interface CapabilityTab {
  id: "core" | CapabilityDomain;
  label: string;
}

export const capabilityTabs: CapabilityTab[] = [
  { id: "core", label: "CORE_STACK" },
  { id: "backend", label: "BACKEND_&_DATA" },
  { id: "edge", label: "EDGE_&_WEB" },
  { id: "ai", label: "AI_ML_&_SYSTEMS" },
  { id: "infra", label: "INFRA_&_QA" },
];

export const capabilities: Capability[] = [
  // BACKEND & DATA (8 items -> 0 trailing orphans in 2-col)
  {
    id: "php",
    domain: "backend",
    core: true,
    name: "PHP",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "04_HONORIAN_BUDDY",
    evidence:
      "Architected institutional backend services, role-based access control, and automated student COR verification in My Honorian Buddy.",
    archiveHref: "#archive",
  },
  {
    id: "laravel",
    domain: "backend",
    core: true,
    name: "Laravel",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "04_HONORIAN_BUDDY",
    evidence:
      "Built Eloquent data models, session scheduling pipelines, milestone tracking, and real-time collaboration endpoints.",
    archiveHref: "#archive",
  },
  {
    id: "nodejs",
    domain: "backend",
    core: true,
    name: "Node.js (v22)",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "02_CASHBACK_V1",
    evidence:
      "Engineered structured REST API services with Pino logging, JWT auth, CSRF protection, and Helmet security middleware.",
    archiveHref: "#archive",
  },
  {
    id: "express",
    domain: "backend",
    core: true,
    name: "Express 5",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "02_CASHBACK_V1",
    evidence:
      "Shipped Express 5 route pipelines with strict schema boundaries and Supertest endpoint suites in Cashback Detective v1.",
    archiveHref: "#archive",
  },
  {
    id: "postgres",
    domain: "backend",
    core: true,
    name: "PostgreSQL / Neon",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "02_CASHBACK · 07_CACHEDECK",
    evidence:
      "Operated serverless Neon PostgreSQL across fintech dispute workflows and CacheDeck's SM-2 study analytics, triggers, and atomic upserts.",
    archiveHref: "#archive",
  },
  {
    id: "mysql",
    domain: "backend",
    core: true,
    name: "MySQL / SQL",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "04_HONORIAN · PHILHEALTH",
    evidence:
      "Designed relational schemas, indexed queries, and inventory/records verification pipelines across academic apps and PhilHealth.",
    archiveHref: "#archive",
  },
  {
    id: "zod",
    domain: "backend",
    core: false,
    name: "REST APIs & Zod",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "02_CASHBACK · 07_CACHEDECK",
    evidence:
      "Enforced runtime Zod schema validation, per-IP rate limiting, and standardized error payloads across Express 5 and Hono API trust boundaries.",
    archiveHref: "#archive",
  },
  {
    id: "hono",
    domain: "backend",
    core: false,
    name: "Hono / Neon Auth / S3",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "07_CACHEDECK",
    evidence:
      "Built CacheDeck's unified Hono serverless API with jose JWKS JWT auth, S3-compatible Neon Object Storage, and magic-byte upload validation.",
    archiveHref: "#archive",
  },

  // EDGE & WEB (8 items -> 0 trailing orphans in 2-col)
  {
    id: "ts",
    domain: "edge",
    core: true,
    name: "TypeScript",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "01 · 02 · 07 SYSTEMS",
    evidence:
      "Built end-to-end across BrainPlay, Cashback Detective v1, and CacheDeck covering edge Workers, Hono/Express APIs, and React/Vue UIs.",
    archiveHref: "#archive",
  },
  {
    id: "workers",
    domain: "edge",
    core: true,
    name: "Cloudflare Workers",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "01_BRAINPLAY",
    evidence:
      "Zero-cost serverless edge runtime powering offline-first PWA APIs, room token validation, and multiplayer state sync.",
    archiveHref: "#archive",
  },
  {
    id: "durable",
    domain: "edge",
    core: true,
    name: "Durable Objects / D1",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01_BRAINPLAY",
    evidence:
      "Coordinated 2–50 player live WebSocket room state with edge SQLite (D1) token checks and rate limiting.",
    archiveHref: "#archive",
  },
  {
    id: "ws",
    domain: "edge",
    core: false,
    name: "WebSockets",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01_BRAINPLAY",
    evidence:
      "Bidirectional low-latency game state synchronization, timers, and live leaderboards across multiplayer rooms.",
    archiveHref: "#archive",
  },
  {
    id: "js",
    domain: "edge",
    core: false,
    name: "JavaScript (ES2024)",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "01 · 04 DEPLOYMENTS",
    evidence:
      "Service Worker offline cache pipelines, IntersectionObserver telemetry listeners, and progressive client modules.",
    archiveHref: "#archive",
  },
  {
    id: "react",
    domain: "edge",
    core: false,
    name: "React",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "07_CACHEDECK · PORTFOLIO",
    evidence:
      "Built CacheDeck's 3D flashcard & TanStack Query study studio and this portfolio's staged focus modal and capability matrix.",
    archiveHref: "#archive",
  },
  {
    id: "preact-vue",
    domain: "edge",
    core: false,
    name: "Preact & Vue 3",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01_BRAINPLAY · 02_CASHBACK",
    evidence:
      "Shipped lightweight Preact PWA views for BrainPlay and the Vue 3 transaction audit console for Cashback Detective v1.",
    archiveHref: "#archive",
  },
  {
    id: "tailwind",
    domain: "edge",
    core: false,
    name: "Tailwind & shadcn/ui",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "04_HONORIAN · 07_CACHEDECK",
    evidence:
      "Built responsive accessible interfaces with utility design tokens and composable headless UI primitives.",
    archiveHref: "#archive",
  },

  // AI, ML & SYSTEMS (6 items -> 0 trailing orphans in 2-col)
  {
    id: "python",
    domain: "ai",
    core: true,
    name: "Python",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "04 · 05 · 06 SYSTEMS",
    evidence:
      "Authored content-based matchmaking (04), multi-threaded desktop image pipelines (05), and 13-agent orchestrators (06).",
    archiveHref: "#archive",
  },
  {
    id: "yolo",
    domain: "ai",
    core: true,
    name: "YOLOv11 & TFLite",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "03_CALAMANSEE (THESIS)",
    evidence:
      "Trained and quantized offline citrus disease detection running real-time on Android via TensorFlow Lite GPU delegate.",
    archiveHref: "#archive",
  },
  {
    id: "kotlin",
    domain: "ai",
    core: false,
    name: "Kotlin & CameraX",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "03_CALAMANSEE (THESIS)",
    evidence:
      "Built custom hardware CameraX viewfinder pipelines with canvas framing brackets and offline plant diagnostics.",
    archiveHref: "#archive",
  },
  {
    id: "room",
    domain: "ai",
    core: false,
    name: "Room SQLite DB",
    tier: 2,
    tierLabel: "APPLIED",
    proofShort: "03_CALAMANSEE (THESIS)",
    evidence:
      "Implemented local Android Room persistence for offline leaf scan history and treatment lookup.",
    archiveHref: "#archive",
  },
  {
    id: "agents",
    domain: "ai",
    core: false,
    name: "Multi-Agent & Graphs",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "06_RESEARCHLIFY",
    evidence:
      "Designed a 13-role sequential autonomous discovery pipeline backed by deterministic Graphify knowledge graphs.",
    archiveHref: "#archive",
  },
  {
    id: "tk",
    domain: "ai",
    core: false,
    name: "CustomTkinter / Pillow",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "05_IMAGE_CONVERTER",
    evidence:
      "Built a ThreadPoolExecutor batch image converter with AppData persistence and PyInstaller Windows EXE distribution.",
    archiveHref: "#archive",
  },

  // INFRA & QA (6 items -> 0 trailing orphans in 2-col)
  {
    id: "git",
    domain: "infra",
    core: false,
    name: "Git & GitHub",
    tier: 4,
    tierLabel: "PRIMARY",
    proofShort: "ALL_07_REPOSITORIES",
    evidence:
      "Maintained branch-based workflows, automated CI verification gates, and standalone Windows EXE artifact releases.",
    archiveHref: "#archive",
  },
  {
    id: "vitest",
    domain: "infra",
    core: true,
    name: "Vitest & Supertest",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01 · 02 · 07 SYSTEMS",
    evidence:
      "Automated unit, Cloudflare Worker binding, Supertest HTTP API contract, and CacheDeck SM-2/AI pipeline test coverage.",
    archiveHref: "#archive",
  },
  {
    id: "playwright",
    domain: "infra",
    core: false,
    name: "Playwright E2E",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01_BRAINPLAY · PORTFOLIO",
    evidence: "End-to-end multiplayer sync suites and cross-viewport responsive regression checks.",
    archiveHref: "#archive",
  },
  {
    id: "docker",
    domain: "infra",
    core: false,
    name: "Docker",
    tier: 2,
    tierLabel: "APPLIED",
    proofShort: "02_CASHBACK_V1",
    evidence:
      "Containerized Express 5 backend API environments for reproducible server deployments.",
    archiveHref: "#archive",
  },
  {
    id: "vite",
    domain: "infra",
    core: false,
    name: "Vite & Build Pipelines",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01_BRAINPLAY · 07_CACHEDECK",
    evidence:
      "Build-time romanization asset pipelines and bundle optimization for React and Preact SPAs.",
    archiveHref: "#archive",
  },
  {
    id: "deploy",
    domain: "infra",
    core: false,
    name: "Vercel / CF Pages",
    tier: 3,
    tierLabel: "DEPLOYED",
    proofShort: "01 · 02 · 07 ONLINE",
    evidence:
      "Continuous production edge and static deployments across Cloudflare Pages/Workers and Vercel.",
    archiveHref: "#archive",
  },
];
