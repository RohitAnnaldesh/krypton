"use client";

import * as React from "react";
import { ArrowRight, Check, Minus, Phone } from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Typography";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import {
  CAPABILITY_TICKER,
  COMPARISON_ROWS,
  ENGINEERING_STANDARDS,
  STUDIO_CONTACT,
} from "@/data/site";

/**
 * Transparent Comparison Matrix ("What Makes KRYPTON Different")
 * + Selective Deep Navy Engineering Standards & Capability Ticker Band
 */
export function ComparisonAndStandardsSection() {
  const { openBooking } = useBooking();

  return (
    <>
      {/* 05 — Transparent Comparison Matrix */}
      <Section id="compare" surface="canvas" spacing="default" borderedBottom className="scroll-mt-24">
        <Container>
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="What Makes KRYPTON Different"
              title="Why ambitious teams choose KRYPTON over hiring or generic agencies."
              description="Clear side-by-side expectations so you can make a confident decision without hidden catches."
              align="center"
              className="mb-12"
            />
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-[10px] border border-border-strong bg-surface shadow-[var(--shadow-sm)]">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="w-[20%] bg-canvas px-6 py-5 type-eyebrow text-ink-muted">
                      Focus Area
                    </th>
                    <th className="w-[30%] border-x border-border bg-white px-6 py-5 relative">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                      />
                      <div className="flex items-center justify-between">
                        <KryptonLogo variant="full" tone="dark" size="sm" />
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                          RECOMMENDED
                        </span>
                      </div>
                    </th>
                    <th className="w-[25%] bg-canvas/60 px-6 py-5 font-display text-[15px] font-medium text-ink-secondary">
                      Hiring In-House
                    </th>
                    <th className="w-[25%] bg-canvas/60 px-6 py-5 font-display text-[15px] font-medium text-ink-secondary">
                      Typical Agencies
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.criterion}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="bg-canvas/40 px-6 py-5 text-[14px] font-medium text-ink-primary">
                        {row.criterion}
                      </td>
                      <td className="border-x border-border bg-white px-6 py-5 text-[14px] font-medium text-ink-primary">
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{row.krypton}</span>
                        </span>
                      </td>
                      <td className="px-6 py-5 text-[13.5px] text-ink-secondary">
                        <span className="flex items-start gap-2">
                          <Minus
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-subtle"
                            aria-hidden="true"
                          />
                          <span>{row.inHouse}</span>
                        </span>
                      </td>
                      <td className="px-6 py-5 text-[13.5px] text-ink-secondary">
                        <span className="flex items-start gap-2">
                          <Minus
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-subtle"
                            aria-hidden="true"
                          />
                          <span>{row.typicalAgency}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 06 — Selective Deep Navy Engineering Standards & Capability Ticker */}
      <Section surface="navy" spacing="default" className="overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 kr-hairline-grid-dark opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-80"
        />

        <Container className="relative">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Engineering Standards"
              title="Serious technology execution — with human simplicity."
              description="We never pad our site with inflated claims. Every commitment below is verifiable in the work we deliver."
              align="split"
              tone="dark"
              action={
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
                  >
                    <span>Book a 30-Min Call</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 text-[13.5px] font-medium text-ink-inverse transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent-blue" />
                    <span>{STUDIO_CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              }
              className="mb-12"
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_STANDARDS.map((std) => (
              <StaggerItem key={std.code}>
                <div className="flex h-full flex-col justify-between rounded-[6px] border border-white/12 bg-navy-elevated/85 p-6 transition-colors duration-200 hover:border-accent-blue/40">
                  <div>
                    <span className="font-mono text-[12px] font-medium text-accent-blue">
                      {std.code}
                    </span>
                    <h3 className="mt-3 font-display text-[19px] font-medium tracking-[-0.02em] text-ink-inverse">
                      {std.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-inverse-secondary">
                      {std.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>

        {/* Infinite Capability Ticker Strip */}
        <div
          aria-hidden="true"
          className="relative mt-14 border-y border-white/10 bg-white/[0.02] py-4 overflow-hidden"
        >
          <div className="kr-marquee-track kr-marquee-slow items-center gap-8 px-4">
            {[...CAPABILITY_TICKER, ...CAPABILITY_TICKER, ...CAPABILITY_TICKER].map(
              (label, idx) => (
                <span
                  key={`${label}-${idx}`}
                  className="inline-flex items-center gap-8 whitespace-nowrap font-display text-[15px] font-medium tracking-[-0.01em] text-ink-inverse-secondary"
                >
                  <span>{label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
              )
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
