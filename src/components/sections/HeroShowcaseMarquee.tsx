"use client";

import * as React from "react";
import { ArrowUpRight, Bot, Globe, Layers, ShoppingBag, Sparkles } from "lucide-react";

interface MarqueeCardSpec {
  id: string;
  label: string;
  title: string;
  domain: string;
  accentBg: string;
  cardBg: string;
  darkMockup?: boolean;
  icon: React.ReactNode;
  headline: string;
  subline: string;
  tags: string[];
}

const MARQUEE_SHOWCASES: MarqueeCardSpec[] = [
  {
    id: "flagship",
    label: "WEB DEVELOPMENT",
    title: "Flagship B2B Website",
    domain: "krypton.build / enterprise",
    accentBg: "from-[#EFEAFF] via-[#F7F5FF] to-[#EEF3FF]",
    cardBg: "bg-white",
    icon: <Globe className="h-3.5 w-3.5 text-accent" />,
    headline: "Built to convert high-intent visitors into booked calls.",
    subline: "Sub-second Next.js architecture · Clear editorial storytelling",
    tags: ["Next.js", "Conversion UX", "SEO"],
  },
  {
    id: "ecommerce",
    label: "E-COMMERCE",
    title: "Minimal Luxury Storefront",
    domain: "krypton.build / storefront",
    accentBg: "from-[#F7F1E8] via-[#FAF7F2] to-[#F2ECE3]",
    cardBg: "bg-white",
    icon: <ShoppingBag className="h-3.5 w-3.5 text-[#171717]" />,
    headline: "Frictionless product discovery & mobile-first checkout.",
    subline: "Instant filtering · Crisp visual merchandising",
    tags: ["Storefront", "Mobile UX", "Fast Cart"],
  },
  {
    id: "ai-portal",
    label: "AI & AUTOMATION",
    title: "AI Workflow & Lead Portal",
    domain: "krypton.build / ai-engine",
    accentBg: "from-[#E8EEFF] via-[#F1EDFD] to-[#E6ECFF]",
    cardBg: "bg-navy",
    darkMockup: true,
    icon: <Bot className="h-3.5 w-3.5 text-accent-blue" />,
    headline: "Automated enquiry triage, CRM sync & instant alerts.",
    subline: "AI Assistants · WhatsApp & CRM pipeline triggers",
    tags: ["AI Flows", "CRM Sync", "Automation"],
  },
  {
    id: "saas-app",
    label: "WEB APPLICATION",
    title: "Custom SaaS & Client Portal",
    domain: "krypton.build / workspace",
    accentBg: "from-[#ECECF4] via-[#F5F5F9] to-[#EAEAF2]",
    cardBg: "bg-white",
    icon: <Layers className="h-3.5 w-3.5 text-accent" />,
    headline: "Clean operational interfaces users understand immediately.",
    subline: "Strict TypeScript · Modular component architecture",
    tags: ["React", "TypeScript", "API Ready"],
  },
  {
    id: "growth-landing",
    label: "BRAND & GROWTH",
    title: "High-Trust Launch System",
    domain: "krypton.build / launch",
    accentBg: "from-[#EDE8FF] via-[#F5F4FB] to-[#E9F1FF]",
    cardBg: "bg-navy",
    darkMockup: true,
    icon: <Sparkles className="h-3.5 w-3.5 text-accent-blue" />,
    headline: "Editorial brand precision built to stand out instantly.",
    subline: "Design systems · Campaign funnels · Technical SEO",
    tags: ["UI/UX", "Design System", "Growth"],
  },
];

function ShowcasePreviewCard({ item }: { item: MarqueeCardSpec }) {
  return (
    <a
      href="#work"
      className="group relative flex w-[310px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-border bg-gradient-to-br p-4 pb-0 transition-all duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-md)] sm:w-[375px] sm:p-5 sm:pb-0"
      style={{ backgroundImage: undefined }}
    >
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br ${item.accentBg}`}
        aria-hidden="true"
      />

      {/* Card Top Meta */}
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-ink-primary">
          {item.icon}
          <span>{item.label}</span>
        </span>
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white/80 text-ink-muted transition-colors duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      {/* Mini Realistic Browser Window Inside Showcase Card */}
      <div
        className={`flex flex-1 flex-col overflow-hidden rounded-t-[12px] border border-b-0 shadow-[var(--shadow-sm)] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.015] ${
          item.darkMockup
            ? "border-white/15 bg-navy text-ink-inverse"
            : "border-border-strong/80 bg-white text-ink-primary"
        }`}
      >
        {/* Browser Chrome */}
        <div
          className={`flex h-7 items-center justify-between border-b px-3 ${
            item.darkMockup
              ? "border-white/10 bg-white/[0.03]"
              : "border-border bg-canvas/80"
          }`}
        >
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
          </div>
          <span className="font-mono text-[9px] opacity-55">{item.domain}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>

        {/* Browser Body */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <p
              className={`font-display text-[15px] font-medium leading-[1.22] tracking-[-0.02em] sm:text-[16.5px] ${
                item.darkMockup ? "text-ink-inverse" : "text-ink-primary"
              }`}
            >
              {item.headline}
            </p>
            <p
              className={`mt-2 text-[11.5px] leading-relaxed ${
                item.darkMockup ? "text-ink-inverse-secondary" : "text-ink-secondary"
              }`}
            >
              {item.subline}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-3 border-t border-current/10">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-[3px] px-2 py-0.5 font-mono text-[9.5px] ${
                  item.darkMockup
                    ? "bg-white/[0.08] text-accent-blue"
                    : "bg-canvas text-ink-muted border border-border"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}

/**
 * Peeking Live Showcase Marquee at the base of the Hero.
 * Duplicates cards once for seamless GPU-composited horizontal looping,
 * pauses on hover, and falls back to clean scrollable row under reduced motion.
 */
export function HeroShowcaseMarquee() {
  return (
    <div
      aria-label="KRYPTON capability showcase strip"
      className="relative mt-12 w-full overflow-hidden py-2 sm:mt-14"
    >
      {/* Subtle Left & Right Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas to-transparent sm:w-24"
      />

      <div className="kr-marquee-track gap-4 sm:gap-5 px-4">
        {[...MARQUEE_SHOWCASES, ...MARQUEE_SHOWCASES].map((item, idx) => (
          <ShowcasePreviewCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}
