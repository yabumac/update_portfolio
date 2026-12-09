export type ProjectArchitectureItem = {
  layer: string;
  detail: string;
};

export type ProjectGalleryItem = {
  src: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  shortTag?: string;
  what: string;
  outcome: string;
  liveStatus?: "LIVE PRODUCTION" | "PRODUCTION" | "SHIPPED";
  liveUrl?: string;
  secondaryLiveUrls?: { label: string; url: string }[];
  githubUrl?: string;
  stack: string[];
  category: "edtech" | "product" | "freelance";
  coverImage: string;
  gallery?: ProjectGalleryItem[];
  overview: string;
  highlights: string[];
  architecture?: ProjectArchitectureItem[];
  year?: string;
  role?: string;
};

export const projects: Project[] = [
  {
    slug: "portal",
    category: "edtech",
    name: "EdTech Hub — WhatsApp Portal & Admin",
    shortTag: "WhatsApp AI Bot + Analytics",
    what: "AI-powered teacher-training companion delivered over WhatsApp with persistent course resumption and a real-time Chart.js admin intelligence console.",
    outcome: "Live in production",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://portal-six-sepia-65.vercel.app/admin",
    secondaryLiveUrls: [
      { label: "Bot Health Endpoint", url: "https://portal-six-sepia-65.vercel.app" },
    ],
    githubUrl: "https://github.com/yabumac/Portal",
    stack: ["Python", "FastAPI", "WhatsApp Cloud API", "Gemini AI", "PostgreSQL / Upstash", "Chart.js"],
    coverImage: "/projects/portal-admin.png",
    gallery: [
      { src: "/projects/portal-admin.png", caption: "Enterprise SaaS Admin Portal sign-in & live analytics console" },
      { src: "/projects/portal-welcome.png", caption: "Module 01 Foundations — AI for Teaching and Learning media card" },
      { src: "/projects/portal-workflow.png", caption: "Structured teacher-training workflow visualization" },
      { src: "/projects/portal-assessment.png", caption: "Interactive formative & readiness self-assessment stage" },
    ],
    year: "2025 — Present",
    role: "Lead Architect & Full-Stack AI Developer",
    overview:
      "Built for EdTech Hub Ethiopia, Portal turns WhatsApp into a persistent, zero-friction classroom for busy educators. Teachers enroll via phone number, pick up exact lessons even weeks later, practice with a Gemini-powered AI Tutor, and automatically sync progress to a live administrative intelligence console.",
    highlights: [
      "Persistent learner tracking keyed by WhatsApp wa_id across SQLite, PostgreSQL/Supabase/Neon, and Upstash Redis.",
      "Seamless 'Resume Course' state machine across 11 structured modules, interactive quizzes, and AI Tutor sessions.",
      "Real-time Admin Console at /admin with 30-second live polling, status & habit donut charts, 24-hour activity area curves, and 11-module progression funnels.",
      "Educator AI Readiness Survey aggregator, searchable Learners Directory, 1-click WhatsApp outreach, Student Journey timeline modal, and CSV export.",
    ],
    architecture: [
      { layer: "Webhook & API", detail: "Python FastAPI serverless entry handling Meta Graph API WhatsApp webhooks & mock playground." },
      { layer: "AI Tutor Engine", detail: "Google Gemini 2.5 Flash grounded in the Ethiopian teacher-training curriculum." },
      { layer: "Adaptive Persistence", detail: "Auto-detects DATABASE_URL (PostgreSQL), Upstash Redis REST, or local SQLite fallback." },
      { layer: "Analytics Frontend", detail: "Password-protected /admin dashboard with Chart.js telemetry and real-time AJAX sync." },
    ],
  },
  {
    slug: "erp-agents",
    category: "edtech",
    name: "EdTechHub Mail & Voice Agents",
    shortTag: "Gmail API + Voice Broadcasts",
    what: "Executive communications dashboard combining Gmail inbox triage, branded HTML replies, batch email campaigns, and automated +251 voice agent outreach.",
    outcome: "Live in production",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://erp-agents.vercel.app",
    githubUrl: "https://github.com/yabumac/Erp-Agents",
    stack: ["Node.js", "JavaScript", "Gmail API", "OAuth 2.0", "PostgreSQL", "Anthropic API"],
    coverImage: "/projects/erp-agents.png",
    gallery: [
      { src: "/projects/erp-agents.png", caption: "Executive Operations Dashboard with Gmail sync and Voice Agent telemetry" },
    ],
    year: "2025 — Present",
    role: "Full-Stack & Agent Systems Engineer",
    overview:
      "A unified corporate communications & outreach platform built for EdTechHub operations. Integrates directly with Google Cloud OAuth & Gmail API for inbox triage, AI-assisted reply drafting, saved cohort contact lists, and automated outbound voice reminder broadcasts tailored for Ethiopian +251 mobile numbers.",
    highlights: [
      "Full Gmail API OAuth 2.0 integration with real-time inbox synchronization, triage views, and branded reply templates.",
      "Automated Voice Broadcast engine tracking completion rates, auto-hangup reliability, and automatic retry queueing.",
      "Optional Anthropic-powered smart drafting and text polishing inside the compose workflow.",
      "Cohort campaign execution with live chronological activity feeds and PostgreSQL-backed call/mail logs.",
    ],
    architecture: [
      { layer: "Auth & Security", detail: "Google Cloud OAuth 2.0 Web Client with encrypted session cookies & allowlisted mailboxes." },
      { layer: "Mail Engine", detail: "Gmail API modify scope powering threaded reading, batch dispatch, and inbox auto-reply." },
      { layer: "Voice Telemetry", detail: "Automated Ethiopian (+251 E.164) audio reminder campaigns with disposition tracking." },
      { layer: "Hosting", detail: "Vercel Serverless + PostgreSQL database persistence." },
    ],
  },
  {
    slug: "curriculum-bots",
    category: "edtech",
    name: "MoE & Elixir Curriculum Bots",
    shortTag: "4,000+ Leaders • 60+ Modules",
    what: "Serverless Telegram Mini-App bots putting 60+ digitized, gamified curriculum modules and AI guidance directly onto Ethiopian school leaders' phones.",
    outcome: "4,000+ school leaders",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://mindsmith-nine.vercel.app",
    secondaryLiveUrls: [
      { label: "Digital Pedagogy Bot", url: "https://digital-pedagogy.vercel.app" },
      { label: "Elexir Modules Bot", url: "https://elexir-indol.vercel.app" },
    ],
    githubUrl: "https://github.com/yabumac/Elexir",
    stack: ["Python", "FastAPI", "Telegram WebApps", "Mindsmith", "Instructional Design"],
    coverImage: "/projects/portal-workflow.png",
    gallery: [
      { src: "/projects/portal-workflow.png", caption: "Mobile-first instructional delivery pipeline across schools" },
      { src: "/projects/portal-assessment.png", caption: "Context-aware assessment and progress tracking flow" },
    ],
    year: "2025 — Present",
    role: "Instructional Designer & Bot Developer",
    overview:
      "A suite of serverless FastAPI Telegram bots developed across Ministry of Education Ethiopia, Edify, and Elixir Research & Consultancy initiatives. They wrap digitized, interactive courses—spanning Classroom Management, Digital Literacy, Inclusive Education, Early Grade Numeracy, and AI for Teaching—inside instant Telegram WebApps.",
    highlights: [
      "Reached 4,000+ school leaders nationwide with instant smartphone access to MoE guidance and interactive courses.",
      "Co-designed and digitized 60+ PDF-based curricula into gamified, tracked lessons with Community of Practice (CoP) flows.",
      "Deployed three specialized production bot gateways on Vercel serverless Python (Elexir, Mindsmith, Digital Pedagogy).",
    ],
    architecture: [
      { layer: "Gateway", detail: "Python FastAPI + python-telegram-bot webhook endpoints running serverless on Vercel." },
      { layer: "Delivery", detail: "Inline WebAppInfo keyboards launching responsive interactive modules inside Telegram." },
      { layer: "Content", detail: "Modular curriculum tracks covering UNESCO Schoolnet, UNICEF School Leadership, and Edify numeracy." },
    ],
  },
  {
    slug: "edtech-hub-lms",
    category: "edtech",
    name: "EdTech Hub — LMS + RAG Flagship",
    shortTag: "LMS + Context-Aware AI",
    what: "Context-aware RAG tooling and digital learning platform infrastructure built for educators across 40+ active schools in Ethiopia.",
    outcome: "Live in production",
    liveStatus: "PRODUCTION",
    githubUrl: "https://github.com/yabumac/EdTech",
    stack: ["Python", "RAG", "Next.js", "LLM", "LMS"],
    coverImage: "/projects/edtech-hero.png",
    gallery: [
      { src: "/projects/edtech-hero.png", caption: "Ethiopian educators collaborating on mobile & digital learning tools" },
      { src: "/projects/portal-welcome.png", caption: "AI for Teaching and Learning educator training track" },
    ],
    year: "2025 — Present",
    role: "Tech Lead",
    overview:
      "As Tech Lead at EdTech Hub, I oversee the end-to-end engineering lifecycle for our core LMS ecosystem, web presence, and knowledge-bound RAG pipelines—ensuring educators get grounded, practical answers directly inside their teaching environment.",
    highlights: [
      "Architected context-aware RAG workflows retrieving directly from Ministry & EdTech Hub training corpora.",
      "Adopted at scale across 40+ schools—moving beyond pilot experiments into daily instructional workflows.",
      "Coordinated cross-functional engineering, instructional design, and field tablet rollouts across Oromia and Somali regions.",
    ],
    architecture: [
      { layer: "Retrieval", detail: "Domain-grounded RAG pipeline indexing national teacher training manuals and directives." },
      { layer: "Web Flagship", detail: "Next.js & Tailwind CSS platform showcasing programs, partner outcomes, and educator portals." },
    ],
  },
  {
    slug: "v808-records",
    category: "product",
    name: "V808 Records — Audio & Licensing",
    shortTag: "Beat Vault + Multi-Gateway Checkout",
    what: "Full-stack beat licensing storefront, persistent waveform audio player, Reminisce EP listening room, and 1-on-1 studio booking platform.",
    outcome: "Live storefront",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://v808records.vercel.app",
    githubUrl: "https://github.com/yabumac/v808_Records",
    stack: ["React 18", "TypeScript", "Tailwind CSS", "Supabase", "Chapa / Telebirr / Stripe", "PayPal"],
    coverImage: "/projects/v808-records.png",
    gallery: [
      { src: "/projects/v808-records.png", caption: "V808 Records split-screen editorial hero & persistent waveform player" },
      { src: "/projects/v808-catalog.png", caption: "Filterable beat catalog vault in dark mode with BPM & key metadata" },
      { src: "/projects/v808-licensing.png", caption: "Transparent tiered beat licensing with per-track stem availability" },
      { src: "/projects/v808-services.png", caption: "1-on-1 Studio Services, vocal mixing (-14 LUFS), and booking portal" },
    ],
    year: "2025 — Present",
    role: "Creator, Producer & Full-Stack Engineer",
    overview:
      "V808 Records brings together my audio production work (@Yabuonthebeat) and defense-in-depth full-stack engineering. Artists can audition mix-ready instrumentals on a persistent bottom waveform bar, license beats with cryptographic HMAC signatures, or book 1-on-1 mixing and custom scoring sessions.",
    highlights: [
      "Persistent waveform player streaming original Trap and Drill instrumentals with BPM, key, and genre filtering.",
      "Server-authoritative multi-gateway checkout supporting Ethiopian rails (Chapa, Telebirr, CBE Birr) alongside Stripe & PayPal.",
      "HMAC-SHA256 signed webhook verification, Supabase Row-Level Security, and CSP security headers.",
      "Dedicated Reminisce EP cultural listening party & rate-limited 1-on-1 studio engineering booking system.",
    ],
    architecture: [
      { layer: "Frontend", detail: "React 18, TypeScript, Tailwind CSS with unified Light/Dark editorial design system." },
      { layer: "Auth & DB", detail: "Supabase Auth (PKCE OAuth) + Postgres RLS policies preventing client-side license forgery." },
      { layer: "Payments", detail: "Vercel Serverless functions orchestrating Chapa, Telebirr, CBE, Stripe, and PayPal Orders v2." },
    ],
  },
  {
    slug: "orchid-labs",
    category: "product",
    name: "Orchid Labs — 3D Web & AI Studio",
    shortTag: "WebGL Three.js + Agent Lab",
    what: "Cognitive engineering & spatial 3D web studio featuring an interactive 64-blade Three.js turbine sculpture, AI agent sandbox, and Cmd+K palette.",
    outcome: "Live studio",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://orchid-labs.vercel.app",
    githubUrl: "https://github.com/yabumac/Orchid_Labs",
    stack: ["React 19", "TypeScript", "Three.js WebGL", "Tailwind v4", "Framer Motion", "Zod"],
    coverImage: "/projects/orchid-labs.png",
    gallery: [
      { src: "/projects/orchid-labs.png", caption: "Interactive 3D Kinetic Turbine Sculpture & Orchid 2.5 Studio Flagship" },
    ],
    year: "2026",
    role: "Creative Technologist & Architect",
    overview:
      "Orchid Labs is an experimental cognitive engineering and spatial web studio built to push browser interactivity. Features a real-time parametric WebGL sculpture with switchable physical materials, an autonomous multi-agent workflow visualizer, a 12-band spatial audio DSP visualizer, and a keyboard-first command palette.",
    highlights: [
      "64-blade Three.js parametric toroidal sculpture with Liquid Chrome, Orchid Prism, Obsidian, and Gold Aurora presets.",
      "Interactive Studio Lab Sandbox simulating multi-step AI agent reasoning, memory recall, and edge latency benchmarks.",
      "Global Cmd+K / Ctrl+K fuzzy command palette and schema-validated (React Hook Form + Zod) project scope estimator.",
    ],
    architecture: [
      { layer: "Spatial 3D", detail: "Three.js WebGL renderer with mouse parallax, click ripple waves, and wireframe inspection." },
      { layer: "UI & Motion", detail: "React 19, Tailwind CSS v4, Radix UI primitives, and Framer Motion choreography." },
    ],
  },
  {
    slug: "nard-candles",
    category: "product",
    name: "NARD Candles — Luxury E-Commerce",
    shortTag: "Storefront + Chapa Payments",
    what: "Full-stack luxury candle e-commerce storefront and admin dashboard with custom orders, cart persistence, and Chapa checkout integration.",
    outcome: "Live store",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://nard-candles.vercel.app",
    githubUrl: "https://github.com/yabumac/Nard-Candles",
    stack: ["React 18", "Vite", "Laravel 8", "Sanctum", "Chapa", "MySQL"],
    coverImage: "/projects/nard-candles.png",
    gallery: [
      { src: "/projects/nard-candles.png", caption: "NARD Candles live luxury storefront hero & catalog navigation" },
      { src: "/projects/nard-product.jpg", caption: "Hand-poured botanical beeswax candle product photography" },
    ],
    year: "2024 — 2026",
    role: "Full-Stack Developer",
    overview:
      "A complete production e-commerce monorepo pairing a refined customer storefront in React/Vite with a Laravel 8 Sanctum API and full administrative panel for managing products, featured collections, promotions, custom candle orders, and Chapa payment verification.",
    highlights: [
      "Full customer storefront with product browsing, custom order inquiries, cart persistence, and user accounts.",
      "Server-verified Chapa payment initiation and transaction status verification without exposing private keys.",
      "Admin dashboard managing inventory CRUD, active promotions, blog posts, and incoming client messages.",
    ],
    architecture: [
      { layer: "Storefront", detail: "React 18, Vite, React Router, and Axios communicating over Sanctum-authenticated REST APIs." },
      { layer: "Backend API", detail: "Laravel 8.x MVC + Sanctum tokens + Chapa payment gateway verification." },
    ],
  },
  {
    slug: "carriage-logistics",
    category: "product",
    name: "Carriage (Cry Dev) — Fleet & Logistics",
    shortTag: "Flutter App + Laravel 11 API",
    what: "Full-stack truck & cargo dispatch platform pairing a Flutter mobile app for drivers and shippers with a Laravel 11 REST API and admin dashboard.",
    outcome: "Mobile + API shipped",
    liveStatus: "SHIPPED",
    githubUrl: "https://github.com/yabumac/Carriage-Mobile-App",
    stack: ["Flutter", "Dart", "Laravel 11", "MySQL / SQLite", "REST API"],
    coverImage: "/projects/carriage-fleet.jpg",
    gallery: [
      { src: "/projects/carriage-fleet.jpg", caption: "Cargo & heavy carriage fleet vehicle classification asset" },
      { src: "/projects/carriage-brand.png", caption: "Carriage mobile app identity and navigation emblem" },
    ],
    year: "2022 — 2024",
    role: "Software Developer",
    overview:
      "Built for on-the-ground cargo and logistics operations, Carriage bridges real-time mobile dispatch in Flutter with a structured Laravel 11 backend handling driver onboarding, verification uploads, order matching, referral tracking, and integrated digital wallets.",
    highlights: [
      "Flutter mobile application supporting Android & iOS with live ride/cargo tracking, camera document uploads, and wallet balances.",
      "Laravel 11 backend exposing dedicated ClientOrder, DriverRequest, Wallet, Referral, and OTP verification controllers.",
      "Preconfigured zero-config Vercel PHP serverless demo mode alongside production MySQL migrations and demo seeders.",
    ],
    architecture: [
      { layer: "Mobile Client", detail: "Flutter (Dart 3.5+) with driver & customer workflows, maps, and media capture." },
      { layer: "Backend & Admin", detail: "Laravel 11 REST API + Admin Web Dashboard + automated verification & transaction models." },
    ],
  },
  {
    slug: "kalteka-portfolio",
    category: "freelance",
    name: "Kalkidan Teka — Filmmaker Portfolio",
    shortTag: "Showreel + AI Studio Build",
    what: "Bespoke darkroom-inspired portfolio for an Addis Ababa videographer, colorist, and content director with showreel showcase and booking flow.",
    outcome: "Live in production",
    liveStatus: "LIVE PRODUCTION",
    liveUrl: "https://kal-teka-portifolio.vercel.app",
    githubUrl: "https://github.com/yabumac/kalTeka-Portifolio",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Motion"],
    coverImage: "/projects/kalteka-showreel.jpg",
    gallery: [
      { src: "/projects/kalteka-showreel.jpg", caption: "Color grading suite showreel visual direction" },
      { src: "/projects/kalteka-color.jpg", caption: "Cinematic color grade showcase frame" },
      { src: "/projects/kalteka-portfolio.png", caption: "Live production deployment on Vercel" },
    ],
    year: "2026",
    role: "Frontend & Motion Engineer",
    overview:
      "Crafted for filmmaker and video editor Kalkidan Teka, this portfolio frames TikTok campaigns, brand films, and color grading work inside a high-contrast cinema suite aesthetic with rapid booking pathways.",
    highlights: [
      "Showreel-first hero and curated campaign cards spanning commercial spots, creator podcasts, and brand stories.",
      "Responsive layout tailored for low-friction client inquiries and mobile viewing.",
    ],
  },
  {
    slug: "gemini-question-generator",
    category: "freelance",
    name: "Gemini Question Generator",
    shortTag: "AI Assessment Tool",
    what: "Auto-generates curriculum-aligned practice questions from study material so teachers spend less time drafting assessments.",
    outcome: "Study tool shipped",
    liveStatus: "SHIPPED",
    stack: ["Gemini API", "React", "TypeScript", "Prompt Engineering"],
    coverImage: "/projects/portal-assessment.png",
    gallery: [
      { src: "/projects/portal-assessment.png", caption: "Automated question generation & classroom assessment flow" },
    ],
    year: "2024",
    role: "Developer — GDG Forum Project",
    overview:
      "Built as part of a Google Developers Forum initiative to reduce teacher preparation time by converting raw lesson passages into structured multiple-choice and comprehension practice sets via the Gemini API.",
    highlights: [
      "Transforms unstructured notes or textbook sections into graded practice quizzes in seconds.",
      "Designed for both independent student self-testing and rapid teacher worksheet preparation.",
    ],
  },
];

export type Experience = {
  where: string;
  role: string;
  range: string;
  outcomes: string[];
  stack?: string[];
  highlightMetric?: string;
};

export const experienceMain: Experience[] = [
  {
    where: "EdTech Hub",
    role: "Tech Lead",
    range: "2025 — Present",
    highlightMetric: "40+ schools · Live SaaS & RAG",
    stack: ["Python", "FastAPI", "Next.js", "RAG", "WhatsApp Cloud API", "Gmail API"],
    outcomes: [
      "Run end-to-end project lifecycles on major EdTech initiatives and manage the platform suite behind them (Portal WhatsApp bot, LMS, and ERP Mail/Voice Agents).",
      "Scale multiple digital platforms — including the LMS — and build RAG-based, context-aware AI tutoring and real-time Chart.js analytics consoles on top of them.",
    ],
  },
  {
    where: "Elixir Research and Consultancy",
    role: "Developer · UI/UX",
    range: "2025 — 2026",
    highlightMetric: "60+ modules shipped",
    stack: ["Python", "Telegram Bots", "UI/UX", "Authoring Systems"],
    outcomes: [
      "Led the digitization of PDF-based curricula into interactive, gamified, lesson-based modules.",
      "Co-designed 60+ modules with the design team, plus AI-assisted course materials, context-aware assessments, and a tracked digital book for educators.",
      "Shipped custom Python Telegram bots for user tracking and progress recording.",
    ],
  },
  {
    where: "Ministry of Education Ethiopia",
    role: "Instructional Designer · Developer",
    range: "2025 — Present",
    highlightMetric: "4,000+ school leaders",
    stack: ["Telegram WebApps", "FastAPI", "RAG", "Instructional Design"],
    outcomes: [
      "Built Telegram bots (Mindsmith, Digital Pedagogy, Elexir) that put digital modules in front of 4,000+ remote school leaders.",
      "Shipped a knowledge-bound AI chatbot trained on MoE's own training modules.",
      "Contributed to UNESCO Schoolnet and UNICEF School Leadership, with Community of Practice (CoP) chat built into the modules.",
    ],
  },
  {
    where: "Edify",
    role: "Data Collection & EdTech",
    range: "2024",
    highlightMetric: "40+ schools evaluated",
    stack: ["Field Research", "Data Pipelines", "Numeracy Modules"],
    outcomes: [
      "Assessed pre- and post-training effects on Grade 3 numeracy and literacy.",
      "Compiled and delivered metadata for 40+ schools across Ethiopia and delivered early-grade numeracy Telegram courses.",
    ],
  },
];

export const experienceBuild: Experience[] = [
  {
    where: "V808 Records & Orchid Labs",
    role: "Creator · Spatial Web & Audio Engineer",
    range: "2025 — Present",
    highlightMetric: "Live storefronts & 3D WebGL",
    stack: ["React 19", "Three.js", "Supabase", "Chapa / Stripe", "Audio DSP"],
    outcomes: [
      "Engineered V808 Records: a beat licensing platform with persistent waveform playback, Supabase RLS security, and Chapa/Telebirr/Stripe/PayPal checkout.",
      "Launched Orchid Labs: a cognitive engineering studio featuring a 64-blade WebGL kinetic sculpture and multi-agent sandbox.",
    ],
  },
  {
    where: "NARD Candles",
    role: "Full-Stack Developer",
    range: "2024 — 2026",
    highlightMetric: "Live Chapa e-commerce",
    stack: ["React", "Vite", "Laravel 8", "Sanctum", "Chapa"],
    outcomes: [
      "Shipped an e-commerce storefront in React and Tailwind backed by Laravel Sanctum, Chapa payments, and a custom cart.",
      "Carried it through test, staging, and deploy on Vercel with full client documentation.",
    ],
  },
  {
    where: "Cry Dev Team (Carriage)",
    role: "Software Developer",
    range: "2022 — 2024",
    highlightMetric: "Flutter + Laravel 11",
    stack: ["Flutter", "Dart", "Laravel 11", "Gemini API"],
    outcomes: [
      "Built the Carriage Flutter cargo-and-delivery app with driver verification, user profiles, and integrated wallets.",
      "Engineered a Gemini API question generator for teachers and students as part of a Google Developers Forum project.",
    ],
  },
  {
    where: "IT – Freelance",
    role: "Software Developer & Producer",
    range: "2018 — 2022",
    highlightMetric: "Client web & audio",
    stack: ["Next.js", "React", "UI/UX", "FL Studio"],
    outcomes: [
      "Built portfolio and operational sites for creative directors, pharmacies, education PLCs, and startups.",
      "Worked the craft side too: music production (-14 LUFS mastering), UI/UX design, and community tech programs.",
    ],
  },
];

export type SkillCategory = {
  name: string;
  accent: "amber" | "violet";
  tagline: string;
  skills: { label: string; level: number; note?: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Build",
    accent: "violet",
    tagline: "End-to-end engineering from data layer to deployed web & mobile.",
    skills: [
      { label: "Full-stack web", level: 90, note: "Next.js 16, React 19, TypeScript, Laravel, Node" },
      { label: "AI / RAG & Agents", level: 88, note: "LLMs, Gemini, Anthropic, Gmail/Voice Automation" },
      { label: "Bots & Serverless", level: 86, note: "Python FastAPI, WhatsApp Cloud API, Telegram WebApps" },
      { label: "Mobile & Payments", level: 78, note: "Flutter, Chapa, Telebirr, Stripe, PayPal" },
    ],
  },
  {
    name: "Design",
    accent: "amber",
    tagline: "Precision interfaces, spatial 3D visuals, and pedagogical clarity.",
    skills: [
      { label: "UI / UX & Spatial 3D", level: 84, note: "Systems thinking, Three.js WebGL, Tailwind v4" },
      { label: "Instructional design", level: 88, note: "60+ digitized modules, UNESCO / UNICEF alignment" },
    ],
  },
  {
    name: "Production",
    accent: "amber",
    tagline: "Sound engineering, arrangement, and commercial release mastering.",
    skills: [
      { label: "Audio mixing & mastering", level: 82, note: "FL Studio, Soundtoys, FabFilter (-14 LUFS)" },
      { label: "Music production", level: 80, note: "Full signal chain, V808 Records catalog" },
    ],
  },
];

export type Achievement = {
  title: string;
  outcome: string;
  metric?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Tablet distribution — Oromia & Somali",
    metric: "100+ devices",
    outcome: "Helped put 100+ tablets into schools so kids had devices, not just plans.",
  },
  {
    title: "UNICEF School Leadership",
    metric: "4,000+ leaders",
    outcome: "Contributed to a national leadership program reaching thousands of school leaders with accessible digital training.",
  },
  {
    title: "EdTech Hub recognition",
    metric: "40+ schools",
    outcome: "Systems adopted at scale — 40+ schools running on our platforms, not a pilot sitting in a drawer.",
  },
];

export const languages = [
  { name: "English", level: "Fluent / Technical", accent: "amber" as const },
  { name: "Amharic", level: "Native", accent: "amber" as const },
  { name: "Afan Oromo", level: "Conversational", accent: "amber" as const },
  { name: "Spanish", level: "Working", accent: "amber" as const },
];

export const contact = {
  location: "Addis Ababa, Ethiopia",
  email: "yabumac01@gmail.com",
  phone: "+251 980 117 022",
  github: "https://github.com/yabumac",
  youtube: "https://www.youtube.com/@Yabuonthebeat",
};
