"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { CTO_STATEMENT } from "@/data/krypton";

function CtoPortraitAvatar() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#e6eefb] ring-2 ring-white logo-shadow"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full">
        {/* Soft studio gradient backdrop */}
        <defs>
          <linearGradient id="ctoBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0ECFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" fill="url(#ctoBg)" />
        {/* Dark studio tee / blazer */}
        <path
          d="M8 48C10 37.5 16 33 24 33C32 33 38 37.5 40 48H8Z"
          fill="#151619"
        />
        {/* Accent blue tee trim */}
        <path
          d="M19.5 33.4C21 36.2 27 36.2 28.5 33.4"
          stroke="#0067F4"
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
          fill="#1A1D24"
        />
        {/* Modern thin-rim glasses */}
        <rect
          x="18.2"
          y="19"
          width="4.6"
          height="3"
          rx="1.2"
          stroke="#151619"
          strokeWidth="1.1"
          fill="rgba(255,255,255,0.22)"
        />
        <rect
          x="25.2"
          y="19"
          width="4.6"
          height="3"
          rx="1.2"
          stroke="#151619"
          strokeWidth="1.1"
          fill="rgba(255,255,255,0.22)"
        />
        <line
          x1="22.8"
          y1="20.5"
          x2="25.2"
          y2="20.5"
          stroke="#151619"
          strokeWidth="1.1"
        />
        {/* Confident warm smile */}
        <path
          d="M21.2 24.4C22.2 25.6 25.8 25.6 26.8 24.4"
          stroke="#6A3E24"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

function CursorPointerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 -translate-x-1 -translate-y-1 text-[#111111]"
      aria-hidden="true"
    >
      <path
        d="M2 1.5L13.5 7.4L8.2 8.9L6.4 14.2L2 1.5Z"
        fill="currentColor"
        stroke="#ffffff"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatementSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="statement"
      aria-label="Engineering philosophy"
      className="relative bg-[#f5f5f5] dashed-y-custom px-5"
    >
      <div className="relative mx-auto max-w-[1100px] dashed-x-custom px-5 py-12">
        <div className="mx-auto flex max-w-[440px] flex-col items-center text-center">
          <CtoPortraitAvatar />

          <blockquote className="mt-4 text-base font-medium leading-[1.45] tracking-tight text-[#323745] md:text-[18px]">
            &ldquo;{CTO_STATEMENT.quote}&rdquo;
          </blockquote>

          <cite className="mt-2.5 text-xs font-normal not-italic text-[#6b7280] md:text-sm">
            {CTO_STATEMENT.attribution}
          </cite>

          {/* Static centered MouseTag on mobile (< 768px) to save mobile CPU/GPU */}
          <div className="mt-5 flex items-start justify-center md:hidden">
            <div className="inline-flex items-start">
              <CursorPointerIcon />
              <span className="rounded-full bg-[#111111] px-3.5 py-1.5 text-[11px] font-medium tracking-tight text-white shadow-md">
                {CTO_STATEMENT.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Animated orbiting MouseTag on md+ matching CodeDale's 5s keyframe loop */}
        <m.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -32, 0, -50, 20, 0],
                  y: [0, 65, 0, 10, 0, 0],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 5,
                  times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="pointer-events-none absolute bottom-1 left-[55%] z-20 hidden items-start md:flex"
        >
          <CursorPointerIcon />
          <span className="mt-1.5 whitespace-nowrap rounded-full bg-[#111111] px-3.5 py-1.5 text-[11px] font-medium tracking-tight text-white shadow-md">
            {CTO_STATEMENT.badge}
          </span>
        </m.div>
      </div>
    </section>
  );
}
