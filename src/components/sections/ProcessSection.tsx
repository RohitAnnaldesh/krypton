"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Phone,
  Rocket,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Typography";
import { Reveal } from "@/components/motion/Reveal";
import { PROCESS_STEPS, STUDIO_CONTACT } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive 3-Step Working Process ("How to Get Started with KRYPTON")
 *
 * Left column renders a live, responsive interactive visual card that morphs
 * cleanly as the visitor clicks or tabs through Step 1, Step 2, and Step 3 —
 * making the journey from first call to launched website completely transparent.
 */
export function ProcessSection() {
  const { openBooking } = useBooking();
  const [activeStep, setActiveStep] = React.useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <Section id="process" surface="canvas" spacing="default" borderedBottom className="scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="How We Work"
            title="Simple, transparent progress — from first call to live launch."
            description="No confusing agency jargon, no disappearing freelancers. Three clear stages so you always know what is happening next."
            align="center"
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Live Interactive Visual Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[20px] border border-border-strong bg-gradient-to-br from-[#EFEAFF] via-[#F7F6FC] to-[#EBF2FF] p-5 sm:p-8 shadow-[var(--shadow-sm)]">
              <div className="min-h-[340px] sm:min-h-[360px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {activeStep === 0 && (
                    <motion.div
                      key="step-0"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                      className="space-y-4"
                    >
                      <div className="rounded-[12px] border border-border bg-white p-5 shadow-[var(--shadow-sm)]">
                        <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
                              <Phone className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[14px] font-medium text-ink-primary">
                                30-Min Discovery Call
                              </p>
                              <p className="text-[11.5px] text-ink-muted">
                                Direct line · {STUDIO_CONTACT.phoneDisplay}
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full bg-success-bg px-2.5 py-0.5 text-[11px] font-medium text-success">
                            Free
                          </span>
                        </div>

                        <div className="mt-4 space-y-2.5">
                          {[
                            "Understand your business & target customers",
                            "Review existing website or fresh project goals",
                            "Recommend the cleanest, fastest tech approach",
                          ].map((line) => (
                            <div
                              key={line}
                              className="flex items-center gap-2.5 rounded-[8px] bg-canvas px-3.5 py-2.5 text-[13px] text-ink-primary"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-full bg-navy px-4 py-2.5 text-[12.5px] text-white shadow-[var(--shadow-sm)]">
                        <span className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-accent-blue" />
                          <span>No obligation — just clear advice.</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => openBooking()}
                          className="font-medium text-accent-blue hover:underline cursor-pointer"
                        >
                          Book now →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                      className="space-y-3.5"
                    >
                      <div className="rounded-[12px] border border-border bg-white p-5 shadow-[var(--shadow-sm)]">
                        <div className="flex items-center justify-between">
                          <p className="font-display text-[15px] font-medium text-ink-primary">
                            Project Blueprint &amp; Scope
                          </p>
                          <div className="flex -space-x-1.5">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy font-mono text-[9px] font-medium text-white ring-2 ring-white">
                              KR
                            </span>
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent font-mono text-[9px] font-medium text-white ring-2 ring-white">
                              YOU
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          {[
                            { label: "Page structure & messaging mapped", done: true },
                            { label: "Visual design system & interactive prototype", done: true },
                            { label: "Transparent timeline & milestone approval", badge: "Approved" },
                          ].map((row) => (
                            <div
                              key={row.label}
                              className="flex items-center justify-between gap-2 rounded-[8px] bg-canvas px-3 py-2 text-[12.5px] text-ink-primary"
                            >
                              <span className="flex items-center gap-2">
                                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white">
                                  <Check className="h-2.5 w-2.5" />
                                </span>
                                <span>{row.label}</span>
                              </span>
                              {row.badge && (
                                <span className="rounded-full bg-success-bg px-2 py-0.5 text-[10.5px] font-medium text-success">
                                  {row.badge}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[12px] border border-border bg-white p-4 shadow-[var(--shadow-sm)]">
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="font-medium text-ink-primary">Delivery Roadmap</span>
                          <span className="font-mono text-[10.5px] text-ink-muted">3 PHASES</span>
                        </div>
                        <div className="mt-3 space-y-2.5">
                          {[
                            { name: "Design", left: "0%", width: "36%", color: "bg-accent" },
                            { name: "Build", left: "30%", width: "44%", color: "bg-accent-blue" },
                            { name: "Launch", left: "70%", width: "30%", color: "bg-navy" },
                          ].map((bar) => (
                            <div key={bar.name} className="grid grid-cols-12 items-center gap-2">
                              <span className="col-span-3 text-[11.5px] text-ink-secondary">
                                {bar.name}
                              </span>
                              <div className="relative col-span-9 h-2.5 overflow-hidden rounded-full bg-surface-muted">
                                <div
                                  className={`absolute inset-y-0 rounded-full ${bar.color}`}
                                  style={{ left: bar.left, width: bar.width }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                      className="space-y-4"
                    >
                      <div className="rounded-[12px] border border-navy bg-navy p-5 text-ink-inverse shadow-[var(--shadow-md)]">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                              <Rocket className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[14px] font-medium text-white">
                                Pre-Launch Engineering QA
                              </p>
                              <p className="font-mono text-[10.5px] text-accent-blue">
                                PRODUCTION READY
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300">
                            PASSED
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          {[
                            { label: "Responsive QA", value: "Desktop · Mobile" },
                            { label: "Performance", value: "Fast Static SSR" },
                            { label: "SEO & Schema", value: "Verified" },
                            { label: "Call & Lead Flow", value: "Live Tested" },
                          ].map((check) => (
                            <div
                              key={check.label}
                              className="rounded-[8px] border border-white/10 bg-white/[0.04] p-3"
                            >
                              <p className="font-mono text-[10px] text-ink-inverse-muted">
                                {check.label}
                              </p>
                              <p className="mt-1 text-[13px] font-medium text-white">
                                {check.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-[10px] border border-border bg-white px-4 py-3 text-[12.5px] text-ink-primary">
                        <span>Clean code ownership + ongoing studio support</span>
                        <span className="font-mono text-[11px] font-medium text-accent">LIVE</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Step Selector Cards */}
          <div className="space-y-3.5 lg:col-span-6">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={cn(
                    "w-full rounded-[12px] border p-6 text-left transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    isActive
                      ? "border-border-strong bg-surface shadow-[var(--shadow-sm)]"
                      : "border-transparent bg-transparent hover:border-border hover:bg-surface/60"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "font-display text-[19px] font-medium tracking-[-0.02em]",
                        isActive ? "text-accent" : "text-ink-muted"
                      )}
                    >
                      {item.step}
                    </span>
                    <span
                      className={cn(
                        "type-meta text-[11px]",
                        isActive ? "text-ink-primary" : "text-ink-subtle"
                      )}
                    >
                      {item.shortTitle.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-[20px] font-medium tracking-[-0.02em] text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>

                  {isActive && (
                    <div className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-[12.5px] font-medium text-ink-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      <span>Outcome: {item.outcome}</span>
                    </div>
                  )}
                </button>
              );
            })}

            <div className="pt-3 pl-2">
              <button
                type="button"
                onClick={() => openBooking()}
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-hover cursor-pointer"
              >
                <span>Start Step 1 — Book Your Free 30-Min Call</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
