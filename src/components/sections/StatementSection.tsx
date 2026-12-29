"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { CTO_STATEMENT } from "@/data/krypton";

function CtoPortraitAvatar() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto inline-flex rounded-full bg-gradient-to-tr from-[#1665f5]/45 via-[#14c8ff]/60 to-[#7dd3fc]/30 p-[3px] shadow-[0_0_28px_rgba(20,200,255,0.3)]"
    >
      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#091d3f] ring-2 ring-[#14c8ff]/85">
        <svg viewBox="0 0 48 48" className="h-full w-full">
          <defs>
            <linearGradient id="ctoStudioBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill="url(#ctoStudioBg)" />
          {/* Deep midnight navy studio blazer */}
          <path
            d="M8 48C10 37.5 16 33 24 33C32 33 38 37.5 40 48H8Z"
            fill="#071630"
          />
          {/* Luminous cyan-blue collar trim */}
          <path
            d="M19.5 33.4C21 36.2 27 36.2 28.5 33.4"
            stroke="#14C8FF"
            strokeWidth="2"
            fill="none"
          />
          {/* Neck */}
          <rect x="20.5" y="27" width="7" height="7" rx="3" fill="#C68B59" />
          {/* Head */}
          <circle cx="24" cy="20.5" r="8.5" fill="#C68B59" />
          {/* Hair */}
          <path
            d="M15.4 19.6C15.5 13.8 19 10.8 24 10.8C29 10.8 32.5 13.8 32.6 19.6C31.1 16.8 28.3 15.6 24 15.6C19.7 15.6 16.9 16.8 15.4 19.6Z"
            fill="#0F172A"
          />
          {/* Modern thin-rim glasses */}
          <rect
            x="18.2"
            y="19"
            width="4.6"
            height="3"
            rx="1.2"
            stroke="#071630"
            strokeWidth="1.15"
            fill="rgba(255,255,255,0.28)"
          />
          <rect
            x="25.2"
            y="19"
            width="4.6"
            height="3"
            rx="1.2"
            stroke="#071630"
            strokeWidth="1.15"
            fill="rgba(255,255,255,0.28)"
          />
          <line
            x1="22.8"
            y1="20.5"
            x2="25.2"
            y2="20.5"
            stroke="#071630"
            strokeWidth="1.15"
          />
          {/* Warm confident smile */}
          <path
            d="M21.2 24.4C22.2 25.6 25.8 25.6 26.8 24.4"
            stroke="#6A3E24"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

function CyanCursorPointerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0 -translate-x-1 -translate-y-1 text-[#14c8ff] drop-shadow-[0_2px_6px_rgba(20,200,255,0.55)]"
      aria-hidden="true"
    >
      <path
        d="M2 1.5L13.5 7.4L8.2 8.9L6.4 14.2L2 1.5Z"
        fill="currentColor"
        stroke="#051126"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FacetedKBackdropAccent() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 top-1/2 h-[260px] w-[260px] -translate-y-1/2 opacity-[0.06] select-none sm:right-6 md:h-[320px] md:w-[320px]"
    >
      {/* Left stem facet */}
      <polygon points="22,12 44,12 44,54 22,108" fill="#22E0FF" />
      <polygon points="22,108 44,54 44,108" fill="#1665F5" />
      {/* Upper diagonal arm facets */}
      <polygon points="44,54 78,12 104,12 44,54" fill="#38BDF8" />
      <polygon points="44,54 104,12 44,86 22,108" fill="#1665F5" />
      {/* Lower diagonal leg facets */}
      <polygon points="62,64 78,48 104,108" fill="#22E0FF" />
      <polygon points="62,64 104,108 78,108" fill="#1D4ED8" />
    </svg>
  );
}

export function StatementSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="statement"
      aria-label="Engineering philosophy"
      className="navy-gradient-surface bg-navy-mesh relative overflow-hidden border-y border-[#38bdf8]/15 bg-[#051126] px-5"
    >
      {/* Top-right cyan ambient atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 16%, rgba(20, 200, 255, 0.16), rgba(22, 101, 245, 0.06) 40%, transparent 70%), radial-gradient(circle at 14% 88%, rgba(22, 101, 245, 0.14), transparent 55%)",
        }}
      />

      {/* Architectural container with delicate translucent sky-blue dashed vertical rails */}
      <div className="relative mx-auto max-w-[1100px] border-x border-dashed border-[#38bdf8]/20 px-5 py-16 md:py-20">
        {/* Whisper-faint faceted-K geometric accent */}
        <FacetedKBackdropAccent />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
          <CtoPortraitAvatar />

          <blockquote className="font-display mt-6 max-w-2xl text-2xl font-medium leading-[1.24] tracking-tight text-white sm:text-3xl md:text-[34px]">
            &ldquo;It&apos;s not the lines we type &mdash; it&apos;s the unfair
            advantage they unlock.&rdquo;
          </blockquote>

          <cite className="mt-4 text-xs font-medium tracking-wide not-italic text-[#93c5fd] sm:text-sm">
            {CTO_STATEMENT.attribution}
          </cite>

          {/* Static centered luminous pill on mobile (< 768px) for 60fps efficiency */}
          <div className="mt-6 flex items-start justify-center md:hidden">
            <div className="inline-flex items-start">
              <CyanCursorPointerIcon />
              <span className="mt-1 rounded-full border border-[#bae6fd]/75 bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] px-3.5 py-1.5 text-[11px] font-semibold tracking-tight text-[#071630] shadow-[0_8px_24px_-4px_rgba(20,200,255,0.38)]">
                {CTO_STATEMENT.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Orbiting luminous light-blue/white cursor pill on md+ */}
        <m.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -34, -8, -56, 22, 0],
                  y: [0, 16, -14, 10, -18, 0],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 5.4,
                  times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="pointer-events-none absolute bottom-10 left-[58%] z-20 hidden items-start will-change-transform md:flex"
        >
          <CyanCursorPointerIcon />
          <span className="mt-1.5 whitespace-nowrap rounded-full border border-[#bae6fd]/75 bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] px-3.5 py-1.5 text-[11px] font-semibold tracking-tight text-[#071630] shadow-[0_8px_24px_-4px_rgba(20,200,255,0.4)]">
            {CTO_STATEMENT.badge}
          </span>
        </m.div>
      </div>
    </section>
  );
}
