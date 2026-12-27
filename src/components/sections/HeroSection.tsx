"use client";

import * as React from "react";
import { ArrowRight, Star } from "lucide-react";
import { m, useInView, useReducedMotion } from "motion/react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import {
  HERO_TESTIMONIALS,
  REVIEW_AVATARS,
  type ReviewAvatar,
} from "@/data/krypton";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

function CursorPrismTileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5Z"
        fill="#151619"
      />
      <path
        d="M12 2.5L20.2 7.25L12 12L3.8 7.25L12 2.5Z"
        fill="#3F434D"
      />
      <path
        d="M12 12L20.2 7.25V16.75L12 21.5V12Z"
        fill="#1E2026"
      />
      <path
        d="M12 6.8L16.5 11.3L12 13.8L7.5 11.3L12 6.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FigmaTileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M8.5 3H12V9H8.5C6.84315 9 5.5 7.65685 5.5 6C5.5 4.34315 6.84315 3 8.5 3Z"
        fill="#F24E1E"
      />
      <path
        d="M12 3H15.5C17.1569 3 18.5 4.34315 18.5 6C18.5 7.65685 17.1569 9 15.5 9H12V3Z"
        fill="#FF7262"
      />
      <path
        d="M12 12C12 10.3431 13.3431 9 15 9H15.5C17.1569 9 18.5 10.3431 18.5 12C18.5 13.6569 17.1569 15 15.5 15H15C13.3431 15 12 13.6569 12 12Z"
        fill="#1ABCFE"
      />
      <path
        d="M8.5 9H12V15H8.5C6.84315 15 5.5 13.6569 5.5 12C5.5 10.3431 6.84315 9 8.5 9Z"
        fill="#A259FF"
      />
      <path
        d="M8.5 15H12V18C12 19.6569 10.6569 21 9 21H8.5C6.84315 21 5.5 19.6569 5.5 18C5.5 16.3431 6.84315 15 8.5 15Z"
        fill="#0ACF83"
      />
    </svg>
  );
}

function ThunderTileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M13.5 2.5L4.8 13.2H11.6L10.3 21.5L19.2 10.8H12.4L13.5 2.5Z"
        fill="#F43F5E"
      />
    </svg>
  );
}

function FounderAvatar({ avatar }: { avatar: ReviewAvatar }) {
  return (
    <span
      title={avatar.name}
      className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-white logo-shadow"
      style={{ backgroundColor: avatar.bgColor }}
    >
      <svg
        viewBox="0 0 40 40"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Shoulders / suit */}
        <path
          d="M6 40C7.5 31.2 13 27.5 20 27.5C27 27.5 32.5 31.2 34 40H6Z"
          fill={avatar.shirtColor}
        />
        {/* Crisp white shirt collar V */}
        <path d="M16.5 27.8L20 33.2L23.5 27.8H16.5Z" fill="#FFFFFF" />
        {/* Neck */}
        <rect
          x="17"
          y="22.5"
          width="6"
          height="6"
          rx="2.5"
          fill={avatar.skinColor}
        />
        {/* Head */}
        <circle cx="20" cy="17" r="7.2" fill={avatar.skinColor} />
        {/* Hair */}
        <path
          d="M12.8 16.4C12.8 11.7 15.8 9 20 9C24.2 9 27.2 11.7 27.2 16.4C26 14 23.6 13.1 20 13.1C16.4 13.1 14 14 12.8 16.4Z"
          fill={avatar.hairColor}
        />
        {/* Subtle eyes & smile */}
        <circle cx="17.5" cy="17.2" r="0.85" fill="#151619" />
        <circle cx="22.5" cy="17.2" r="0.85" fill="#151619" />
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

export function HeroSection() {
  const { openBooking } = useBooking();
  const sectionRef = React.useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();

  const leftTestimonial = HERO_TESTIMONIALS[0];
  const rightTestimonial = HERO_TESTIMONIALS[1];

  const show = prefersReduced || inView;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#f5f5f5] pt-32 pb-10 md:pt-40"
    >
      {/* Radial-masked 32px dot grid matching CodeDale's architectural hero backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(17, 24, 39, 0.55) 1.15px, transparent 1.15px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 68% 92% at 50% 35%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 92% at 50% 35%, #000 40%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5">
        {/* 1) Availability Slot Pill */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.35, ease: HERO_EASE }}
          className="flex justify-center"
        >
          <button
            type="button"
            onClick={() => openBooking({ source: "hero-slot-pill" })}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-black/[0.04] bg-white py-1.5 pl-2.5 pr-1.5 text-sm font-medium text-[#111827] logo-shadow transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#bbf7d0]/70">
              <span className="pulse-ring h-3 w-3 rounded-full bg-[#22c55e]" />
            </span>
            <span className="text-[13px] font-medium tracking-tight text-[#1f2937] sm:text-sm">
              Only 2 open slots available!
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f6f7f9] text-[#111827] transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </m.div>

        {/* 2) 3-Column Hero Stage: Left Testimonial + Center H1/Subcopy + Right Testimonial */}
        <div className="mt-7 flex items-center justify-center gap-5 xl:gap-6">
          {/* Left Flanking Tilted Testimonial Card */}
          {leftTestimonial && (
            <m.aside
              aria-label={`Testimonial from ${leftTestimonial.author}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, rotate: -15, scale: 0.8 }
              }
              animate={show ? { opacity: 1, rotate: 0, scale: 1 } : undefined}
              transition={{ duration: 0.45, ease: HERO_EASE }}
              className="hidden w-[215px] shrink-0 xl:block min-[1400px]:w-[230px]"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 -rotate-[6deg] rounded-2xl border border-black/5 bg-white shadow-sm"
                />
                <div className="relative -rotate-[14deg] rounded-2xl border border-black/[0.03] bg-white p-5 text-left card-shadow">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3.5 font-serif text-2xl leading-none text-gray-300 select-none"
                  >
                    &rdquo;
                  </span>
                  <p className="pr-3 text-[12px] leading-[1.52] text-[#4b5563]">
                    {leftTestimonial.quote}
                  </p>
                  <p className="mt-3 text-[11.5px] font-semibold leading-snug text-[#111827]">
                    - {leftTestimonial.author}, {leftTestimonial.role}
                  </p>
                </div>
              </div>
            </m.aside>
          )}

          {/* Center Headline + Subcopy */}
          <div className="mx-auto max-w-[860px] flex-1 text-center">
            <h1 className="font-display text-[34px] font-semibold leading-[1.1] tracking-[-1.7px] text-[#111827] md:text-[42px] md:font-bold md:leading-[1.4] md:tracking-[-2.2px] lg:text-[48px] xl:text-[45px] min-[1400px]:text-[50px] min-[1400px]:tracking-[-2.5px]">
              <span className="md:inline-block md:whitespace-nowrap">
                <span>World-class Tech Partner</span>
                <span className="md:hidden">, </span>

                {/* Desktop Inline Tilted Code/Cursor + Design/Figma Tiles */}
                <span
                  aria-hidden="true"
                  className="ml-3 hidden items-center align-middle -space-x-1 md:inline-flex"
                >
                  <span className="inline-flex h-10 w-10 -rotate-6 items-center justify-center rounded-lg border border-black/[0.04] bg-white logo-shadow transition-transform duration-300 hover:rotate-0 hover:scale-110">
                    <CursorPrismTileIcon />
                  </span>
                  <span className="inline-flex h-10 w-10 rotate-6 items-center justify-center rounded-lg border border-black/[0.04] bg-white logo-shadow transition-transform duration-300 hover:rotate-0 hover:scale-110">
                    <FigmaTileIcon />
                  </span>
                </span>
              </span>

              <br className="hidden md:inline" />

              <span className="md:inline-block md:whitespace-nowrap">
                <span>Engineering Your Digital</span>

                {/* Desktop Inline Tilted Thunder Tile */}
                <span
                  aria-hidden="true"
                  className="mx-2.5 hidden h-10 w-10 rotate-6 items-center justify-center rounded-lg border border-black/[0.04] bg-white align-middle logo-shadow transition-transform duration-300 hover:rotate-0 hover:scale-110 md:inline-flex"
                >
                  <ThunderTileIcon />
                </span>
                <span className="md:hidden"> </span>

                <span>Success</span>
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-[540px] text-center text-sm leading-relaxed tracking-tight text-[#323745] md:text-lg">
              We help startups &amp; B2B enterprises move from vision to
              reality, and beyond. One hand on design, the other on development.
            </p>
          </div>

          {/* Right Flanking Tilted Testimonial Card */}
          {rightTestimonial && (
            <m.aside
              aria-label={`Testimonial from ${rightTestimonial.author}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, rotate: 15, scale: 0.8 }
              }
              animate={show ? { opacity: 1, rotate: 0, scale: 1 } : undefined}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="hidden w-[215px] shrink-0 xl:block min-[1400px]:w-[230px]"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[20deg] rounded-2xl border border-black/5 bg-white shadow-sm"
                />
                <div className="relative rotate-[14deg] rounded-2xl border border-black/[0.03] bg-white p-5 text-left card-shadow">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3.5 font-serif text-2xl leading-none text-gray-300 select-none"
                  >
                    &rdquo;
                  </span>
                  <p className="pr-3 text-[12px] leading-[1.52] text-[#4b5563]">
                    {rightTestimonial.quote}
                  </p>
                  <p className="mt-3 text-[11.5px] font-semibold leading-snug text-[#111827]">
                    - {rightTestimonial.author}, {rightTestimonial.role}
                  </p>
                </div>
              </div>
            </m.aside>
          )}
        </div>

        {/* 3) Primary CTA with Expanding [Kr Glyph] + [You] Capsule */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.15, ease: HERO_EASE }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() => openBooking({ source: "hero-primary" })}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#151619] px-5 py-3 text-sm font-medium text-white button-shadow transition-colors duration-200 hover:bg-[#2a2c32] md:text-[15px]"
          >
            <span className="relative flex h-7 w-[4.7rem] origin-center items-center overflow-hidden transition-all duration-500 ease-in-out md:w-7 md:group-hover:w-[4.7rem]">
              <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                <KryptonLogo
                  variant="glyph"
                  size="sm"
                  className="scale-[0.8]"
                />
              </span>
              <span
                aria-hidden="true"
                className="mx-1.5 shrink-0 text-xs font-semibold text-white/90 select-none"
              >
                +
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0368f4] text-[10px] font-semibold text-white">
                You
              </span>
            </span>
            <span className="pr-1">Book a 30-Min call</span>
          </button>
        </m.div>

        {/* 4) Social Proof Row */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.25, ease: HERO_EASE }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <div className="flex items-center -space-x-2.5">
            {REVIEW_AVATARS.avatars.map((avatar) => (
              <FounderAvatar key={avatar.id} avatar={avatar} />
            ))}
            <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#111827] ring-2 ring-white logo-shadow">
              {REVIEW_AVATARS.extraCount}
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <div
              className="flex items-center gap-0.5"
              aria-label={`${REVIEW_AVATARS.rating} out of 5 stars`}
            >
              {Array.from({ length: REVIEW_AVATARS.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5 fill-[#151619] text-[#151619]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs font-medium text-[#4b5563]">
              {REVIEW_AVATARS.label}
            </span>
          </div>
        </m.div>
      </div>
    </section>
  );
}
