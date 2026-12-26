"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Globe,
  Layers,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Typography";
import { Reveal } from "@/components/motion/Reveal";
import { SHOWCASE_ITEMS, type ShowcaseItem } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";

function ShowcaseArtwork({ theme }: { theme: ShowcaseItem["theme"] }) {
  if (theme === "navy") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EFEAFF] via-[#F7F6FC] to-[#E8F0FF] p-5 sm:p-7">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col overflow-hidden rounded-[12px] border border-navy bg-navy text-ink-inverse shadow-[var(--shadow-md)]">
          <div className="flex h-8 items-center justify-between border-b border-white/10 px-3.5">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <span className="font-mono text-[9.5px] text-ink-inverse-muted">
              b2b-flagship.app
            </span>
            <Globe className="h-3 w-3 text-accent-blue" />
          </div>
          <div className="relative flex flex-1 flex-col justify-between p-5 kr-hairline-grid-dark">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-80" />
            <div className="relative">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[9px] text-accent-blue">
                ENTERPRISE WEB ARCHITECTURE
              </span>
              <p className="mt-3 font-display text-[18px] font-medium leading-[1.15] text-white sm:text-[21px]">
                Editorial authority that turns complex B2B offers into booked calls.
              </p>
            </div>
            <div className="relative mt-5 grid grid-cols-3 gap-2">
              {["Fast SSR", "Clean UX", "1-Tap Call"].map((chip) => (
                <div
                  key={chip}
                  className="rounded-[4px] border border-white/10 bg-white/[0.05] px-2.5 py-2 text-center font-mono text-[9.5px] text-ink-inverse-secondary"
                >
                  {chip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "alabaster") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F6F0E6] via-[#FAF7F2] to-[#EFE7DB] p-5 sm:p-7">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col overflow-hidden rounded-[12px] border border-border-strong bg-white shadow-[var(--shadow-md)]">
          <div className="flex h-8 items-center justify-between border-b border-border bg-canvas px-3.5">
            <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-ink-primary">
              ATELIER
            </span>
            <div className="flex items-center gap-3 text-[10px] text-ink-muted">
              <span>Catalog</span>
              <span>Editorial</span>
              <ShoppingBag className="h-3 w-3 text-ink-primary" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-12 gap-3 p-4">
            <div className="col-span-7 flex flex-col justify-between rounded-[6px] bg-surface-subtle p-4">
              <div>
                <span className="font-mono text-[9px] text-ink-muted">NEW COLLECTION</span>
                <p className="mt-1.5 font-display text-[17px] font-medium leading-tight text-ink-primary">
                  Tactile storefront built for mobile speed.
                </p>
              </div>
              <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-navy px-3 py-1 text-[10px] font-medium text-white">
                Shop Look <ArrowRight className="h-2.5 w-2.5" />
              </span>
            </div>
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="flex-1 rounded-[6px] border border-border bg-canvas p-2.5">
                <span className="block h-10 rounded-[4px] bg-surface-muted" />
                <p className="mt-2 text-[10px] font-medium text-ink-primary">Instant Filter</p>
              </div>
              <div className="flex-1 rounded-[6px] border border-border bg-canvas p-2.5">
                <span className="block h-10 rounded-[4px] bg-accent-soft" />
                <p className="mt-2 text-[10px] font-medium text-ink-primary">1-Step Cart</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "violet") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#ECE6FF] via-[#F4F1FF] to-[#E6EEFF] p-5 sm:p-7">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col overflow-hidden rounded-[12px] border border-border-strong bg-white shadow-[var(--shadow-md)]">
          <div className="flex h-8 items-center justify-between border-b border-border bg-canvas px-3.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-medium text-accent">
              <Bot className="h-3 w-3" /> AI WORKFLOW ENGINE
            </span>
            <span className="rounded-full bg-success-bg px-2 py-0.5 font-mono text-[9px] text-success">
              ACTIVE
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div className="space-y-2.5">
              {[
                { step: "INBOUND", text: "New website enquiry captured & scored", accent: true },
                { step: "CRM SYNC", text: "Contact profile + project brief logged", accent: false },
                { step: "ALERT", text: "Instant WhatsApp summary routed to lead", accent: true },
              ].map((row) => (
                <div
                  key={row.step}
                  className="flex items-center justify-between gap-2 rounded-[6px] border border-border bg-canvas px-3 py-2"
                >
                  <span className="text-[11.5px] text-ink-primary">{row.text}</span>
                  <span
                    className={`shrink-0 rounded-[3px] px-1.5 py-0.5 font-mono text-[8.5px] font-medium ${
                      row.accent
                        ? "bg-accent-soft text-accent"
                        : "bg-surface-muted text-ink-muted"
                    }`}
                  >
                    {row.step}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 font-mono text-[9.5px] text-ink-muted">
              <span>ZERO MANUAL FOLLOW-UP GAPS</span>
              <Sparkles className="h-3 w-3 text-accent" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E7EEFF] via-[#F2F5FF] to-[#EDE9FF] p-5 sm:p-7">
      <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col overflow-hidden rounded-[12px] border border-border-strong bg-white shadow-[var(--shadow-md)]">
        <div className="flex h-8 items-center justify-between border-b border-border bg-canvas px-3.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-ink-primary">
            <Layers className="h-3 w-3 text-accent" /> SAAS LAUNCH PLATFORM
          </span>
          <span className="font-mono text-[9px] text-ink-muted">TS · NEXT.JS</span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <p className="font-display text-[17px] font-medium leading-tight text-ink-primary">
              Interactive product storytelling &amp; high-trust documentation.
            </p>
            <p className="mt-1.5 text-[11.5px] text-ink-secondary">
              Modular feature tours, crisp pricing clarity, and technical SEO structure.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-[6px] border border-navy bg-navy p-3 text-white">
              <p className="font-mono text-[9px] text-accent-blue">ARCHITECTURE</p>
              <p className="mt-1 text-[11.5px] font-medium">Tokenized UI</p>
            </div>
            <div className="rounded-[6px] border border-border bg-canvas p-3">
              <p className="font-mono text-[9px] text-ink-muted">GROWTH</p>
              <p className="mt-1 text-[11.5px] font-medium text-ink-primary">SEO + Funnels</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Selected Work & Capability Showcases
 *
 * Tactile rounded gallery frames inspired by top modern agencies, paired with
 * an interactive detail drawer so visitors can inspect architecture highlights
 * and immediately request a similar build.
 */
export function ShowcaseSection() {
  const { openBooking } = useBooking();
  const [selected, setSelected] = React.useState<ShowcaseItem | null>(null);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <Section id="work" surface="white" spacing="default" borderedBottom className="scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Selected Capabilities & Showcases"
            title="Craft you can inspect before we ever write a line together."
            description="Explore the four core digital product archetypes KRYPTON engineers. Click any build to inspect its architecture, stack, and conversion focus."
            align="split"
            className="mb-12"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SHOWCASE_ITEMS.map((item) => (
            <Reveal key={item.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-canvas transition-all duration-300 ease-[var(--ease-editorial)] hover:border-border-strong hover:shadow-[var(--shadow-md)]">
                {/* Clickable Artwork Frame */}
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`Inspect ${item.title} showcase details`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-border text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]">
                    <ShowcaseArtwork theme={item.theme} />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full border border-border bg-white/90 px-3 py-1 font-mono text-[10px] font-medium text-ink-primary backdrop-blur-xs">
                    {item.index} · {item.statusLabel.toUpperCase()}
                  </span>
                </button>

                {/* Bottom Interactive Pill Rail */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="type-eyebrow text-accent">{item.category}</p>
                    <h3 className="mt-1.5 font-display text-[21px] font-medium tracking-[-0.02em] text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="type-body-sm mt-2 text-ink-secondary">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[3px] border border-border bg-surface px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-all duration-200 group-hover:bg-accent cursor-pointer"
                      aria-label={`Open ${item.title} breakdown`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Interactive Showcase Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[65] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="showcase-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-navy/55 backdrop-blur-xs"
            />
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.editorial }}
              className="relative z-10 max-h-[90dvh] w-full max-w-[600px] overflow-y-auto rounded-[10px] border border-border-strong bg-canvas shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
                <div>
                  <p className="type-meta text-[10.5px] text-accent">
                    {selected.archetype}
                  </p>
                  <h3
                    id="showcase-modal-title"
                    className="mt-0.5 font-display text-[19px] font-medium text-ink-primary"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close showcase details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-canvas text-ink-secondary hover:border-ink-primary hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="aspect-[16/9] overflow-hidden rounded-[8px] border border-border">
                  <ShowcaseArtwork theme={selected.theme} />
                </div>

                <p className="type-body text-ink-secondary">{selected.summary}</p>

                <div>
                  <p className="type-eyebrow mb-3 text-ink-muted">
                    Engineering &amp; UX Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-[14px] text-ink-primary"
                      >
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[3px] border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const topic = selected.category;
                      setSelected(null);
                      openBooking(topic);
                    }}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-accent cursor-pointer"
                  >
                    <span>Build Something Similar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}
