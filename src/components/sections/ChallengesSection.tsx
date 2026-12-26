"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Container, Section } from "@/components/ui/Layout";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CHALLENGES } from "@/data/site";

/**
 * Studio Philosophy Statement + Business Challenges We Solve
 *
 * Opens with a calm editorial thesis framed by dashed architectural rails,
 * followed by a 2x2 Problem -> KRYPTON Engineering Solution matrix so new
 * customers immediately recognize their pain points and our exact fix.
 */
export function ChallengesSection() {
  const { openBooking } = useBooking();

  return (
    <>
      {/* Editorial Studio Philosophy Band */}
      <Section surface="white" spacing="compact" borderedTop borderedBottom>
        <Container size="narrow">
          <Reveal className="flex flex-col items-center py-4 text-center sm:py-6">
            <Eyebrow marker="rule" className="mb-5">
              STUDIO PHILOSOPHY · KR-36
            </Eyebrow>
            <blockquote className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.03em] text-ink-primary text-balance">
              &ldquo;It&apos;s not just the lines of code we ship — it&apos;s the{" "}
              <span className="text-accent">clarity, speed, and trust</span>{" "}
              they unlock for your business.&rdquo;
            </blockquote>
            <p className="type-meta mt-5 text-ink-muted">
              KRYPTON DIGITAL TECHNOLOGY STUDIO · BUILDING BEYOND LIMITS
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Business Challenges We Solve */}
      <Section surface="canvas" spacing="default" borderedBottom>
        <Container>
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="The Challenges Modern Businesses Face"
              title="Why most websites fail to earn serious enquiries."
              description="Good businesses lose great customers every day to slow, outdated, or confusing websites. Here is how KRYPTON fixes the root cause."
              align="split"
              className="mb-12"
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CHALLENGES.map((item) => (
              <StaggerItem key={item.index}>
                <article className="group flex h-full flex-col justify-between rounded-[6px] border border-border bg-surface p-6 sm:p-8 transition-all duration-300 hover:border-border-strong hover:shadow-[var(--shadow-sm)]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="type-meta text-ink-muted">{item.index}</span>
                      <span className="rounded-[2px] border border-border bg-canvas px-2.5 py-0.5 type-meta text-[10.5px] text-accent">
                        {item.impactTag}
                      </span>
                    </div>

                    {/* Problem Block */}
                    <div className="mt-5 flex items-start gap-3">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="type-meta text-[10.5px] text-ink-muted">
                          COMMON CHALLENGE
                        </p>
                        <h3 className="type-card-title mt-1 text-ink-primary">
                          {item.problemTitle}
                        </h3>
                        <p className="type-body-sm mt-2 text-ink-secondary">
                          {item.problemCopy}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* KRYPTON Engineering Solution */}
                  <div className="mt-6 border-t border-dashed border-border-strong pt-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="type-meta text-[10.5px] text-accent">
                          KRYPTON APPROACH
                        </p>
                        <p className="mt-1 text-[14.5px] font-medium text-ink-primary">
                          {item.solutionTitle}
                        </p>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-secondary">
                          {item.solutionCopy}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Mid-Page Low-Friction Nudge */}
          <Reveal delay={0.12} className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[6px] border border-border bg-surface-subtle px-6 py-5 sm:flex-row sm:px-8">
            <p className="text-[14.5px] text-ink-primary text-center sm:text-left">
              Not sure what&apos;s holding your current website back?{" "}
              <span className="text-ink-secondary">
                Walk us through it on a quick 30-minute call.
              </span>
            </p>
            <button
              type="button"
              onClick={() => openBooking("Website Redesign & Speed Upgrade")}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-accent cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
