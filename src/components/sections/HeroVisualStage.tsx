"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Code2, Layers, Sparkles } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type PreviewLens = "web" | "system";

/**
 * KRYPTON Hero Visual Composition
 *
 * Art-directed three-layer architectural interface stage:
 * 1. Subtle deep-navy blueprint backdrop plate creating measured depth.
 * 2. Primary desktop browser composition presenting an original editorial
 *    web interface with interactive lens switching (Web Experience vs. Design Architecture).
 * 3. Layered responsive mobile viewport frame + engineering discipline tag.
 *
 * Zero fake dashboards, zero invented client stats, zero stock clichés.
 */
export function HeroVisualStage() {
  const [lens, setLens] = React.useState<PreviewLens>("web");
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
      {/* Subtle Spectral Atmosphere (restrained glow behind visual stage only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(52% 48% at 62% 38%, rgba(118, 85, 232, 0.13) 0%, rgba(123, 157, 255, 0.08) 46%, transparent 78%)",
        }}
      />

      {/* Stage Grid Wrapper */}
      <div className="relative pb-10 sm:pb-12 lg:pl-4">
        {/* Layer 1: Architectural Offset Backing Frame (subtle geometric anchor) */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, x: 14, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{
            duration: MOTION_DURATION.image,
            delay: 0.18,
            ease: MOTION_EASE.editorial,
          }}
          className="pointer-events-none absolute right-0 top-3 hidden h-[80%] w-[86%] rounded-[4px] border border-border-strong/70 bg-surface-subtle/80 sm:block"
        />

        {/* Top-right Engineering Discipline Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: MOTION_DURATION.medium,
            delay: 0.34,
            ease: MOTION_EASE.editorial,
          }}
          className="relative z-20 mb-3 flex items-center justify-between gap-3 sm:mb-4"
        >
          <div className="inline-flex items-center gap-1 rounded-[4px] border border-border bg-surface p-1 shadow-[var(--shadow-xs)]">
            <button
              type="button"
              onClick={() => setLens("web")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 type-meta text-[11px] transition-colors duration-200 cursor-pointer",
                lens === "web"
                  ? "bg-navy text-ink-inverse"
                  : "text-ink-muted hover:text-ink-primary"
              )}
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>WEB INTERFACE</span>
            </button>
            <button
              type="button"
              onClick={() => setLens("system")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 type-meta text-[11px] transition-colors duration-200 cursor-pointer",
                lens === "system"
                  ? "bg-navy text-ink-inverse"
                  : "text-ink-muted hover:text-ink-primary"
              )}
            >
              <Code2 className="h-3 w-3" aria-hidden="true" />
              <span>ARCHITECTURE</span>
            </button>
          </div>

          <span className="hidden type-meta text-[11px] text-ink-muted sm:inline">
            KR-36 · STUDIO CRAFT
          </span>
        </motion.div>

        {/* Layer 2: Primary Desktop Browser Composition */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: MOTION_DURATION.image,
            delay: 0.14,
            ease: MOTION_EASE.editorial,
          }}
          className="group relative z-10 overflow-hidden rounded-[4px] border border-border-strong bg-surface shadow-[var(--shadow-md)] transition-all duration-300 ease-[var(--ease-editorial)] hover:border-ink-primary/30"
        >
          {/* Minimal Browser Chrome */}
          <div className="flex h-10 items-center justify-between border-b border-border bg-canvas px-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
            </div>

            <div className="flex items-center gap-2 rounded-[2px] border border-border bg-surface px-3 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="type-meta text-[10.5px] text-ink-muted">
                {lens === "web" ? "krypton.studio / flagship-web" : "krypton.studio / design-tokens"}
              </span>
            </div>

            <span className="type-meta hidden text-[10.5px] text-ink-subtle sm:inline">
              1440px
            </span>
          </div>

          {/* Browser Canvas Content */}
          <div className="relative bg-canvas p-5 sm:p-7">
            {lens === "web" ? (
              <div className="space-y-5">
                {/* Inner Editorial Site Header */}
                <div className="flex items-center justify-between border-b border-border pb-3.5">
                  <KryptonLogo variant="mark" tone="dark" size="sm" />
                  <div className="flex items-center gap-4">
                    <span className="h-1.5 w-8 rounded-full bg-ink-primary/20" />
                    <span className="h-1.5 w-10 rounded-full bg-ink-primary/15" />
                    <span className="h-1.5 w-8 rounded-full bg-ink-primary/15" />
                    <span className="rounded-[2px] bg-accent px-2.5 py-1 font-mono text-[9.5px] tracking-wider text-white">
                      LAUNCH
                    </span>
                  </div>
                </div>

                {/* Inner Editorial Split Hero Preview */}
                <div className="grid grid-cols-12 gap-4 sm:gap-5">
                  <div className="col-span-7 flex flex-col justify-between py-1">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.14em] text-accent uppercase">
                        <span className="h-px w-3 bg-accent" />
                        Editorial Web Flagship
                      </span>
                      <p className="mt-2.5 font-display text-[19px] font-medium leading-[1.12] tracking-[-0.03em] text-ink-primary sm:text-[23px]">
                        Precision interfaces designed to earn trust on first glance.
                      </p>
                      <p className="mt-2.5 text-[11.5px] leading-relaxed text-ink-secondary">
                        Structured typography, clean visual rhythm, and responsive speed built from first principles.
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1 rounded-[3px] bg-navy px-3 py-1.5 text-[10.5px] font-medium text-ink-inverse">
                        Explore Build
                        <ArrowUpRight className="h-3 w-3 text-accent-blue" />
                      </span>
                      <span className="rounded-[3px] border border-border-strong bg-surface px-3 py-1.5 text-[10.5px] font-medium text-ink-primary">
                        System Spec
                      </span>
                    </div>
                  </div>

                  {/* Inner Art-Directed Deep Navy Visual Frame */}
                  <div className="relative col-span-5 overflow-hidden rounded-[3px] border border-navy bg-navy p-3.5 text-ink-inverse kr-hairline-grid-dark">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-90"
                    />
                    <div className="relative flex h-full min-h-[152px] flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-widest text-ink-inverse-muted">
                          GRID · 12
                        </span>
                        <Sparkles className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
                      </div>

                      {/* Geometric Spectral Wave SVG */}
                      <svg
                        viewBox="0 0 180 86"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="my-2 w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 68C36 68 48 18 88 22C122 25 138 56 176 14"
                          stroke="url(#krHeroPrism)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M4 76C42 76 58 38 98 40C132 42 146 66 176 30"
                          stroke="rgba(123, 157, 255, 0.35)"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                        <circle cx="88" cy="22" r="3.5" fill="#7655E8" />
                        <circle cx="88" cy="22" r="7.5" stroke="#7655E8" strokeOpacity="0.35" />
                        <circle cx="176" cy="14" r="2.5" fill="#7B9DFF" />
                        <defs>
                          <linearGradient
                            id="krHeroPrism"
                            x1="4"
                            y1="68"
                            x2="176"
                            y2="14"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#7655E8" />
                            <stop offset="0.6" stopColor="#7B9DFF" />
                            <stop offset="1" stopColor="#F8F8F5" />
                          </linearGradient>
                        </defs>
                      </svg>

                      <div className="flex items-center justify-between border-t border-white/10 pt-2">
                        <span className="font-mono text-[9px] text-ink-inverse-secondary">
                          SUB-SECOND LCP
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Inner Architectural Section Strip */}
                <div className="grid grid-cols-3 gap-2.5 border-t border-border pt-4">
                  {[
                    { code: "01", title: "Web Engineering", tag: "Next.js · TS" },
                    { code: "02", title: "Design Systems", tag: "Tokenized UI" },
                    { code: "03", title: "AI Automation", tag: "Smart Flows" },
                  ].map((pillar) => (
                    <div
                      key={pillar.code}
                      className="rounded-[2px] border border-border bg-surface p-2.5 transition-colors duration-200 hover:border-border-strong"
                    >
                      <span className="font-mono text-[9.5px] text-accent">
                        {pillar.code}
                      </span>
                      <p className="mt-1 text-[11px] font-medium text-ink-primary">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] text-ink-muted">
                        {pillar.tag}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Second Interactive Lens: Architectural Code & Token Discipline */
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="type-meta text-[11px] text-ink-primary">
                    SYSTEM TOKENS &amp; FRONTEND ARCHITECTURE
                  </span>
                  <span className="rounded-[2px] bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                    STRICT TS
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-3.5">
                  <div className="col-span-7 rounded-[3px] border border-navy bg-navy p-4 font-mono text-[11px] leading-[1.7] text-ink-inverse-secondary">
                    <p className="text-ink-inverse-muted">{"// krypton.architecture.ts"}</p>
                    <p className="mt-1">
                      <span className="text-accent-blue">export const</span>{" "}
                      <span className="text-ink-inverse">studioStack</span> = {"{"}
                    </p>
                    <p className="pl-3">
                      rendering: <span className="text-[#B8A4FF]">&quot;App Router SSR&quot;</span>,
                    </p>
                    <p className="pl-3">
                      styling: <span className="text-[#B8A4FF]">&quot;Design Tokens&quot;</span>,
                    </p>
                    <p className="pl-3">
                      motion: <span className="text-[#B8A4FF]">&quot;Reduced-Safe&quot;</span>,
                    </p>
                    <p className="pl-3">
                      accessibility: <span className="text-[#B8A4FF]">&quot;WCAG AA&quot;</span>,
                    </p>
                    <p>{"};"}</p>
                  </div>

                  <div className="col-span-5 flex flex-col justify-between gap-2.5">
                    <div className="rounded-[3px] border border-border bg-surface p-3">
                      <span className="font-mono text-[9.5px] text-ink-muted">PALETTE RATIO</span>
                      <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-[1px] border border-border">
                        <span className="w-[62%] bg-canvas" />
                        <span className="w-[22%] bg-navy" />
                        <span className="w-[10%] bg-accent" />
                        <span className="w-[6%] bg-accent-blue" />
                      </div>
                      <p className="mt-1.5 font-mono text-[9.5px] text-ink-secondary">
                        Light luxury dominant
                      </p>
                    </div>

                    <div className="rounded-[3px] border border-border bg-surface p-3">
                      <span className="font-mono text-[9.5px] text-ink-muted">TYPOGRAPHY</span>
                      <p className="mt-1 font-display text-[15px] font-medium tracking-[-0.02em] text-ink-primary">
                        Aa Space Grotesk
                      </p>
                      <p className="font-sans text-[11px] text-ink-secondary">
                        Inter · Balanced Measure
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-ink-secondary">
                  <span>Modular components · Semantic HTML</span>
                  <span className="font-mono text-[10px] text-accent">ZERO BLOAT</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Layer 3: Layered Responsive Mobile Viewport Frame (bottom-left precision overlap) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24, x: -8 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{
            duration: MOTION_DURATION.image,
            delay: 0.3,
            ease: MOTION_EASE.editorial,
          }}
          className="relative z-20 -mt-7 ml-3 w-[235px] overflow-hidden rounded-[4px] border border-white/15 bg-navy p-4 text-ink-inverse shadow-[var(--shadow-md)] transition-transform duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1 sm:-mt-10 sm:ml-6 sm:w-[258px]"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" aria-hidden="true" />
              <span className="font-mono text-[9.5px] tracking-[0.12em] text-ink-inverse-secondary">
                MOBILE ADAPTIVE
              </span>
            </div>
            <span className="font-mono text-[9.5px] text-ink-inverse-muted">390px</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-[13.5px] font-medium leading-snug text-ink-inverse">
                Intentional across every screen.
              </p>
              <p className="mt-1 text-[11px] text-ink-inverse-secondary">
                Desktop, tablet &amp; touch ergonomics.
              </p>
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-accent text-white">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
