export type ShowcaseTheme =
  | "violet"
  | "amber"
  | "crimson"
  | "indigo"
  | "terracotta"
  | "slate"
  | "emerald"
  | "cobalt"
  | "obsidian";

export interface ContactInfo {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  phoneRaw: string;
  phoneHref: string;
  whatsappNumber: string;
  getWhatsAppUrl: (msg?: string) => string;
  email: string;
  emailHref: string;
  address: string;
  officeHours: string;
  instagram: string;
  linkedin: string;
}

export const KRYPTON_CONTACT: ContactInfo = {
  brandName: "KRYPTON",
  tagline: "Engineering Your Digital Success",
  phoneDisplay: "+91 90306 53454",
  phoneRaw: "+919030653454",
  phoneHref: "tel:+919030653454",
  whatsappNumber: "919030653454",
  getWhatsAppUrl: (
    msg = "Hi KRYPTON, I'd like to discuss a project."
  ): string =>
    `https://wa.me/919030653454?text=${encodeURIComponent(msg)}`,
  email: "hello@krypton.studio",
  emailHref: "mailto:hello@krypton.studio",
  address: "HITEC City, Hyderabad, India",
  officeHours: "Monday to Friday: 9:00 AM – 6:00 PM IST",
  instagram: "https://instagram.com/krypton.studio",
  linkedin: "https://linkedin.com/company/krypton-studio",
};

export interface HeroTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  tilt: number;
}

export const HERO_TESTIMONIALS: HeroTestimonial[] = [
  {
    id: "novapay",
    quote:
      '"We were close to giving up. KRYPTON rebuilt our confidence and delivered our fintech mobile app end-to-end."',
    author: "Vikram Rao",
    role: "CEO, NovaPay Finserv",
    company: "NovaPay Finserv",
    tilt: -14,
  },
  {
    id: "fluent",
    quote:
      '"KRYPTON brought Fluent AI to life: an AI-powered English learning platform with personalized feedback."',
    author: "Ananya Deshmukh",
    role: "CEO, Fluent AI",
    company: "Fluent AI",
    tilt: 14,
  },
];

export interface ReviewAvatar {
  id: string;
  name: string;
  initials: string;
  bgColor: string;
  skinColor: string;
  hairColor: string;
  shirtColor: string;
}

export const REVIEW_AVATARS: {
  avatars: ReviewAvatar[];
  extraCount: string;
  rating: number;
  label: string;
} = {
  avatars: [
    {
      id: "rev-1",
      name: "Vikram Rao",
      initials: "VR",
      bgColor: "#E0ECFF",
      skinColor: "#C68B59",
      hairColor: "#1E222B",
      shirtColor: "#151619",
    },
    {
      id: "rev-2",
      name: "Meera Nair",
      initials: "MN",
      bgColor: "#FEF3C7",
      skinColor: "#D99B66",
      hairColor: "#2C1E18",
      shirtColor: "#0067F4",
    },
    {
      id: "rev-3",
      name: "Kabir Malhotra",
      initials: "KM",
      bgColor: "#EDE9FE",
      skinColor: "#B5784A",
      hairColor: "#151619",
      shirtColor: "#1E3A8A",
    },
  ],
  extraCount: "+30",
  rating: 5,
  label: "From 30+ reviews",
};

export interface ShowcaseItem {
  id: string;
  slug: string;
  title: string;
  domain: string;
  category: string;
  accentBg: string;
  theme: ShowcaseTheme;
  tagline: string;
  highlight: string;
  metrics: string;
  description: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "beyond-stays",
    slug: "beyond-stays",
    title: "Beyond Stays",
    domain: "beyondstays.in",
    category: "Hospitality",
    accentBg: "linear-gradient(135deg, #FEF3E2 0%, #FDE6C4 100%)",
    theme: "amber",
    tagline: "Boutique living, booked in two taps",
    highlight: "Direct Booking Engine & Brand",
    metrics: "3.2x direct bookings",
    description:
      "Warm editorial hospitality platform with instant room availability, WhatsApp concierge routing, and mobile-first checkout.",
  },
  {
    id: "fluent-ai-academy",
    slug: "fluent-ai-academy",
    title: "Fluent AI",
    domain: "ai.fluentacademy.in",
    category: "EdTech",
    accentBg: "linear-gradient(135deg, #F3F0FF 0%, #E5DCFF 100%)",
    theme: "violet",
    tagline: "English made fun and personal with AI",
    highlight: "AI Chatbot & Gamified Learning",
    metrics: "45K+ active learners",
    description:
      "Interactive AI-powered language tutor featuring conversational voice books, adaptive quizzes, and real-time parent progress dashboards.",
  },
  {
    id: "novapay-finserv",
    slug: "novapay-finserv",
    title: "NovaPay Finserv",
    domain: "novapayfinserv.com",
    category: "Fintech",
    accentBg: "linear-gradient(135deg, #F9E8EA 0%, #F4D2D6 100%)",
    theme: "crimson",
    tagline: "A smarter way of getting loans",
    highlight: "Instant Eligibility & Underwriting",
    metrics: "4.8★ App Rating",
    description:
      "End-to-end digital lending web and mobile ecosystem reducing loan pre-approval friction from days to under four minutes.",
  },
  {
    id: "paypulse-global",
    slug: "paypulse-global",
    title: "PayPulse",
    domain: "paypulse.global",
    category: "Fintech",
    accentBg: "linear-gradient(135deg, #EEF0FF 0%, #DCE2FF 100%)",
    theme: "indigo",
    tagline: "Empowering global digital businesses",
    highlight: "Payments, Payouts & Settlements",
    metrics: "99.98% uptime",
    description:
      "Multi-currency payment orchestration suite with isometric analytics, instant API payouts, and real-time treasury reconciliation.",
  },
  {
    id: "atelier-repose",
    slug: "atelier-repose",
    title: "Atelier Repose",
    domain: "atelierrepose.in",
    category: "E-Commerce",
    accentBg: "linear-gradient(135deg, #FDF1EB 0%, #F9DED1 100%)",
    theme: "terracotta",
    tagline: "Leave your sleep to us. Wake up fully rested.",
    highlight: "D2C Flagship Storefront",
    metrics: "+164% conversion lift",
    description:
      "High-converting D2C sleep commerce flagship pairing tactile product comparison cards with sub-second edge rendering.",
  },
  {
    id: "good-homestory",
    slug: "good-homestory",
    title: "Good Homestory",
    domain: "goodhomestory.com",
    category: "Interior & Living",
    accentBg: "linear-gradient(135deg, #F4EFEA 0%, #EAE0D5 100%)",
    theme: "amber",
    tagline: "Every space is a story worth getting right",
    highlight: "Spatial Configurator & Portfolio",
    metrics: "2.4x lead velocity",
    description:
      "Bespoke architectural interior studio experience with interactive room lookbooks and seamless design consultation scheduling.",
  },
  {
    id: "senquire-ai",
    slug: "senquire-ai",
    title: "Senquire Labs",
    domain: "senquire.ai",
    category: "AI & Data",
    accentBg: "linear-gradient(135deg, #E8F3FF 0%, #D3E6FF 100%)",
    theme: "cobalt",
    tagline: "Turn enterprise documents into instant answers",
    highlight: "RAG Knowledge Copilot",
    metrics: "68% faster triage",
    description:
      "Enterprise AI retrieval workspace with citation-backed answers, role-based access control, and live Slack/WhatsApp connectors.",
  },
  {
    id: "fleet-enable",
    slug: "fleet-enable",
    title: "FleetEnable",
    domain: "fleetenable.io",
    category: "Logistics SaaS",
    accentBg: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
    theme: "emerald",
    tagline: "Autonomous dispatch for modern carriers",
    highlight: "Live Telemetry & Route Matrix",
    metrics: "1.2M+ shipments tracked",
    description:
      "Real-time fleet dispatch command center with automated carrier billing, live GPS corridors, and predictive ETA alerts.",
  },
  {
    id: "paneluxe-studio",
    slug: "paneluxe-studio",
    title: "Paneluxe",
    domain: "paneluxe.co",
    category: "Industrial Design",
    accentBg: "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)",
    theme: "slate",
    tagline: "Precision architectural surfaces at scale",
    highlight: "3D Material Specifier",
    metrics: "40+ global showrooms",
    description:
      "Minimal luxury product catalog for architectural panels with instant CAD downloads and distributor quote workflows.",
  },
  {
    id: "conquer-health",
    slug: "conquer-health",
    title: "Conquer Health",
    domain: "conquerhealth.app",
    category: "HealthTech",
    accentBg: "linear-gradient(135deg, #E6F7F2 0%, #CCF0E4 100%)",
    theme: "emerald",
    tagline: "Preventive care built around your week",
    highlight: "iOS & Android Patient Companion",
    metrics: "92% weekly retention",
    description:
      "Biometric habit tracker and clinician tele-consult app crafted for effortless daily check-ins and lab report clarity.",
  },
  {
    id: "wishon-jobs",
    slug: "wishon-jobs",
    title: "Wishon Talent",
    domain: "wishon.jobs",
    category: "HR Tech",
    accentBg: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
    theme: "cobalt",
    tagline: "Verified engineering teams matched in 48 hours",
    highlight: "AI Skill Matching Marketplace",
    metrics: "12K+ vetted profiles",
    description:
      "Two-sided hiring marketplace with live coding scorecards, automated interview booking, and streamlined contract onboarding.",
  },
  {
    id: "mach-cloud",
    slug: "mach-cloud",
    title: "Mach Cloud",
    domain: "machcloud.dev",
    category: "Developer Tools",
    accentBg: "linear-gradient(135deg, #EBF0F7 0%, #D9E2EF 100%)",
    theme: "obsidian",
    tagline: "Edge deployments at zero cold-start",
    highlight: "Developer Console & CLI Docs",
    metrics: "<28ms global p95",
    description:
      "High-contrast developer infrastructure dashboard with live log streaming, branch previews, and usage-based billing telemetry.",
  },
  {
    id: "beyond-clan",
    slug: "beyond-clan",
    title: "Beyond Clan",
    domain: "beyondclan.com",
    category: "Events & Culture",
    accentBg: "linear-gradient(135deg, #FAF3E8 0%, #F2E2C9 100%)",
    theme: "obsidian",
    tagline: "Luxury elegance, flawlessly executed",
    highlight: "Experiential Brand & Showcase",
    metrics: "180+ flagship events",
    description:
      "Editorial event production showcase combining full-bleed motion storytelling with interactive venue & concept moodboards.",
  },
  {
    id: "isaka-group",
    slug: "isaka-group",
    title: "Isaka Group",
    domain: "isakagroup.com",
    category: "Conglomerate",
    accentBg: "linear-gradient(135deg, #EFF3F8 0%, #DFEAFA 100%)",
    theme: "slate",
    tagline: "A world of opportunity, brought closer",
    highlight: "Investor & Portfolio Hub",
    metrics: "14 portfolio ventures",
    description:
      "Clean corporate holding architecture uniting energy, mobility, and venture investments into a single authoritative web presence.",
  },
  {
    id: "vault-protocol",
    slug: "vault-protocol",
    title: "VaultX Protocol",
    domain: "vaultx.network",
    category: "Web3 & Security",
    accentBg: "linear-gradient(135deg, #ECEBFF 0%, #DCD8FF 100%)",
    theme: "indigo",
    tagline: "Institutional custody without single points",
    highlight: "MPC Governance & Audit Portal",
    metrics: "$420M+ secured",
    description:
      "Cryptographic multi-sig treasury dashboard with real-time policy checks, hardware signer approvals, and public audit logs.",
  },
  {
    id: "caindil-brand",
    slug: "caindil-brand",
    title: "Caindil Studio",
    domain: "caindil.design",
    category: "Brand Identity",
    accentBg: "linear-gradient(135deg, #F5F5F7 0%, #E5E7EB 100%)",
    theme: "slate",
    tagline: "Typography, grid, and unmistakable marks",
    highlight: "Visual Identity & Design Tokens",
    metrics: "Full Brand System",
    description:
      "Comprehensive visual identity system spanning custom wordmarks, editorial type hierarchies, packaging, and digital guidelines.",
  },
  {
    id: "kinetix-mvp",
    slug: "kinetix-mvp",
    title: "Kinetix Launchpad",
    domain: "kinetix.build",
    category: "Rapid MVP",
    accentBg: "linear-gradient(135deg, #E8F2FF 0%, #D5E8FF 100%)",
    theme: "violet",
    tagline: "From Figma wireframe to live SaaS in 14 days",
    highlight: "Component Kit & Stripe Billing",
    metrics: "14-day MVP delivery",
    description:
      "Rapidly prototyped B2B analytics workspace complete with interactive onboarding, team invites, and subscription metering.",
  },
  {
    id: "aurora-growth",
    slug: "aurora-growth",
    title: "Aurora Organic",
    domain: "auroraorganic.in",
    category: "Growth & SEO",
    accentBg: "linear-gradient(135deg, #EDFDF3 0%, #D3F9E2 100%)",
    theme: "emerald",
    tagline: "Technical SEO & conversion funnels that compound",
    highlight: "Search Architecture & CRO",
    metrics: "+310% organic traffic",
    description:
      "Programmatic landing page system and schema-rich commerce architecture engineered for category-leading organic discovery.",
  },
];

export type BrandMarkType =
  | "shield"
  | "orbit"
  | "prism"
  | "wave"
  | "hex"
  | "spark"
  | "grid"
  | "diamond"
  | "cube"
  | "rings"
  | "crest"
  | "arch"
  | "pulse"
  | "leaf";

export interface BrandLogo {
  id: string;
  name: string;
  markType: BrandMarkType;
}

export const BRAND_LOGOS: BrandLogo[] = [
  { id: "novapay", name: "NovaPay", markType: "shield" },
  { id: "conquer", name: "Conquer", markType: "crest" },
  { id: "fluent-ai", name: "Fluent AI", markType: "spark" },
  { id: "paypulse", name: "PayPulse", markType: "pulse" },
  { id: "good-homestory", name: "Good Homestory", markType: "arch" },
  { id: "mach", name: "Mach", markType: "prism" },
  { id: "wishon", name: "Wishon Jobs", markType: "orbit" },
  { id: "senquire", name: "Senquire", markType: "hex" },
  { id: "repose", name: "Repose", markType: "wave" },
  { id: "beyond-clan", name: "Beyond Clan", markType: "diamond" },
  { id: "fleet-enable", name: "FleetEnable", markType: "cube" },
  { id: "paneluxe", name: "Paneluxe", markType: "grid" },
  { id: "isaka", name: "Isaka Group", markType: "rings" },
  { id: "caindil", name: "Caindil", markType: "leaf" },
];

export const CTO_STATEMENT = {
  quote: "It's not the lines we type, it's the solutions they unlock.",
  attribution: "- CTO, Rohit Annaldesh",
  name: "Rohit Annaldesh",
  role: "CTO, KRYPTON",
  initials: "RA",
  badge: "Solutions Beyond Syntax",
} as const;

export interface ChallengeDataItem {
  id: string;
  title: string;
  problemLabel: string;
  solutionLabel: string;
  problemCopy: string;
  solutionCopy: string;
}

export const CHALLENGES_DATA: ChallengeDataItem[] = [
  {
    id: "outdated-presence",
    title: "Outdated Digital Presence",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy: "Outdated website or app turns away potential clients.",
    solutionCopy:
      "Modern, conversion-focused interfaces that build instant trust and capture leads.",
  },
  {
    id: "lack-of-expertise",
    title: "Lack of Technical Expertise",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy: "Struggling with evolving tech and costly in-house teams.",
    solutionCopy:
      "Direct access to senior KRYPTON engineers, designers, and AI architects on demand.",
  },
  {
    id: "inefficient-processes",
    title: "Inefficient Processes",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy: "Manual work and outdated tools slow teams down.",
    solutionCopy:
      "Automated CRM, WhatsApp, and full-stack workflows engineered for effortless speed.",
  },
  {
    id: "inconsistent-branding",
    title: "Inconsistent Branding",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy: "Brand looks different across platforms, weakening trust.",
    solutionCopy:
      "Cohesive design systems, typography, and visual identity unified across every touchpoint.",
  },
  {
    id: "low-online-visibility",
    title: "Low Online Visibility",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy:
      "Great products stay invisible without technical SEO and growth funnels.",
    solutionCopy:
      "Effective digital marketing campaigns boosting reach, rankings, and engagement.",
  },
  {
    id: "ever-changing-demands",
    title: "Ever-Changing Demands",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    problemCopy: "Business evolves but rigid solutions can't keep pace.",
    solutionCopy:
      "Modular Next.js & cloud architecture built to adapt and scale as fast as you grow.",
  },
];

export interface BenefitDataItem {
  id: string;
  title: string;
  description: string;
}

export const BENEFITS_DATA: BenefitDataItem[] = [
  {
    id: "impact-driven",
    title: "Impact-Driven Solutions",
    description:
      "Every product we build is custom-crafted to create real business impact.",
  },
  {
    id: "fast-delivery",
    title: "Fast & Reliable Delivery",
    description: "Get high-quality results in days or weeks, not months.",
  },
  {
    id: "transparent-pricing",
    title: "Transparent & Fair Pricing",
    description: "Honest, customized pricing with no hidden fees or surprises.",
  },
  {
    id: "expert-solvers",
    title: "Expert Problem Solvers",
    description:
      "We tackle technical and creative challenges with innovative solutions.",
  },
  {
    id: "seamless-collab",
    title: "Seamless Collaboration",
    description:
      "Clear communication and feedback at every stage of the project.",
  },
  {
    id: "direct-talent",
    title: "Direct Access to Top Talent",
    description:
      "Work directly with senior experts—no long-term hiring needed.",
  },
];

export interface ProcessStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: "Step 1",
    title: "Share Your Vision",
    description:
      "Tell us about your goals and project requirements—just reach out for a free consultation.",
  },
  {
    stepNumber: "Step 2",
    title: "Collaborate on a Solution",
    description:
      "We work together to define the scope and strategy. You review and approve the plan before we begin.",
  },
  {
    stepNumber: "Step 3",
    title: "Watch Your Idea Come to Life",
    description:
      "Our expert team gets to work, keeping you in the loop with consistent updates. Most projects are delivered promptly, ready for launch!",
  },
];

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDataItem {
  slug: string;
  title: string;
  shortDesc: string;
  heroHeadline: string;
  heroSubcopy: string;
  previewIds: [string, string];
  capabilities: { title: string; description: string }[];
  deliverables: string[];
  faqs: ServiceFaqItem[];
}

export const SERVICES_DATA: ServiceDataItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDesc:
      "High-speed Next.js flagships, marketing sites, and scalable B2B web platforms built for conversion.",
    heroHeadline: "Websites Engineered Like Flagship Products",
    heroSubcopy:
      "We architect, design, and build sub-second Next.js & TypeScript web experiences that turn visitors into qualified discovery calls.",
    previewIds: ["novapay-finserv", "beyond-stays"],
    capabilities: [
      {
        title: "Next.js App Router & Edge Architecture",
        description:
          "Server-rendered and statically optimized pages engineered for top Core Web Vitals and instant mobile loads.",
      },
      {
        title: "Conversion-Focused User Journeys",
        description:
          "Every headline, interactive demo, and call-to-action is structured to reduce friction and drive enquiries.",
      },
      {
        title: "CMS, CRM & API Integrations",
        description:
          "Seamless connections to headless CMS platforms, HubSpot/Pipedrive, WhatsApp routing, and payment gateways.",
      },
      {
        title: "Accessible & Responsive Craft",
        description:
          "Pixel-crisp layouts tested across mobile viewports, tablets, and ultra-wide displays with zero layout shift.",
      },
    ],
    deliverables: [
      "Custom Next.js + TypeScript repository",
      "Responsive design system & reusable UI primitives",
      "Technical SEO metadata, schema & sitemap setup",
      "Analytics, conversion tracking & WhatsApp/Cal routing",
    ],
    faqs: [
      {
        question: "What tech stack do you use for web development?",
        answer:
          "We primarily build with Next.js, React, TypeScript, Tailwind CSS, and Motion—giving you elite performance, clean maintainability, and zero vendor lock-in.",
      },
      {
        question: "How fast can you launch a custom company website?",
        answer:
          "Most flagship company websites launch in 2 to 4 weeks from kickoff, with live staging links shared from week one.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "App Development",
    shortDesc:
      "Fluid iOS, Android, and cross-platform mobile apps engineered with native polish and offline resilience.",
    heroHeadline: "Mobile Apps Users Open Every Day",
    heroSubcopy:
      "From fintech wallets to AI learning companions, we build responsive cross-platform mobile products that feel effortlessly native.",
    previewIds: ["novapay-finserv", "conquer-health"],
    capabilities: [
      {
        title: "React Native & Expo Engineering",
        description:
          "Single-codebase iOS and Android delivery with 60fps gestures, biometric auth, and native device APIs.",
      },
      {
        title: "Secure Fintech & Auth Flows",
        description:
          "Tokenized sessions, OTP verification, KYC onboarding, and encrypted local storage built from day one.",
      },
      {
        title: "Push, Deep Links & Analytics",
        description:
          "Smart notification funnels, universal links, and event telemetry to keep retention climbing.",
      },
      {
        title: "App Store & Play Store Launch",
        description:
          "Complete release management, store screenshots, compliance review handling, and OTA updates.",
      },
    ],
    deliverables: [
      "Production iOS & Android builds",
      "REST / GraphQL backend integration",
      "Automated CI/CD mobile release pipeline",
      "App Store & Google Play submission support",
    ],
    faqs: [
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. We use React Native and modern native bridges so both App Store and Google Play releases ship together cleanly.",
      },
      {
        question: "Can you rescue or modernize an existing mobile app?",
        answer:
          "Absolutely. We regularly audit, stabilize, and redesign existing mobile apps to fix performance bottlenecks and boost store ratings.",
      },
    ],
  },
  {
    slug: "ai-development",
    title: "AI Applications",
    shortDesc:
      "Production AI copilots, RAG knowledge workflows, and intelligent voice/chat agents wired to your data.",
    heroHeadline: "Practical AI Products Built for Real Users",
    heroSubcopy:
      "Beyond demos—we ship reliable LLM workflows, domain-tuned chatbots, and automated triage systems with strict guardrails.",
    previewIds: ["fluent-ai-academy", "senquire-ai"],
    capabilities: [
      {
        title: "Custom RAG & Knowledge Copilots",
        description:
          "Search and reason across your internal PDFs, Notion docs, and databases with verifiable source citations.",
      },
      {
        title: "Conversational Learning & Support",
        description:
          "Low-latency voice and text tutors, booking assistants, and WhatsApp AI concierge pipelines.",
      },
      {
        title: "Document & Lead Automation",
        description:
          "Extract structured insights from invoices, onboarding forms, and inbound sales enquiries automatically.",
      },
      {
        title: "Eval Suites & Cost Guardrails",
        description:
          "Prompt versioning, model routing, caching, and latency monitoring so AI stays predictable in production.",
      },
    ],
    deliverables: [
      "Custom AI orchestration backend & vector index",
      "Streaming chat/copilot UI integrated into your product",
      "Guardrails, fallback routing & telemetry dashboard",
      "Team prompt & evaluation playbook",
    ],
    faqs: [
      {
        question: "Which AI models do you integrate?",
        answer:
          "We are model-agnostic and select the best fit—across Gemini, OpenAI, Claude, or open-weights models—optimized for your latency and cost targets.",
      },
      {
        question: "How do you keep company data private?",
        answer:
          "We enforce enterprise zero-retention API configurations, strict tenant isolation, and role-based access controls on every retrieval query.",
      },
    ],
  },
  {
    slug: "data-driven-products",
    title: "Data Driven Products",
    shortDesc:
      "Real-time analytics dashboards, multi-tenant SaaS portals, and telemetry interfaces made crystal clear.",
    heroHeadline: "Turn Complex Data Into Decisive Action",
    heroSubcopy:
      "We design and engineer fast operational portals, executive BI views, and customer-facing analytics tools teams love using.",
    previewIds: ["fleet-enable", "paypulse-global"],
    capabilities: [
      {
        title: "Executive & Ops Dashboards",
        description:
          "Interactive charts, cohort drill-downs, and anomaly alerts rendered cleanly without visual bloat.",
      },
      {
        title: "Multi-Tenant SaaS Portals",
        description:
          "Role-based workspaces, audit logs, billing meters, and exportable reporting pipelines.",
      },
      {
        title: "High-Throughput APIs & Postgres",
        description:
          "Indexed time-series queries, edge caching, and background aggregation jobs for instant table loads.",
      },
      {
        title: "Automated Reporting Flows",
        description:
          "Scheduled PDF/CSV digests and Slack/email alerts triggered when key thresholds move.",
      },
    ],
    deliverables: [
      "Full-stack SaaS web portal",
      "Interactive data visualization suite",
      "Role-based access & audit logging",
      "Database schema & query optimization",
    ],
    faqs: [
      {
        question: "Can you integrate with our existing warehouse or ERP?",
        answer:
          "Yes, we connect directly to PostgreSQL, BigQuery, Snowflake, Stripe, and custom REST/webhook pipelines.",
      },
      {
        question: "How do you handle large tables on slower devices?",
        answer:
          "We pair server-side pagination, virtualized lists, and lightweight SVG charts so dashboards remain snappy on mobile and desktop.",
      },
    ],
  },
  {
    slug: "blockchain-development",
    title: "Blockchain Technology",
    shortDesc:
      "Auditable smart-contract interfaces, Web3 wallets, and institutional digital-asset dashboards.",
    heroHeadline: "Trustless Infrastructure With Effortless UX",
    heroSubcopy:
      "We bridge complex on-chain protocols with human-friendly web interfaces, custody workflows, and verifiable settlement rails.",
    previewIds: ["vault-protocol", "paypulse-global"],
    capabilities: [
      {
        title: "Wallet & Custody Interfaces",
        description:
          "Intuitive transaction signing, multi-sig approval queues, and clear gas/simulation previews.",
      },
      {
        title: "Smart Contract Integration",
        description:
          "Type-safe wagmi/viem frontends, event indexers, and real-time on-chain state synchronization.",
      },
      {
        title: "Tokenization & Settlement Portals",
        description:
          "Compliant onboarding, proof-of-reserve dashboards, and automated payout reconciliation.",
      },
      {
        title: "Security-First Frontend Hygiene",
        description:
          "Strict domain verification, deterministic transaction parsing, and zero third-party script exposure.",
      },
    ],
    deliverables: [
      "Type-safe Web3 dApp & governance UI",
      "Indexed on-chain analytics feed",
      "Multi-wallet connection & signing flows",
      "Testnet staging & verification suite",
    ],
    faqs: [
      {
        question: "Which chains do you support?",
        answer:
          "We build across EVM chains (Ethereum, Base, Polygon, Arbitrum) as well as Solana and hybrid enterprise ledgers.",
      },
      {
        question: "Do you handle both UI and smart-contract wiring?",
        answer:
          "Yes, we handle end-to-end dApp UX, indexer APIs, and contract integration alongside partner security reviews.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX",
    shortDesc:
      "Research-backed user flows, Figma design systems, and tactile micro-interactions that elevate your brand.",
    heroHeadline: "Interfaces That Feel Effortless at First Glance",
    heroSubcopy:
      "We turn complex product requirements into calm, intuitive, and memorable digital experiences built on scalable design systems.",
    previewIds: ["good-homestory", "caindil-brand"],
    capabilities: [
      {
        title: "Product Discovery & Wireframing",
        description:
          "User journey mapping, information architecture, and rapid interactive flows before visual polish.",
      },
      {
        title: "Tokenized Figma Design Systems",
        description:
          "Reusable typography, color, spacing, and component libraries engineered for clean developer handoff.",
      },
      {
        title: "Micro-Interactions & Prototyping",
        description:
          "Tactile hover states, transitions, and motion specs that give products unmistakable craft.",
      },
      {
        title: "UX Audits & Conversion Redesign",
        description:
          "Pinpointing drop-off points in existing funnels and redesigning key screens for measurable lift.",
      },
    ],
    deliverables: [
      "Complete interactive Figma prototype",
      "Component & token design system",
      "Mobile + desktop responsive specs",
      "Motion & interaction documentation",
    ],
    faqs: [
      {
        question: "Can we hire KRYPTON for UI/UX design only?",
        answer:
          "Yes. Many teams engage us solely for Figma product design and design systems, or pair design with our engineering team.",
      },
      {
        question: "How many revisions are included?",
        answer:
          "We work in tight collaborative checkpoints so you review and refine direction continuously rather than waiting for a big reveal.",
      },
    ],
  },
  {
    slug: "logo-design",
    title: "Logo Designing",
    shortDesc:
      "Distinctive geometric marks, cohesive visual identities, and crisp brand guidelines built to last.",
    heroHeadline: "Marks Built to Anchor Category Leaders",
    heroSubcopy:
      "We craft timeless brand marks, typography pairings, and visual identity kits that look sharp from 16px favicons to billboards.",
    previewIds: ["caindil-brand", "beyond-clan"],
    capabilities: [
      {
        title: "Custom Geometric Monograms & Wordmarks",
        description:
          "Bespoke vector marks constructed on clean mathematical grids for instant recognition.",
      },
      {
        title: "Color & Typography Architecture",
        description:
          "Curated display and UI font pairings with accessible light/dark surface palettes.",
      },
      {
        title: "Social, Deck & Product Kits",
        description:
          "Ready-to-use pitch templates, OpenGraph banners, app icons, and stationery layouts.",
      },
      {
        title: "Comprehensive Brand Guidelines",
        description:
          "Clear spacing rules, do/don't specimens, and downloadable SVG/PNG asset packages.",
      },
    ],
    deliverables: [
      "Primary, monochrome & icon lockups (SVG/PDF/PNG)",
      "Color palette & typography token guide",
      "Social media & pitch deck starter kit",
      "Interactive brand guideline page",
    ],
    faqs: [
      {
        question: "How many logo concepts do you explore?",
        answer:
          "We present 3 distinct strategic directions, refine your chosen direction in depth, and deliver a complete production asset suite.",
      },
      {
        question: "Do we receive full vector source files and IP?",
        answer:
          "Yes—100% ownership and all editable vector source files are transferred upon completion.",
      },
    ],
  },
  {
    slug: "mvp-development",
    title: "Rapid Prototyping and MVPs",
    shortDesc:
      "Go from raw founder concept to live, investor-ready product in weeks—not quarters.",
    heroHeadline: "Launch Your MVP While Competitors Are Still Planning",
    heroSubcopy:
      "We help founders validate fast with real, scalable MVPs featuring authentication, payments, AI, and polished UI from day one.",
    previewIds: ["kinetix-mvp", "wishon-jobs"],
    capabilities: [
      {
        title: "Scope Prioritization & Architecture",
        description:
          "Isolating the core value loop so you launch lean without cutting corners on reliability.",
      },
      {
        title: "2–4 Week Production Sprints",
        description:
          "Weekly demos, rapid iteration, and clean Next.js + Postgres foundations ready for Series A scale.",
      },
      {
        title: "Auth, Billing & Onboarding Included",
        description:
          "Stripe/Razorpay subscriptions, email/OTP login, and admin controls wired out of the box.",
      },
      {
        title: "Investor & Demo Day Polish",
        description:
          "Interactive product flows and landing pages built to impress early customers and investors alike.",
      },
    ],
    deliverables: [
      "Live production MVP deployed on your domain",
      "Full source code & database migrations",
      "Billing, auth & analytics instrumentation",
      "Post-launch iteration roadmap",
    ],
    faqs: [
      {
        question: "Will we have to throw away the MVP code later?",
        answer:
          "Never. We build MVPs on strict TypeScript, clean modular components, and production databases designed to evolve into your v2 platform.",
      },
      {
        question: "Can you help scope our MVP before we commit?",
        answer:
          "Yes—book a 30-minute discovery call and we'll help map your core features, timeline, and budget transparently.",
      },
    ],
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & SEO",
    shortDesc:
      "Technical SEO, programmatic landing pages, and high-intent conversion funnels that compound growth.",
    heroHeadline: "Growth Engineering That Turns Traffic Into Pipeline",
    heroSubcopy:
      "We unite technical search architecture, high-converting landing systems, and analytics attribution so every click counts.",
    previewIds: ["aurora-growth", "atelier-repose"],
    capabilities: [
      {
        title: "Technical & Programmatic SEO",
        description:
          "Schema markup, semantic headings, Core Web Vitals tuning, and scalable search landing templates.",
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        description:
          "A/B-tested hero messaging, social proof placement, and low-friction lead capture flows.",
      },
      {
        title: "Campaign Landing Systems",
        description:
          "Dedicated, lightning-fast landing pages tailored to paid search and LinkedIn campaigns.",
      },
      {
        title: "Full-Funnel Attribution",
        description:
          "UTM tracking, GA4/PostHog events, and CRM conversion sync so ROI is never a guessing game.",
      },
    ],
    deliverables: [
      "Technical SEO audit & implementation",
      "High-converting campaign landing pages",
      "Structured JSON-LD & metadata engine",
      "Monthly growth & funnel telemetry report",
    ],
    faqs: [
      {
        question: "How is KRYPTON's SEO different from traditional agencies?",
        answer:
          "Because we are engineers and designers, we fix site architecture, render speed, schema, and landing conversion directly in code—not just spreadsheets.",
      },
      {
        question: "When do we start seeing organic results?",
        answer:
          "Technical speed and conversion lifts happen immediately at launch; organic ranking gains typically compound over 60 to 120 days.",
      },
    ],
  },
];

export interface MobileServicePill {
  label: string;
  href: string;
}

export const MOBILE_SERVICE_PILLS: MobileServicePill[] = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "App Development", href: "/services/mobile-app-development" },
  { label: "AI Applications", href: "/services/ai-development" },
  { label: "Data Driven Products", href: "/services/data-driven-products" },
  { label: "Blockchain Technology", href: "/services/blockchain-development" },
  { label: "UI/UX", href: "/services/ui-ux-design" },
  { label: "Logo Designing", href: "/services/logo-design" },
  { label: "Rapid Prototyping and MVPs", href: "/services/mvp-development" },
  { label: "Digital Marketing & SEO", href: "/services/digital-marketing-seo" },
  { label: "Cloud & DevOps", href: "/services/web-development" },
  { label: "Brand Strategy", href: "/services/logo-design" },
  { label: "Visual Identity", href: "/services/ui-ux-design" },
  { label: "...and More", href: "/contact" },
];

export interface FeaturedWorkMetric {
  label: string;
  value: string;
}

export interface FeaturedWorkItem {
  slug: string;
  name: string;
  category: string;
  domain: string;
  insetCaption: string;
  screenId: string;
  summary: string;
  about: string;
  servicesOffered: string[];
  challenge: string;
  solution: string;
  keyFeatures: string[];
  results: string[];
  metrics: FeaturedWorkMetric[];
}

export const FEATURED_WORKS: FeaturedWorkItem[] = [
  {
    slug: "novapay-finserv",
    name: "NovaPay Finserv",
    category: "FINTECH",
    domain: "novapayfinserv.com",
    insetCaption: "With vs without NovaPay",
    screenId: "novapay-finserv",
    summary:
      "Rebuilding a fragmented lending experience into a high-trust digital flagship and mobile onboarding suite.",
    about:
      "NovaPay Finserv helps founders and SMEs access transparent business credit without weeks of opaque paperwork. KRYPTON partnered with their leadership team to overhaul their web flagship, loan eligibility flow, and mobile client portal.",
    servicesOffered: [
      "Web Development",
      "App Development",
      "UI/UX Design",
      "Conversion Architecture",
    ],
    challenge:
      "Prospective borrowers abandoned the legacy portal mid-application due to slow multi-page reloads, confusing jargon, and zero real-time eligibility feedback.",
    solution:
      "We engineered a calm, high-contrast Next.js web experience paired with an interactive eligibility calculator, transparent comparison tables, and instant WhatsApp/advisor handoff.",
    keyFeatures: [
      "4-step instant loan eligibility estimator with zero page reloads",
      "Side-by-side 'With vs Without NovaPay' transparency breakdown",
      "Automated KYC document checklist & real-time status tracker",
      "Sub-second mobile page loads across 4G networks",
    ],
    results: [
      "3.1x increase in completed digital loan enquiries within 60 days",
      "62% reduction in onboarding drop-off rate",
      "4.8★ average customer satisfaction across mobile & web",
    ],
    metrics: [
      { label: "Enquiry Lift", value: "3.1x" },
      { label: "Drop-off Reduction", value: "-62%" },
      { label: "Pre-Approval Time", value: "< 4 min" },
    ],
  },
  {
    slug: "fluent-ai-academy",
    name: "Fluent AI",
    category: "EDTECH",
    domain: "ai.fluentacademy.in",
    insetCaption: "AI chatbot for learners",
    screenId: "fluent-ai-academy",
    summary:
      "An interactive AI-powered English fluency platform combining conversational tutors, animated books, and parent analytics.",
    about:
      "Fluent AI brings personalized spoken and written English coaching to K-12 students and young professionals. KRYPTON architected the full learning web app, gamified curriculum UI, and real-time AI tutor engine.",
    servicesOffered: [
      "AI Applications",
      "Web Development",
      "UI/UX Design",
      "Design System",
    ],
    challenge:
      "Young learners lose focus in sterile, form-heavy edtech dashboards, while parents struggle to see measurable weekly speaking progress.",
    solution:
      "We crafted a vibrant, tactile learning interface featuring an adaptive AI conversation companion, bite-sized visual books, streak-driven quizzes, and a dedicated Staff/Parent progress view.",
    keyFeatures: [
      "Real-time AI speaking & grammar tutor with encouraging feedback",
      "4-pillar curriculum cards (Chat, Books, Quizzes, Growth Tracker)",
      "Dedicated Staff & Parent progress portal with weekly skill snapshots",
      "Instant audio pronunciation cues and gamified milestone badges",
    ],
    results: [
      "45,000+ active learners onboarded across partner schools",
      "4.4x higher weekly lesson completion vs legacy LMS tools",
      "Sub-300ms AI response streaming latency",
    ],
    metrics: [
      { label: "Active Learners", value: "45K+" },
      { label: "Completion Lift", value: "4.4x" },
      { label: "Response Latency", value: "< 300ms" },
    ],
  },
  {
    slug: "paypulse-global",
    name: "PayPulse",
    category: "FINTECH",
    domain: "paypulse.global",
    insetCaption: "Payments, payouts, settlements",
    screenId: "paypulse-global",
    summary:
      "Unified cross-border payments, instant vendor payouts, and treasury settlement dashboard for global digital businesses.",
    about:
      "PayPulse equips high-growth SaaS and marketplace operators with unified payment orchestration, automated payouts, and multi-currency reconciliation.",
    servicesOffered: [
      "Data Driven Products",
      "Web Development",
      "UI/UX Design",
      "Brand Identity",
    ],
    challenge:
      "Finance teams had to juggle four disconnected gateways and manual CSV reconciliations to verify international settlements.",
    solution:
      "KRYPTON designed a sleek dark-to-light institutional showcase and live merchant console featuring isometric modular product blocks, unified wallet telemetry, and one-click payout routing.",
    keyFeatures: [
      "Unified Payments, Payouts, Settlements & Compliance modules",
      "Real-time multi-currency wallet & automated ledger reconciliation",
      "Developer-first API docs with live webhook payload inspector",
      "Role-aware treasury approvals with instant audit trail",
    ],
    results: [
      "99.98% settlement pipeline reliability at scale",
      "78% less manual reconciliation time for finance teams",
      "Adopted by 140+ digital businesses across 18 currencies",
    ],
    metrics: [
      { label: "Platform Uptime", value: "99.98%" },
      { label: "Ops Time Saved", value: "78%" },
      { label: "Currencies", value: "18+" },
    ],
  },
  {
    slug: "atelier-repose",
    name: "Atelier Repose",
    category: "E-COMMERCE",
    domain: "atelierrepose.in",
    insetCaption: "Shop mattresses online",
    screenId: "atelier-repose",
    summary:
      "Warm editorial D2C sleep flagship engineered for tactile product comparison, showroom discovery, and fast checkout.",
    about:
      "Atelier Repose crafts orthopedic and luxury hybrid mattresses tailored for Indian homes. KRYPTON transformed their online storefront into an editorial commerce experience built for decisive buying.",
    servicesOffered: [
      "Web Development",
      "UI/UX Design",
      "Digital Marketing & SEO",
      "E-Commerce UX",
    ],
    challenge:
      "Shoppers felt overwhelmed comparing firmness levels, foam layers, and sizes online—leading to high cart abandonment and showroom reliance.",
    solution:
      "We built an inviting editorial storefront with side-by-side mattress comparison cards, instant size/firmness selectors, and a 2-tap WhatsApp sleep specialist concierge.",
    keyFeatures: [
      "Visual 'Most-Loved Mattresses' comparison shelf with spec badges",
      "Instant size, thickness & EMI calculator inside product cards",
      "Integrated store locator across major Indian metros",
      "Zero-CLS image & card rendering for 4G mobile shoppers",
    ],
    results: [
      "+164% lift in direct online checkout conversion rate",
      "2.3x growth in organic search impressions across core SKUs",
      "96/100 mobile Lighthouse performance score",
    ],
    metrics: [
      { label: "Conversion Lift", value: "+164%" },
      { label: "Organic Growth", value: "2.3x" },
      { label: "Mobile Perf", value: "96/100" },
    ],
  },
];

export type ComparisonStatus = "check" | "warn" | "cross";

export interface ComparisonCell {
  text: string;
  status: ComparisonStatus;
}

export interface ComparisonRowItem {
  criterion: string;
  krypton: ComparisonCell;
  hiring: ComparisonCell;
  agencies: ComparisonCell;
}

export const COMPARISON_ROWS: ComparisonRowItem[] = [
  {
    criterion: "Cost",
    krypton: { text: "Fair, transparent", status: "check" },
    hiring: { text: "$$$ (salary/benefits)", status: "cross" },
    agencies: { text: "$$$ - $$$$ (project-based)", status: "warn" },
  },
  {
    criterion: "Expertise",
    krypton: { text: "Senior talent, diverse skills", status: "check" },
    hiring: { text: "Varies per hire", status: "warn" },
    agencies: { text: "Varies", status: "warn" },
  },
  {
    criterion: "Turnaround",
    krypton: { text: "Fast, reliable", status: "check" },
    hiring: { text: "Weeks + onboarding", status: "cross" },
    agencies: { text: "Often slower", status: "cross" },
  },
  {
    criterion: "Flexibility",
    krypton: { text: "Scalable to your needs", status: "check" },
    hiring: { text: "Fixed overhead", status: "cross" },
    agencies: { text: "Rigid scopes", status: "warn" },
  },
  {
    criterion: "Design",
    krypton: { text: "Custom, bespoke craft", status: "check" },
    hiring: { text: "Needs extra hires", status: "warn" },
    agencies: { text: "Often templated", status: "cross" },
  },
  {
    criterion: "Client Focus",
    krypton: { text: "Direct senior access", status: "check" },
    hiring: { text: "Requires management", status: "warn" },
    agencies: { text: "Account-manager layers", status: "cross" },
  },
  {
    criterion: "Support",
    krypton: { text: "Ongoing & proactive", status: "check" },
    hiring: { text: "Retention-dependent", status: "warn" },
    agencies: { text: "Ends at handoff", status: "cross" },
  },
];

export const ACHIEVEMENTS_DATA = {
  brandsServed: {
    count: "30+",
    title: "30+ Brands Served",
    description:
      "Helping businesses across various industries achieve their goals",
    previewScreenIds: ["novapay-finserv", "fluent-ai-academy", "beyond-stays"] as const,
  },
  experience: {
    years: "8",
    title: "8 Years of Experience",
    description: "Bringing seasoned expertise to every project",
    pills: [
      { label: "Web Development", burstOnly: false },
      { label: "App Development", burstOnly: false },
      { label: "UI/UX Design", burstOnly: false },
      { label: "AI Applications", burstOnly: false },
      { label: "Brand Strategy", burstOnly: false },
      { label: "Rapid MVPs", burstOnly: false },
      { label: "Technical SEO", burstOnly: true },
      { label: "Cloud & DevOps", burstOnly: true },
      { label: "Blockchain", burstOnly: true },
      { label: "Logo Design", burstOnly: true },
      { label: "CRM Automation", burstOnly: true },
    ],
  },
  scaling: {
    title: "Empowering Brands to Scale",
    description:
      "We help brands redirect resources to fuel innovation and expansion",
    label: "Scaling",
    badge: "Growth Highlight",
  },
} as const;

export interface FaqDataItem {
  id: string;
  question: string;
  answer: string;
  founderName: "Rohit" | "Arjun";
  founderRole: string;
  greeting: string;
  initials: string;
  avatarBg: string;
  linkedin: string;
}

export const FAQ_ITEMS: FaqDataItem[] = [
  {
    id: "faq-1",
    question: "Who's behind KRYPTON?",
    answer:
      "KRYPTON is powered by a passionate team of engineers, designers, and AI strategists in Hyderabad who care deeply about your product's clarity, speed, and commercial success.",
    founderName: "Rohit",
    founderRole: "Co-Founder & CTO",
    greeting: "Hi 👋 Rohit Here",
    initials: "RA",
    avatarBg: "#0067F4",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
  {
    id: "faq-2",
    question: "Do you accept custom requirements?",
    answer:
      "Yes! Every product we ship is architected around your exact business model—from custom Next.js portals and AI copilots to bespoke design systems and CRM/WhatsApp workflows.",
    founderName: "Arjun",
    founderRole: "Head of Design",
    greeting: "Hi 👋 Arjun Here",
    initials: "AK",
    avatarBg: "#151619",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
  {
    id: "faq-3",
    question: "What is your turnaround time?",
    answer:
      "Most flagship websites and MVPs ship in 2 to 4 weeks, with interactive staging previews delivered weekly so you see tangible progress from day three.",
    founderName: "Rohit",
    founderRole: "Co-Founder & CTO",
    greeting: "Hi 👋 Rohit Here",
    initials: "RA",
    avatarBg: "#0067F4",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
  {
    id: "faq-4",
    question: "Do you provide ongoing support?",
    answer:
      "Always. Once we launch, you own 100% of the clean codebase—and our senior team stays available for feature sprints, performance audits, and growth iterations.",
    founderName: "Arjun",
    founderRole: "Head of Design",
    greeting: "Hi 👋 Arjun Here",
    initials: "AK",
    avatarBg: "#151619",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
  {
    id: "faq-5",
    question: "Can you handle branding and marketing too?",
    answer:
      "Yes—from geometric logo systems and Figma UI kits to technical SEO and high-converting campaign landing pages, everything stays cohesive under one roof.",
    founderName: "Rohit",
    founderRole: "Co-Founder & CTO",
    greeting: "Hi 👋 Rohit Here",
    initials: "RA",
    avatarBg: "#0067F4",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
  {
    id: "faq-6",
    question: "What's your pricing?",
    answer:
      "We offer transparent milestone-based pricing tailored to scope—no surprise retainers or hidden agency markups. Reach out on +91 90306 53454 or book a 30-min call for a clear estimate.",
    founderName: "Arjun",
    founderRole: "Head of Design",
    greeting: "Hi 👋 Arjun Here",
    initials: "AK",
    avatarBg: "#151619",
    linkedin: "https://linkedin.com/company/krypton-studio",
  },
];

export const CONVEYOR_SERVICES: string[] = [
  "Web Development",
  "App Development",
  "AI Applications",
  "Data Driven Products",
  "Blockchain Technology",
  "UI/UX",
  "Logo Designing",
  "Rapid Prototyping and MVPs",
  "Digital Marketing & SEO",
  "Cloud & DevOps",
  "Brand Strategy",
  "CRM Automation",
];

export const BUDGET_OPTIONS: string[] = [
  "$1000 - $3000",
  "$3000 - $5000",
  "$5000 - $10000",
  "$10,000 - $30,000",
  "$30,000+",
];

export interface GitHubPlaygroundItem {
  id: string;
  title: string;
  domain: string;
  category: string;
  tagline: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  thumbnailSrc?: string;
  codePreview?: string[];
  techStack: string[];
}

export const GITHUB_PLAYGROUND_ITEMS: GitHubPlaygroundItem[] = [
  {
    id: "krypton",
    title: "KRYPTON Studio",
    domain: "krypton-eight-eta.vercel.app",
    category: "NEXT.JS / DESIGN SYSTEM",
    tagline: "Digital technology & web engineering studio platform",
    description:
      "Full-stack Next.js 15 studio website with custom White, Light Blue & Deep Midnight Navy design system, Lenis smooth scroll, 3D interactive playground, and scannable WhatsApp contact.",
    githubUrl: "https://github.com/RohitAnnaldesh/krypton",
    liveUrl: "https://krypton-eight-eta.vercel.app",
    thumbnailSrc: "/projects/krypton.png",
    techStack: ["Next.js 15", "TypeScript", "Tailwind v4", "Motion", "Lenis"],
  },
  {
    id: "study-timer",
    title: "Study Timer",
    domain: "github.com/RohitAnnaldesh/study-timer",
    category: "PRODUCTIVITY WEB APP",
    tagline: "Focus & distraction-free study timer interface",
    description:
      "Lightweight web application designed to help students and builders eliminate distractions and stay locked into deep-work study sessions.",
    githubUrl: "https://github.com/RohitAnnaldesh/study-timer",
    thumbnailSrc: "/projects/study-timer.png",
    techStack: ["HTML5", "CSS3", "Responsive UI"],
  },
  {
    id: "demo-",
    title: "Demo CLI (userinput.py)",
    domain: "github.com/RohitAnnaldesh/demo-",
    category: "PYTHON / CLI",
    tagline: "Interactive Python user-input & terminal scripting project",
    description:
      "Clean Python CLI exploration project demonstrating interactive terminal input handling and foundational scripting workflows.",
    githubUrl: "https://github.com/RohitAnnaldesh/demo-",
    codePreview: [
      "$ python3 userinput.py",
      "Enter your name: Rohit",
      "Welcome to KRYPTON CLI!",
      "Status: Ready for input...",
    ],
    techStack: ["Python 3", "CLI", "Terminal"],
  },
];

