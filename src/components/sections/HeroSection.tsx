"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Code2,
  MessageCircle,
  Phone,
  Sparkles,
  Zap,
} from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { Container } from "@/components/ui/Layout";
import { HeroShowcaseMarquee } from "./HeroShowcaseMarquee";
import { STUDIO_CONTACT } from "@/data/site";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

/**
 * KRYPTON Hero Section — Minimal Luxury Clarity × Advanced Engineering Craft
 *
 * Designed so a brand-new visitor immediately understands what KRYPTON builds
 * and can book a 30-min call or dial +91 90306 53454 in one click, while
 * subtle tactile craft tiles and a live peeking showcase strip communicate
 * senior international studio quality.
 */
export function HeroSection() {
  const { openBooking } = useBooking();
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number, y = 16) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: MOTION_DURATION.section,
            delay,
            ease: MOTION_EASE.editorial,
          },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-canvas pt-[104px] pb-12 sm:pt-[118px] sm:pb-16"
    >
      {/* Architectural Subtle Dot-Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 kr-dot-grid opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 24%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 24%, black 35%, transparent 100%)",
        }}
      />

      {/* Restrained Top Spectral Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] kr-spectral-glow opacity-65"
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          {/* Availability & Quick Discovery Call Pill */}
          <motion.button
            type="button"
            onClick={() => openBooking()}
            {...fadeUp(0, 10)}
            className="group mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-3.5 pr-2 text-[12.5px] font-medium text-ink-secondary shadow-[var(--shadow-xs)] transition-all duration-200 hover:border-border-strong hover:text-ink-primary hover:shadow-[var(--shadow-sm)] cursor-pointer sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-55" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span>{STUDIO_CONTACT.availabilityLabel}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface-subtle text-ink-primary transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </motion.button>

          {/* Commanding Two-Line Editorial Headline with Tactile Inline Craft Tiles */}
          <motion.h1
            id="hero-heading"
            {...fadeUp(0.06, 18)}
            className="font-display text-[clamp(2.25rem,5.4vw,4.35rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink-primary text-balance"
          >
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>We Engineer Digital</span>
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex items-center gap-1 align-middle"
              >
                <span className="inline-flex h-11 w-11 -rotate-6 items-center justify-center rounded-[12px] border border-border bg-surface shadow-[var(--shadow-sm)] transition-transform duration-300 hover:rotate-0">
                  <Code2 className="h-5 w-5 text-navy" />
                </span>
                <span className="inline-flex h-11 w-11 rotate-6 -ml-2 items-center justify-center rounded-[12px] border border-accent/25 bg-accent-soft shadow-[var(--shadow-sm)] transition-transform duration-300 hover:rotate-0">
                  <Sparkles className="h-5 w-5 text-accent" />
                </span>
              </span>
              <span>Products</span>
            </span>
            <br />
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>That Move Businesses</span>
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex h-11 w-11 -rotate-6 items-center justify-center rounded-[12px] border border-navy bg-navy shadow-[var(--shadow-sm)] align-middle transition-transform duration-300 hover:rotate-0"
              >
                <Zap className="h-5 w-5 text-accent-blue" />
              </span>
              <span>
                Forward<span className="text-accent">.</span>
              </span>
            </span>
          </motion.h1>

          {/* Plain-English Value Proposition */}
          <motion.p
            {...fadeUp(0.14, 16)}
            className="type-body-lg mt-6 max-w-[58ch] text-ink-secondary"
          >
            From high-converting custom websites and web applications to
            intelligent AI automation — KRYPTON helps ambitious businesses turn
            ideas into fast, reliable digital experiences.
          </motion.p>

          {/* Unmistakable Conversion Action Bar */}
          <motion.div
            {...fadeUp(0.22, 14)}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <button
              type="button"
              onClick={() => openBooking()}
              className="group inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-navy pl-3 pr-6 text-[15px] font-medium tracking-[-0.01em] text-white shadow-[var(--shadow-md)] transition-all duration-300 ease-[var(--ease-editorial)] hover:bg-[#1C2236] hover:shadow-[var(--shadow-accent)] active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto cursor-pointer"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 group-hover:bg-accent">
                <KryptonLogo variant="mark" tone="light" size="sm" className="scale-90" />
              </span>
              <span>Book a 30-Min Call</span>
              <ArrowRight
                className="h-4 w-4 text-accent-blue transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={STUDIO_CONTACT.phoneHref}
              className="inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-border-strong bg-surface px-6 text-[14.5px] font-medium text-ink-primary shadow-[var(--shadow-xs)] transition-all duration-200 hover:border-ink-primary hover:bg-white active:bg-surface-subtle sm:w-auto"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Call {STUDIO_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start a WhatsApp conversation with KRYPTON"
              className="inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-full border border-border bg-canvas px-5 text-[14px] font-medium text-ink-secondary transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </motion.div>

          {/* Calm Studio Assurance Strip (100% Authentic) */}
          <motion.div
            {...fadeUp(0.28, 10)}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-ink-muted"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Web Development · UI/UX · AI Automation
            </span>
            <span className="hidden h-3 w-px bg-border-strong sm:inline-block" aria-hidden="true" />
            <span>{STUDIO_CONTACT.responseCommitment}</span>
            <span className="hidden h-3 w-px bg-border-strong sm:inline-block" aria-hidden="true" />
            <a
              href="#work"
              className="font-medium text-ink-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Explore Capabilities ↓
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Peeking Horizontal Showcase Marquee Right at the Fold */}
      <motion.div {...fadeUp(0.32, 18)}>
        <HeroShowcaseMarquee />
      </motion.div>
    </section>
  );
}
