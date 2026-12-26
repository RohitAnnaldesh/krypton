"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  Globe,
  Search,
  Sparkles,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Typography";
import { Reveal } from "@/components/motion/Reveal";
import {
  COMPLEMENTARY_SERVICES,
  PRIMARY_SERVICE,
  type ServiceCategory,
} from "@/data/site";
import { cn } from "@/lib/utils";

type ArchitectureLens = "speed" | "conversion" | "seo";

const LENS_DATA: Record<
  ArchitectureLens,
  {
    label: string;
    icon: React.ReactNode;
    headline: string;
    points: string[];
    codeHint: string;
  }
> = {
  speed: {
    label: "Performance",
    icon: <Gauge className="h-3.5 w-3.5" />,
    headline: "Engineered for instant first paint on mobile & desktop.",
    points: [
      "Static & App Router rendering with lean JS payloads",
      "Modern AVIF/WebP image optimization & zero layout shift",
      "GPU-smooth transitions with reduced-motion compliance",
    ],
    codeHint: "NEXT.JS 15 · TYPESCRIPT · TAILWIND",
  },
  conversion: {
    label: "Conversion UX",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    headline: "Clear messaging hierarchy that turns visitors into calls.",
    points: [
      "Plain-English positioning customers understand in 3 seconds",
      "Frictionless 1-tap Call, WhatsApp & 30-min booking paths",
      "Intentional mobile layouts built for thumb ergonomics",
    ],
    codeHint: "EDITORIAL UX · ACCESSIBLE WCAG AA",
  },
  seo: {
    label: "Technical SEO",
    icon: <Search className="h-3.5 w-3.5" />,
    headline: "Semantic foundations built for long-term search visibility.",
    points: [
      "Clean HTML landmarks, structured headings & metadata",
      "Fast crawlable routes, sitemaps & OpenGraph readiness",
      "Clean URL strategy for seamless redesign migrations",
    ],
    codeHint: "SEMANTIC HTML · SCHEMA READY",
  },
};

const FILTER_TABS: { key: ServiceCategory; label: string }[] = [
  { key: "all", label: "All Capabilities (7)" },
  { key: "web", label: "Web & Design" },
  { key: "automation", label: "AI & Automation" },
  { key: "growth", label: "SEO & Growth" },
];

/**
 * KRYPTON Services Section — Web Development First Hierarchy
 *
 * Gives Custom Website Development unmistakable flagship prominence with an
 * interactive engineering preview, followed by cleanly filterable complementary
 * capabilities (UI/UX, E-Commerce, Web Apps, AI, CRM, SEO, Digital Growth).
 */
export function ServicesSection() {
  const { openBooking } = useBooking();
  const [lens, setLens] = React.useState<ArchitectureLens>("speed");
  const [filter, setFilter] = React.useState<ServiceCategory>("all");

  const filteredServices =
    filter === "all"
      ? COMPLEMENTARY_SERVICES
      : COMPLEMENTARY_SERVICES.filter((s) => s.category === filter);

  const activeLens = LENS_DATA[lens];

  return (
    <Section id="services" surface="white" spacing="default" borderedBottom className="scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Solutions Tailored for Your Growth"
            title="Web development at the core — surrounded by complete digital capabilities."
            description="We lead with flagship custom web engineering, then connect design systems, AI automation, CRM workflows, and SEO so everything works together."
            align="split"
            className="mb-12"
          />
        </Reveal>

        {/* FLAGSHIP PRIMARY SERVICE — Custom Website Development */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[6px] border border-border-strong bg-canvas">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-accent via-accent-blue to-navy"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative & Deliverables */}
              <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.08em] text-white">
                    <Globe className="h-3 w-3" aria-hidden="true" />
                    <span>{PRIMARY_SERVICE.index} · {PRIMARY_SERVICE.tier}</span>
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink-primary">
                  {PRIMARY_SERVICE.title}
                </h3>
                <p className="type-body-lg mt-4 max-w-[52ch] text-ink-secondary">
                  {PRIMARY_SERVICE.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PRIMARY_SERVICE.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink-primary"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking("Custom Website Development")}
                    className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-navy px-6 text-[14px] font-medium text-white transition-all duration-200 hover:bg-accent cursor-pointer"
                  >
                    <span>Discuss Your Website</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="#work"
                    className="inline-flex h-12 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-5 text-[13.5px] font-medium text-ink-primary transition-colors hover:border-ink-primary"
                  >
                    <span>See Showcase Builds</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                  </a>
                </div>
              </div>

              {/* Right Interactive Engineering Architecture Preview */}
              <div className="relative flex flex-col justify-between border-t border-border bg-navy p-7 text-ink-inverse sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 kr-hairline-grid-dark opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-75"
                />

                <div className="relative">
                  <p className="type-meta text-[11px] text-accent-blue">
                    INTERACTIVE BUILD PILLARS
                  </p>

                  {/* Pill Switcher */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(Object.keys(LENS_DATA) as ArchitectureLens[]).map((key) => {
                      const item = LENS_DATA[key];
                      const active = lens === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setLens(key)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 cursor-pointer",
                            active
                              ? "border-accent bg-accent text-white shadow-[var(--shadow-accent)]"
                              : "border-white/15 bg-white/[0.04] text-ink-inverse-secondary hover:border-white/35 hover:text-white"
                          )}
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Pillar Detail Card */}
                  <div className="mt-6 rounded-[4px] border border-white/12 bg-navy-elevated/90 p-5 sm:p-6">
                    <p className="font-display text-[19px] font-medium leading-snug text-ink-inverse">
                      {activeLens.headline}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {activeLens.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-inverse-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="type-meta text-[10.5px] text-ink-inverse-muted">
                    {activeLens.codeHint}
                  </span>
                  <span className="type-meta text-[10.5px] text-accent-blue">
                    KR-36 SPEC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* COMPLEMENTARY CAPABILITIES — Filterable Editorial Index */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="type-eyebrow text-ink-muted">
                Complementary Studio Capabilities
              </p>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Extend your web platform with design systems, AI automation, and measurable growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-full border border-border bg-canvas p-1">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 cursor-pointer",
                      active
                        ? "bg-navy text-white"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-border">
            {filteredServices.map((service) => (
              <div
                key={service.index}
                className="group grid grid-cols-1 gap-4 border-b border-border py-6 transition-colors duration-200 hover:bg-canvas/70 md:grid-cols-12 md:items-center md:gap-6 md:px-4 md:-mx-4"
              >
                <div className="flex items-center justify-between md:col-span-1">
                  <span className="type-meta font-medium text-ink-muted group-hover:text-accent transition-colors">
                    {service.index}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h4 className="type-card-title text-ink-primary">
                    {service.title}
                  </h4>
                </div>

                <div className="md:col-span-5">
                  <p className="type-body-sm text-ink-secondary">
                    {service.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {service.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[2px] border border-border bg-surface px-2 py-0.5 type-meta text-[10.5px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 md:flex md:justify-end">
                  <button
                    type="button"
                    onClick={() => openBooking(service.title)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-primary transition-colors hover:text-accent cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
