export type ProjectStatus = "ONLINE" | "SOURCE_AVAILABLE" | "IN_PROGRESS" | "ARCHIVED";

export interface ProjectPreviewMedia {
  /** Image, GIF, or muted video path (external URL or path under /public). */
  src: string;
  /** Accessible description of the preview visual. */
  alt: string;
  /** Optional explicit media kind; inferred from .mp4/.webm/.ogg extension when omitted. */
  kind?: "image" | "video";
  /** Optional poster image URL shown before a video frame loads. */
  poster?: string;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  features: string[];
  /** Image path (under /public or external URL) shown in the unified preview frame. */
  previewImage?: string;
  /** Silent video path (under /public or external URL) played on card hover and modal autoplay. */
  previewVideo?: string;
  /** Accessible description for previewImage. */
  previewAlt?: string;
  /** Unified preview slot media (image, GIF, or muted looping clip). Falls back to <PREVIEW> placeholder. */
  previewMedia?: ProjectPreviewMedia;
  repoUrl?: string;
  liveUrl?: string;
  /**
   * Direct-download file for this project, e.g. a raw GitHub permalink
   * ("https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/file.exe"). Browsers save it
   * because raw serves binaries as application/octet-stream. Use the /raw/ URL, never the
   * /blob/ page URL (that renders a web page, not a download).
   */
  downloadUrl?: string;
  /** Button text for the download action, e.g. "DOWNLOAD_EXE". Only used with downloadUrl. */
  downloadLabel?: string;
  /**
   * ONLINE = has a live demo (liveUrl), SOURCE_AVAILABLE = public repo only,
   * IN_PROGRESS = still being built, ARCHIVED = no longer maintained.
   */
  status: ProjectStatus;
}

export const projects: Project[] = [
  {
    id: "brainplay",
    name: "BrainPlay",
    year: "2026",
    type: "Casual learning PWA & multiplayer edge engine",
    role: "Full stack & edge systems engineer",
    tech: [
      "TypeScript",
      "Preact",
      "Cloudflare Workers",
      "Durable Objects",
      "Cloudflare D1",
      "WebSockets",
      "Playwright",
      "Vitest",
    ],
    description:
      "Zero-cost, zero-PII offline-first learning PWA with real-time multiplayer rooms powered by Cloudflare Workers and Durable Objects.",
    features: [
      "Offline-first PWA architecture with Service Worker shell and dataset caching.",
      "2–50 player real-time multiplayer rooms via Cloudflare Workers and Durable Objects WebSockets.",
      "Cloudflare D1 SQLite database for room token verification and rate limiting.",
      "Over 4,000 curated flashcards across context phrases (EN/KO/JA) and trivia tracks.",
      "Build-time romanization pipelines (Revised Romanization & Hepburn Romaji).",
      "Local spaced-repetition solo practice and daily challenge modes.",
      "Comprehensive automated test suite spanning unit, worker, and Playwright E2E tests.",
    ],
    repoUrl: "https://github.com/yatoyataro/brainplay",
    liveUrl: "https://prb005-brainplay.pages.dev",
    previewImage: "previews/brainplay.webp",
    previewVideo: "previews/brainplay.mp4",
    previewAlt:
      "BrainPlay live sync multiplayer room displaying a Korean-English context flashcard, romanization, timer bar, and Durable Objects player leaderboard.",
    status: "ONLINE",
  },
  {
    id: "cashback-detective-v1",
    name: "Cashback Detective v1",
    year: "2026",
    type: "AI-assisted cashback investigation platform",
    role: "Backend & systems engineer",
    tech: [
      "Node.js",
      "TypeScript",
      "Express 5",
      "Vue 3",
      "PostgreSQL",
      "Neon",
      "Docker",
      "Vitest",
      "Zod",
    ],
    description:
      "Full-stack financial transaction investigation platform with Express 5, Neon serverless PostgreSQL, AI policy reasoning, and strict security controls.",
    features: [
      "REST API built with Express 5, Node.js 22, and TypeScript.",
      "Serverless PostgreSQL database integration using Neon.",
      "AI-assisted investigation chat for cashback dispute policies.",
      "Production-grade security: JWT authentication, CSRF protection, Helmet headers, and rate limiting.",
      "Input validation and schema enforcement with Zod.",
      "Structured logging with Pino and Dockerized deployment workflows.",
      "Automated test coverage with Vitest and Supertest.",
    ],
    repoUrl: "https://github.com/yatoyataro/cashback-detective-v1",
    liveUrl: "https://cashback-detective-v1.vercel.app",
    previewImage: "previews/cashback-detective-v1.webp",
    previewVideo: "previews/cashback-detective-v1.mp4",
    previewAlt:
      "Cashback Detective v1 investigation console with transaction audit ledger, flagged dispute case TX-1002, AI policy reasoning chat, and Express 5 / Neon verification badges.",
    status: "ONLINE",
  },
  {
    id: "calamansee",
    name: "Calamansee",
    year: "2025",
    type: "Android mobile app & on-device ML (Thesis)",
    role: "Core mobile & systems developer",
    tech: [
      "Kotlin",
      "Android SDK",
      "CameraX",
      "TensorFlow Lite",
      "YOLOv11",
      "Room DB",
      "Material Design",
    ],
    description:
      "BS Computer Science capstone thesis mobile application for offline real-time detection and classification of citrus calamansi plant diseases using on-device YOLOv11.",
    features: [
      "Academic thesis capstone project at Pampanga State University.",
      "On-device neural network inference with YOLOv11 and TensorFlow Lite (GPU delegate).",
      "Custom hardware camera pipeline using Android CameraX.",
      "Custom canvas threshold overlay with corner brackets and leaf-positioning guidelines.",
      "Offline diagnostics history and record persistence with Android Room SQLite DB.",
      "Comprehensive disease encyclopedia covering Citrus Canker, Greening, Leaf Miner, and molds.",
      "Actionable treatment recommendations, prevention guides, and source credibility verifications.",
    ],
    repoUrl: "https://github.com/knneff/Calamansee",
    previewImage: "previews/calamansee.webp",
    previewVideo: "previews/calamansee.mp4",
    previewAlt:
      "Calamansee Android CameraX scanner framing a calamansi leaf inside corner threshold brackets with a YOLOv11 Citrus Canker detection box and offline TensorFlow Lite diagnostics.",
    status: "SOURCE_AVAILABLE",
  },
  {
    id: "my-honorian-buddy",
    name: "My Honorian Buddy",
    year: "2025",
    type: "Peer tutoring & academic matchmaking platform",
    role: "Backend engineer",
    tech: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS", "JavaScript", "Python"],
    description:
      "Institutional peer tutoring platform supporting tutor matching, session scheduling, academic progress tracking, and real-time collaboration.",
    features: [
      "Content-based AI matchmaking algorithm implemented in Python.",
      "Session scheduling, milestone management, and progress tracking.",
      "Real-time chat and collaborative workspace for students and tutors.",
      "Role-based access control and student identity verification.",
      "Automated Certificate of Registration (COR) validation workflows.",
    ],
    repoUrl: "https://github.com/yatoyataro/My-Honorian-Buddy",
    previewImage: "previews/my-honorian-buddy.webp",
    previewVideo: "previews/my-honorian-buddy.mp4",
    previewAlt:
      "My Honorian Buddy peer tutoring dashboard displaying Python AI tutor-student compatibility cards, scheduled session workspace, milestone progress bars, and COR verification status.",
    status: "SOURCE_AVAILABLE",
  },
  {
    id: "universal-image-converter",
    name: "Universal Image Converter",
    year: "2026",
    type: "Windows desktop batch processing utility",
    role: "Software engineer",
    tech: ["Python", "CustomTkinter", "Pillow", "PyInstaller", "ThreadPoolExecutor"],
    description:
      "Multi-threaded Windows desktop application for high-performance batch image format conversions with customizable output presets.",
    features: [
      "Batch-select PNG, JPG, JPEG, WebP, and BMP files or drag-and-drop from Explorer.",
      "Concurrent multi-threaded conversion engine with live progress tracking and cancellation.",
      "Quality slider, lossless WebP encoding, max-dimension resizing, and EXIF preservation.",
      "Collision-safe overwrite policies with automatic incremental file naming.",
      "Dark and light themes with state persistence in Windows %APPDATA%.",
      "Compiled standalone Windows executable distributed directly via GitHub.",
    ],
    repoUrl: "https://github.com/yatoyataro/universal_image_converter",
    downloadUrl:
      "https://raw.githubusercontent.com/yatoyataro/universal_image_converter/main/dist/Universal_image_converter.exe",
    downloadLabel: "DOWNLOAD_EXE",
    previewImage: "previews/universal-image-converter.webp",
    previewVideo: "previews/universal-image-converter.mp4",
    previewAlt:
      "Universal Image Converter dark-mode CustomTkinter window showing target format controls, quality and EXIF toggles, and concurrent ThreadPoolExecutor batch conversion progress.",
    status: "SOURCE_AVAILABLE",
  },
  {
    id: "researchlify",
    name: "Researchlify",
    year: "2026",
    type: "Autonomous multi-agent discovery architecture",
    role: "Systems & agentic architect",
    tech: [
      "Python",
      "Shell",
      "Multi-Agent Systems",
      "Knowledge Graphs",
      "Graphify",
      "Markdown Schemas",
    ],
    description:
      "Cross-IDE multi-agent orchestration framework coordinating 13 autonomous roles for software discovery, technical planning, and quality audits.",
    features: [
      "Sequential 13-agent orchestration pipeline covering research, problem analysis, and UX.",
      "Deterministic knowledge graph generation and state verification with Graphify.",
      "Cross-IDE governance bridging Antigravity workflows and Claude Code command hooks.",
      "Structured dual-package handoffs: technical specs and executive summaries.",
      "Automated repository state validation scripts and evidence ledgers.",
    ],
    repoUrl: "https://github.com/yatoyataro/Researchlify",
    previewImage: "previews/researchlify.webp",
    previewVideo: "previews/researchlify.mp4",
    previewAlt:
      "Researchlify architecture view showing the Graphify repository knowledge graph alongside the sequential 13-agent discovery, QA gate, and cross-IDE handoff pipeline.",
    status: "SOURCE_AVAILABLE",
  },
  {
    id: "larahbigdeck",
    name: "LarahBigDeck",
    year: "2025",
    type: "Flashcard learning application",
    role: "Full stack engineer",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Supabase", "PostgreSQL"],
    description:
      "Modern flashcard-based study application with cloud synchronization, custom deck authoring, public deck sharing, and study sessions.",
    features: [
      "Interactive flashcard deck authoring and study review engine.",
      "Public deck sharing with idempotent PostgreSQL Row-Level Security (RLS) policies.",
      "Supabase PostgreSQL integration and schema migration scripts.",
      "Responsive UI built with React 19, Tailwind CSS, and shadcn/ui primitives.",
      "Client-side study state and performance optimization via Vite.",
    ],
    repoUrl: "https://github.com/yatoyataro/LarahBigDeck",
    liveUrl: "https://larah-big-deck.vercel.app",
    previewImage: "previews/larahbigdeck.webp",
    previewVideo: "previews/larahbigdeck.mp4",
    previewAlt:
      "LarahBigDeck flashcard study interface featuring an interactive flip card, session mastery tracker, public and private deck library, and Supabase RLS sync badge.",
    status: "ONLINE",
  },
];
