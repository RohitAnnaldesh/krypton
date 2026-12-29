"use client";

import * as React from "react";
import { ArrowRight, Star } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import {
  KRYPTON_CONTACT,
  REVIEW_AVATARS,
  type ReviewAvatar,
} from "@/data/krypton";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FounderAvatar({ avatar }: { avatar: ReviewAvatar }) {
  return (
    <span
      title={avatar.name}
      className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-white logo-shadow sm:h-10 sm:w-10"
      style={{ backgroundColor: avatar.bgColor }}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <path
          d="M6 40C7.5 31.2 13 27.5 20 27.5C27 27.5 32.5 31.2 34 40H6Z"
          fill={avatar.shirtColor}
        />
        <path d="M16.5 27.8L20 33.2L23.5 27.8H16.5Z" fill="#FFFFFF" />
        <rect
          x="17"
          y="22.5"
          width="6"
          height="6"
          rx="2.5"
          fill={avatar.skinColor}
        />
        <circle cx="20" cy="17" r="7.2" fill={avatar.skinColor} />
        <path
          d="M12.8 16.4C12.8 11.7 15.8 9 20 9C24.2 9 27.2 11.7 27.2 16.4C26 14 23.6 13.1 20 13.1C16.4 13.1 14 14 12.8 16.4Z"
          fill={avatar.hairColor}
        />
        <circle cx="17.5" cy="17.2" r="0.85" fill="#071630" />
        <circle cx="22.5" cy="17.2" r="0.85" fill="#071630" />
        <path
          d="M17.8 20.4C18.5 21.3 21.5 21.3 22.2 20.4"
          stroke="#6B3F28"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

const PROOF_METRICS = [
  { value: "30+", label: "Brands Shipped" },
  { value: "2–4 Wk", label: "MVP Delivery" },
] as const;

export function HeroSection() {
  const { openBooking } = useBooking();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-white pt-28 pb-10 sm:pt-32 md:pt-40 md:pb-12"
    >
      {/* Top-center radial light-blue atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(20, 200, 255, 0.12), rgba(22, 101, 245, 0.06) 45%, transparent 75%)",
        }}
      />

      {/* Ultra-subtle light-blue architectural hairline grid */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-90"
        style={{
          maskImage:
            "radial-gradient(ellipse 74% 86% at 50% 24%, #000 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 74% 86% at 50% 24%, #000 32%, transparent 100%)",
        }}
      />

      {/* Whisper-subtle vertical blueprint rails framing the hero stage on xl+ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1160px] -translate-x-1/2 border-x border-[#e6f0fc]/80 xl:block"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5">
        {/* 1) Frosted Light-Blue Q1 Availability Pill */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: HERO_EASE }}
          className="flex justify-center"
        >
          <button
            type="button"
            onClick={() => openBooking({ source: "hero-slot-pill" })}
            className="group inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full border border-[#cfe3ff] bg-[#f4f9ff]/95 py-1.5 pl-2 pr-1.5 text-left text-[11.5px] font-medium text-[#071630] shadow-[0_6px_20px_-10px_rgba(22,101,245,0.22)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec5fe] hover:bg-[#eaf3ff] active:scale-[0.98] sm:gap-3 sm:pl-2.5 sm:text-sm"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dff7ec] sm:h-6 sm:w-6">
              <span className="pulse-ring h-2 w-2 rounded-full bg-[#10b981] sm:h-2.5 sm:w-2.5" />
            </span>
            <span className="truncate tracking-[-0.01em] text-[#071630]">
              Only 2 open slots for Q1 —{" "}
              <span className="font-semibold text-[#1665f5]">
                Book a free call
              </span>
            </span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dcecff] text-[#1665f5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#1665f5] group-hover:text-white sm:h-7 sm:w-7">
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </span>
          </button>
        </m.div>

        {/* 2) Monumental Architectural Headline + Subcopy (Immediate LCP Paint) */}
        <div className="mx-auto mt-7 max-w-4xl text-center md:mt-8">
          <h1 className="font-display mx-auto max-w-4xl text-[36px] font-bold leading-[1.06] tracking-[-0.035em] text-[#071630] sm:text-[48px] lg:text-[62px]">
            <span className="block">World-Class Tech Partner</span>
            <span className="mt-1 block">
              Engineering Your Digital{" "}
              <span className="bg-gradient-to-r from-[#0ea5e9] via-[#1665f5] to-[#0b2a6b] bg-clip-text text-transparent">
                Advantage.
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#42597a] md:mt-6 md:text-[18px]">
            We partner with ambitious startups &amp; B2B teams to design,
            engineer, and scale high-converting websites, apps, and AI systems —
            from first call to live launch.
          </p>
        </div>

        {/* 3) Effortless Dual Contact CTA Row */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: HERO_EASE }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5 md:mt-9"
        >
          {/* Primary Deep-Navy Pill with Expanding [Faceted K] + [You] Capsule */}
          <button
            type="button"
            onClick={() => openBooking({ source: "hero-primary" })}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#071630] px-5 py-3 text-sm font-medium text-white button-shadow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0d254e] active:translate-y-0 active:scale-[0.98] sm:w-auto md:text-[15px]"
          >
            <span className="relative flex h-7 w-[4.7rem] origin-center items-center overflow-hidden transition-all duration-500 ease-in-out md:w-7 md:group-hover:w-[4.7rem]">
              <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-xs">
                <KryptonLogo
                  variant="glyph"
                  size="sm"
                  className="scale-[0.8]"
                />
              </span>
              <span
                aria-hidden="true"
                className="mx-1.5 shrink-0 text-xs font-semibold text-[#7dd3fc] select-none"
              >
                +
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1665f5] text-[10px] font-semibold text-white">
                You
              </span>
            </span>
            <span className="pr-1">Book a 30-Min Call</span>
          </button>

          {/* Secondary Crisp Light-Blue Direct WhatsApp Pill */}
          <a
            href={KRYPTON_CONTACT.getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-5 py-3 text-sm font-semibold text-[#071630] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec5fe] hover:bg-[#e5f1ff] active:translate-y-0 active:scale-[0.98] sm:w-auto md:text-[15px]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#1665f5] ring-1 ring-[#d6e6fa] transition-colors duration-200 group-hover:bg-[#1665f5] group-hover:text-white group-hover:ring-[#1665f5]">
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </span>
            <span>Chat on WhatsApp</span>
          </a>
        </m.div>

        {/* 4) Floating Architectural Proof Bar */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: HERO_EASE }}
          className="mx-auto mt-9 max-w-3xl rounded-[24px] border border-[#d6e6fa] bg-white/95 p-4 card-shadow backdrop-blur-md md:mt-11 md:px-7 md:py-4"
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:gap-6">
            {/* Avatar Stack + +30 Badge + 5 Royal-Blue Stars & 4.9/5 Founder Rating */}
            <div className="flex items-center gap-3.5">
              <div className="flex items-center -space-x-2.5">
                {REVIEW_AVATARS.avatars.map((avatar) => (
                  <FounderAvatar key={avatar.id} avatar={avatar} />
                ))}
                <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#cfe3ff] bg-[#eaf3ff] text-xs font-bold text-[#071630] ring-2 ring-white sm:h-10 sm:w-10">
                  {REVIEW_AVATARS.extraCount}
                </span>
              </div>

              <div className="flex flex-col items-start gap-0.5">
                <div
                  className="flex items-center gap-0.5"
                  aria-label="4.9 out of 5 stars"
                >
                  {Array.from({ length: REVIEW_AVATARS.rating }).map(
                    (_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#1665f5] text-[#1665f5]"
                        aria-hidden="true"
                      />
                    )
                  )}
                </div>
                <div className="flex items-baseline gap-1.5 text-left">
                  <span className="font-display text-sm font-bold tracking-tight text-[#071630] tabular-nums">
                    4.9/5
                  </span>
                  <span className="text-xs font-medium text-[#42597a]">
                    Founder Rating
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Architectural Divider */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-[#e3effd] md:h-9 md:w-px md:shrink-0"
            />

            {/* Crisp Delivery Metrics */}
            <div className="grid w-full grid-cols-2 items-center divide-x divide-[#e3effd] md:flex md:w-auto md:items-center md:gap-6 md:divide-x-0">
              {PROOF_METRICS.map((metric, idx) => (
                <React.Fragment key={metric.label}>
                  {idx > 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden h-9 w-px shrink-0 bg-[#e3effd] md:block"
                    />
                  )}
                  <div className="flex flex-col items-center px-3 text-center md:items-start md:px-0 md:text-left">
                    <span className="font-display text-lg font-bold leading-tight tracking-[-0.02em] text-[#071630] tabular-nums md:text-[20px]">
                      {metric.value}
                    </span>
                    <span className="mt-0.5 text-xs font-medium text-[#42597a]">
                      {metric.label}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
