/**
 * KRYPTON Studio — Centralized Content, Contact & Architecture Data
 *
 * Strictly authentic: zero fabricated client names, zero fake revenue stats,
 * zero invented testimonials. Portfolio slots are structured so real earlier
 * projects can be dropped in cleanly at any time.
 */

export const STUDIO_CONTACT = {
  brandName: "KRYPTON",
  tagline: "BUILDING BEYOND LIMITS.",
  elementCode: "Kr · 36",
  phoneRaw: "+919030653454",
  phoneDisplay: "+91 90306 53454",
  phoneHref: "tel:+919030653454",
  whatsappNumber: "919030653454",
  whatsappHref:
    "https://wa.me/919030653454?text=Hi%20KRYPTON%2C%20I%27d%20like%20to%20discuss%20a%20website%20or%20digital%20project.",
  availabilityLabel: "Open for new projects — Book a free discovery call",
  responseCommitment: "Direct senior response · Same-day callback",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Services", href: "#services", index: "01" },
  { label: "Process", href: "#process", index: "02" },
  { label: "Work", href: "#work", index: "03" },
  { label: "Compare", href: "#compare", index: "04" },
  { label: "FAQs", href: "#faq", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

export interface ChallengeItem {
  index: string;
  problemTitle: string;
  problemCopy: string;
  solutionTitle: string;
  solutionCopy: string;
  impactTag: string;
}

export const CHALLENGES: ChallengeItem[] = [
  {
    index: "01",
    problemTitle: "An outdated website quietly costs you enquiries",
    problemCopy:
      "Visitors judge credibility in seconds. Cluttered layouts, generic templates, or unclear messaging make serious buyers leave before they ever call.",
    solutionTitle: "Editorial clarity engineered to convert",
    solutionCopy:
      "We craft calm, authoritative interfaces with unmistakable value propositions and frictionless call-booking paths on every screen.",
    impactTag: "FIRST-IMPRESSION TRUST",
  },
  {
    index: "02",
    problemTitle: "Slow, fragile sites hurt rankings and mobile users",
    problemCopy:
      "Bloated page builders and unoptimized scripts lag on mobile networks, frustrate visitors, and drag down search visibility.",
    solutionTitle: "Modern Next.js & TypeScript performance",
    solutionCopy:
      "Clean semantic code, static & edge-ready rendering, optimized assets, and disciplined Core Web Vitals built in from day one.",
    impactTag: "SUB-SECOND SPEED",
  },
  {
    index: "03",
    problemTitle: "Manual follow-ups and disconnected tools slow growth",
    problemCopy:
      "Leads slip through spreadsheets, contact forms go unanswered, and teams waste hours repeating tasks software should handle.",
    solutionTitle: "Smart CRM & AI-assisted workflows",
    solutionCopy:
      "We connect your website directly to WhatsApp, CRM pipelines, and tailored AI automation so every enquiry is captured and routed instantly.",
    impactTag: "INTELLIGENT AUTOMATION",
  },
  {
    index: "04",
    problemTitle: "Unpredictable freelancers & bloated agency handoffs",
    problemCopy:
      "Long chains of account managers, missed timelines, and disappearing developers leave business owners stuck with half-finished products.",
    solutionTitle: "Direct senior engineering & transparent milestones",
    solutionCopy:
      "You speak directly with the people designing and building your product — clear scope, weekly live previews, and reliable post-launch support.",
    impactTag: "DIRECT ACCOUNTABILITY",
  },
];

export type ServiceCategory = "all" | "web" | "automation" | "growth";

export interface ComplementaryService {
  index: string;
  title: string;
  category: Exclude<ServiceCategory, "all">;
  summary: string;
  deliverables: string[];
}

export const PRIMARY_SERVICE = {
  index: "01",
  tier: "FLAGSHIP CORE CAPABILITY",
  title: "Custom Website Development",
  headline: "Websites built like flagship products — never generic templates.",
  description:
    "Web development is the core of KRYPTON. We architect, design, and engineer fast, conversion-focused websites tailored to your brand positioning — from high-impact company flagships to scalable multi-page platforms.",
  deliverables: [
    "Custom Next.js, React & TypeScript architecture",
    "Bespoke editorial UI & mobile-first ergonomics",
    "Technical SEO, structured schema & clean metadata",
    "Instant call, WhatsApp & booking conversion flows",
    "Core Web Vitals speed & accessibility optimization",
    "Clean handoff, analytics readiness & ongoing care",
  ],
} as const;

export const COMPLEMENTARY_SERVICES: ComplementaryService[] = [
  {
    index: "02",
    title: "UI/UX Design & Design Systems",
    category: "web",
    summary:
      "Clear user journeys, wireframes, interactive prototypes, and reusable design systems that make complex businesses effortless to understand.",
    deliverables: ["Information Architecture", "Design Tokens", "Interactive Prototypes"],
  },
  {
    index: "03",
    title: "E-Commerce Development",
    category: "web",
    summary:
      "High-speed digital storefronts engineered for smooth product discovery, confident checkout flows, and effortless catalog management.",
    deliverables: ["Custom Storefronts", "Checkout Optimization", "Inventory Sync"],
  },
  {
    index: "04",
    title: "Custom Web Applications",
    category: "web",
    summary:
      "Client portals, SaaS platforms, booking engines, and internal operational tools engineered with strict TypeScript reliability.",
    deliverables: ["SaaS & Portals", "API Integrations", "Role-Based Dashboards"],
  },
  {
    index: "05",
    title: "AI-Powered Solutions & Automation",
    category: "automation",
    summary:
      "Practical AI assistants, lead-qualification flows, document workflows, and smart automations that save hours without unnecessary complexity.",
    deliverables: ["AI Assistants", "Workflow Pipelines", "Lead Qualification"],
  },
  {
    index: "06",
    title: "CRM & Marketing Automation",
    category: "automation",
    summary:
      "Connect forms, WhatsApp enquiries, email follow-ups, and CRM pipelines so every website visitor turns into an organized opportunity.",
    deliverables: ["CRM Setup", "Automated Follow-ups", "WhatsApp Routing"],
  },
  {
    index: "07",
    title: "Search Engine Optimization (SEO)",
    category: "growth",
    summary:
      "Technical site structure, semantic markup, page speed, and search-intent landing architecture built to earn durable organic visibility.",
    deliverables: ["Technical SEO", "On-Page Structure", "Performance Audits"],
  },
  {
    index: "08",
    title: "Digital Marketing & Growth",
    category: "growth",
    summary:
      "Conversion-focused landing pages, campaign funnels, and analytics tracking that turn traffic into qualified calls and enquiries.",
    deliverables: ["Conversion Funnels", "Landing Systems", "Analytics Tracking"],
  },
];

export interface ProcessStep {
  step: string;
  shortTitle: string;
  title: string;
  description: string;
  outcome: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "Step 1",
    shortTitle: "Discovery Call",
    title: "Share Your Vision in a Quick Call",
    description:
      "Call us directly or book a 30-minute discovery call. Tell us about your business, goals, and customers — no technical jargon required.",
    outcome: "Clear understanding of goals, audience & timeline",
  },
  {
    step: "Step 2",
    shortTitle: "Plan & Prototype",
    title: "Review a Clear Plan & Visual Direction",
    description:
      "We map out your site structure, scope, milestones, and interactive visual direction. You review and approve every detail before engineering begins.",
    outcome: "Approved architecture, transparent scope & fixed roadmap",
  },
  {
    step: "Step 3",
    shortTitle: "Build & Launch",
    title: "Watch Your Product Come to Life",
    description:
      "We engineer, test across desktop and mobile, optimize speed and SEO, and launch cleanly — keeping you updated with live preview links throughout.",
    outcome: "Fast, responsive, launch-ready website with ongoing support",
  },
];

export interface ShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: string;
  archetype: string;
  summary: string;
  highlights: string[];
  stack: string[];
  theme: "navy" | "alabaster" | "violet" | "slate" | "cobalt";
  statusLabel: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "flagship-corporate",
    index: "01",
    title: "Flagship B2B Company Platform",
    category: "Custom Website Development",
    archetype: "STUDIO SHOWCASE · WEB ARCHITECTURE",
    summary:
      "Editorial multi-section company website engineered to explain complex services clearly and route high-intent buyers straight to a discovery call.",
    highlights: [
      "Asymmetric editorial layouts with sub-second static prerendering",
      "Direct 1-click call, WhatsApp & consultation booking architecture",
      "Responsive 12-column grid tailored cleanly for desktop, tablet & mobile",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    theme: "navy",
    statusLabel: "Capability Showcase",
  },
  {
    id: "modern-commerce",
    index: "02",
    title: "Minimal Luxury E-Commerce Experience",
    category: "E-Commerce & UI/UX",
    archetype: "STUDIO SHOWCASE · COMMERCE UX",
    summary:
      "Fast, distraction-free product catalog and storefront architecture focused on visual clarity, tactile filtering, and frictionless mobile checkout.",
    highlights: [
      "Instant category filtering & editorial product detail presentation",
      "Streamlined cart drawer designed for high mobile conversion",
      "Optimized image pipeline with zero layout shift",
    ],
    stack: ["Next.js", "Commerce API", "Design System", "SEO"],
    theme: "alabaster",
    statusLabel: "Capability Showcase",
  },
  {
    id: "ai-operations",
    index: "03",
    title: "AI Lead Qualification & Workflow Portal",
    category: "AI Solutions & Web App",
    archetype: "STUDIO SHOWCASE · INTELLIGENT AUTOMATION",
    summary:
      "Custom web application combining smart enquiry triage, automated CRM routing, and live status visibility for growing service teams.",
    highlights: [
      "Automated lead capture connected directly to CRM & WhatsApp alerts",
      "Clean operational dashboard with zero visual clutter",
      "Role-aware workflows engineered for reliability and speed",
    ],
    stack: ["React", "TypeScript", "AI Workflows", "CRM Sync"],
    theme: "violet",
    statusLabel: "Capability Showcase",
  },
  {
    id: "saas-product-site",
    index: "04",
    title: "Interactive SaaS Launch & Product Site",
    category: "Web App & Growth",
    archetype: "STUDIO SHOWCASE · PRODUCT LAUNCH",
    summary:
      "High-trust product showcase featuring interactive feature walkthroughs, transparent plan comparison, and SEO-structured documentation.",
    highlights: [
      "Interactive live UI previews that demonstrate product value instantly",
      "Balanced motion choreography with full reduced-motion support",
      "Technical SEO & analytics events wired for growth campaigns",
    ],
    stack: ["Next.js App Router", "Interactive UI", "Technical SEO"],
    theme: "cobalt",
    statusLabel: "Capability Showcase",
  },
];

export interface ComparisonRow {
  criterion: string;
  krypton: string;
  inHouse: string;
  typicalAgency: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Communication",
    krypton: "Direct access to senior design & dev leads — call anytime",
    inHouse: "Requires hiring, onboarding & daily management",
    typicalAgency: "Filtered through account managers & slow tickets",
  },
  {
    criterion: "Design Quality",
    krypton: "Custom art-directed Minimal Luxury tailored to your brand",
    inHouse: "Depends on hiring separate designer + engineer",
    typicalAgency: "Often recycled templates with minor color swaps",
  },
  {
    criterion: "Speed & Tech Stack",
    krypton: "Modern Next.js, TypeScript & fast Core Web Vitals",
    inHouse: "Slow ramp-up while team aligns on architecture",
    typicalAgency: "Heavy builders or bloated plugins that slow down",
  },
  {
    criterion: "Scope & Flexibility",
    krypton: "Clear milestones — web, UI/UX, AI & growth under one roof",
    inHouse: "Fixed salaries & overhead even between launches",
    typicalAgency: "Rigid retainers and surprise change-order fees",
  },
  {
    criterion: "After Launch",
    krypton: "Smooth handoff, clean code & reliable ongoing support",
    inHouse: "Dependent on individual employee retention",
    typicalAgency: "Support often ends the moment final invoice clears",
  },
];

export const ENGINEERING_STANDARDS = [
  {
    code: "01",
    title: "Built for Real Speed",
    detail:
      "Static prerendering, lean bundles, and modern Next.js architecture so pages open effortlessly on every device.",
  },
  {
    code: "02",
    title: "Designed for Clarity",
    detail:
      "A first-time visitor understands your offering within seconds and always has a clear, effortless path to call or enquire.",
  },
  {
    code: "03",
    title: "Engineered to Scale",
    detail:
      "Reusable design tokens, strict TypeScript, semantic HTML, and modular architecture ready to grow with your business.",
  },
  {
    code: "04",
    title: "Direct Studio Access",
    detail:
      "No layers of bureaucracy — reach KRYPTON directly at +91 90306 53454 or book a focused 30-minute discovery call.",
  },
] as const;

export const CAPABILITY_TICKER = [
  "Custom Website Development",
  "UI/UX Design Systems",
  "E-Commerce Storefronts",
  "Web Applications",
  "AI Solutions & Automation",
  "CRM & WhatsApp Workflows",
  "Technical SEO",
  "Digital Growth Systems",
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I start a project with KRYPTON?",
    answer:
      "Just call us directly at +91 90306 53454, message us on WhatsApp, or click 'Book a Call' to pick a convenient time. We start with a relaxed, no-obligation 30-minute discovery conversation to understand your business and goals.",
  },
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We partner with ambitious startups, growing small and medium-sized businesses, and established companies that want a serious, modern digital presence — not a generic template website.",
  },
  {
    question: "How long does it take to design and build a custom website?",
    answer:
      "Timelines depend on scope and complexity. A focused company flagship website typically moves from discovery to launch in a few weeks, while custom web applications, e-commerce stores, or AI-integrated platforms follow clear phase-by-phase milestones agreed upfront.",
  },
  {
    question: "Can you redesign our existing website and improve our Google rankings?",
    answer:
      "Yes. We rebuild outdated sites onto modern, fast architecture while preserving URL structure, improving technical SEO, tightening mobile usability, and clarifying conversion flows so more visitors turn into calls and leads.",
  },
  {
    question: "Do you also handle AI automation, CRM setup, and digital growth?",
    answer:
      "Yes. While custom web development is our flagship focus, we also connect websites to CRM pipelines, WhatsApp enquiry routing, AI-assisted workflows, technical SEO, and conversion-focused landing funnels.",
  },
  {
    question: "What happens after our website launches?",
    answer:
      "You receive clean, maintainable code and full ownership of your site. We remain available for ongoing updates, new features, performance monitoring, and growth improvements whenever your business evolves.",
  },
];
