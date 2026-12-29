"use client";

import * as React from "react";
import { CardLift, Reveal } from "@/components/motion/Reveal";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { ACHIEVEMENTS_DATA } from "@/data/krypton";
import { cn } from "@/lib/utils";

interface PillSlot {
  positionClass: string;
  hiddenOffsetClass: string;
  navyAccent?: boolean;
}

/**
 * Verified non-overlapping 6-row coordinate slots around the giant "8" backdrop.
 * Preserved identically so zero floating pills ever collide at rest or on hover.
 */
const EXPERIENCE_PILL_SLOTS: PillSlot[] = [
  // 6 always-visible pills
  { positionClass: "top-4 left-4", hiddenOffsetClass: "", navyAccent: false },
  { positionClass: "top-4 right-4", hiddenOffsetClass: "", navyAccent: true },
  { positionClass: "top-[104px] left-3", hiddenOffsetClass: "", navyAccent: true },
  { positionClass: "top-[96px] right-3", hiddenOffsetClass: "", navyAccent: false },
  { positionClass: "bottom-[52px] left-4", hiddenOffsetClass: "", navyAccent: false },
  { positionClass: "bottom-4 right-5", hiddenOffsetClass: "", navyAccent: true },
  // 5 burst-inward pills on hover (spaced cleanly from all 6 resting pills)
  {
    positionClass: "top-[56px] left-5",
    hiddenOffsetClass:
      "opacity-0 -translate-x-8 -translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
    navyAccent: false,
  },
  {
    positionClass: "top-[142px] left-1/2 -translate-x-1/2",
    hiddenOffsetClass:
      "opacity-0 scale-90 translate-y-4 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0",
    navyAccent: true,
  },
  {
    positionClass: "bottom-[52px] right-4",
    hiddenOffsetClass:
      "opacity-0 translate-x-10 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
    navyAccent: false,
  },
  {
    positionClass: "bottom-4 left-6",
    hiddenOffsetClass:
      "opacity-0 -translate-x-6 translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
    navyAccent: true,
  },
  {
    positionClass: "top-[54px] right-4",
    hiddenOffsetClass:
      "opacity-0 translate-x-8 -translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
    navyAccent: false,
  },
];

/**
 * Section 11 — Our Achievements (#achievements)
 * 3 interactive cards in KRYPTON's luminous White · Light Blue · Dark Blue visual language:
 * 1) 30+ Brands Served (zoom-out + fanning miniature screens on #f4f9ff well)
 * 2) 8 Years of Experience (giant 22rem glacier-blue "8" + 11 non-overlapping white/navy pills)
 * 3) Empowering Brands to Scale (rising Growth Highlight rule + glowing Royal-Blue -> Sky-Cyan graph)
 */
export function AchievementsSection() {
  const { brandsServed, experience, scaling } = ACHIEVEMENTS_DATA;

  return (
    <section
      id="achievements"
      className="bg-white bg-krypton-atmosphere px-5 scroll-mt-16 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <span className="inline-flex items-center rounded-full bg-[#eaf3ff] border border-[#cfe3ff] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1665f5]">
            TRACK RECORD
          </span>
          <h2 className="mt-4 font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#071630]">
            Our Achievements
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#42597a]">
            Curious about what we&apos;ve accomplished? Let our track record
            speak for itself.
          </p>
        </Reveal>

        {/* 3 Achievement Cards */}
        <div className="dashed-y-custom py-14 px-2 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-7">
            {/* Card 1: 30+ Brands Served */}
            <CardLift
              delay={0}
              wrapperClassName="max-w-[330px] w-full lg:max-w-none lg:flex-1"
              className="rounded-[34px] bg-white border border-[#d6e6fa] p-2 hover:border-[#93c5fd] card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[26px] bg-[#f4f9ff] border border-[#e3effd] overflow-hidden relative flex items-center justify-center">
                {/* Ambient Ice-Blue Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 80%, rgba(22, 101, 245, 0.10), transparent 72%)",
                  }}
                />

                {/* Left Flanking Screen */}
                <div className="absolute left-3 bottom-4 w-[134px] h-[168px] rounded-2xl overflow-hidden border-[3px] border-white shadow-md -rotate-6 transition-transform duration-300 ease-in-out -translate-x-10 group-hover:translate-x-0 bg-white will-change-transform">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[0]}
                    compact
                  />
                </div>

                {/* Right Flanking Screen */}
                <div className="absolute right-3 bottom-4 w-[134px] h-[168px] rounded-2xl overflow-hidden border-[3px] border-white shadow-md rotate-6 transition-transform duration-300 ease-in-out translate-x-10 group-hover:translate-x-0 bg-white will-change-transform">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[2]}
                    compact
                  />
                </div>

                {/* Center Focal Screen */}
                <div className="relative z-10 w-[184px] h-[204px] rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_18px_40px_-14px_rgba(7,22,48,0.28)] transition-transform duration-300 ease-in-out scale-150 translate-y-10 group-hover:scale-100 group-hover:translate-y-0 bg-white will-change-transform">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[1]}
                    compact
                  />
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-[#071630]">
                  {brandsServed.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#42597a]">
                  {brandsServed.description}
                </p>
              </div>
            </CardLift>

            {/* Card 2: 8 Years of Experience */}
            <CardLift
              delay={0.12}
              wrapperClassName="max-w-[330px] w-full lg:max-w-none lg:flex-1"
              className="rounded-[34px] bg-white border border-[#d6e6fa] p-2 hover:border-[#93c5fd] card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[26px] bg-[#f4f9ff] border border-[#e3effd] overflow-hidden relative flex items-center justify-center">
                {/* Giant Glacier-Blue "8" Backdrop */}
                <span
                  aria-hidden="true"
                  className="font-display text-[22rem] leading-[0.9] font-black text-[#c8dffb] select-none transition-transform duration-300 ease-in-out scale-125 group-hover:scale-100"
                >
                  {experience.years}
                </span>

                {/* Soft Hover Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#f4f9ff]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* 11 Non-Overlapping Floating White / Deep-Navy Service Pills */}
                {experience.pills.map((pill, idx) => {
                  const slot = EXPERIENCE_PILL_SLOTS[idx];
                  if (!slot) return null;
                  return (
                    <span
                      key={pill.label}
                      className={cn(
                        "absolute z-10 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-all duration-500 ease-in-out",
                        slot.navyAccent
                          ? "bg-[#071630] text-white border border-[#1e4280] shadow-[0_8px_20px_-6px_rgba(7,22,48,0.32)]"
                          : "bg-white text-[#071630] border border-[#d6e6fa] card-shadow",
                        slot.positionClass,
                        pill.burstOnly ? slot.hiddenOffsetClass : "opacity-100"
                      )}
                    >
                      {pill.label}
                    </span>
                  );
                })}
              </div>

              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-[#071630]">
                  {experience.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#42597a]">
                  {experience.description}
                </p>
              </div>
            </CardLift>

            {/* Card 3: Empowering Brands to Scale */}
            <CardLift
              delay={0.24}
              wrapperClassName="max-w-[330px] w-full lg:max-w-none lg:flex-1"
              className="rounded-[34px] bg-white border border-[#d6e6fa] p-2 hover:border-[#93c5fd] card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[26px] bg-[#f4f9ff] border border-[#e3effd] overflow-hidden relative">
                {/* Subtle Blueprint Dot Grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 dot-grid-bg opacity-[0.22]"
                />

                {/* Top-Left Label */}
                <span className="absolute top-4 left-5 z-20 font-display text-[22px] font-semibold text-[#071630]">
                  {scaling.label}
                </span>

                {/* Dashed Royal-Blue / Cyan Growth Highlight Rule */}
                <div className="absolute top-[78px] inset-x-0 z-10 flex flex-col items-end pr-4 transition-transform duration-500 ease-in-out group-hover:-translate-y-8 will-change-transform">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1665f5] mb-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#14c8ff] shadow-[0_0_8px_#14c8ff]"
                    />
                    {scaling.badge}
                  </span>
                  <div className="w-full border-b-2 border-dashed border-[#1665f5]/70" />
                </div>

                {/* Glowing Royal-Blue -> Sky-Cyan Smooth Area Graph SVG */}
                <svg
                  viewBox="0 0 640 190"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-[160%] max-w-none h-[175px] translate-x-0 group-hover:-translate-x-[35%] transition-transform duration-500 ease-in-out will-change-transform"
                >
                  <defs>
                    <linearGradient
                      id="kryptonGrowthFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#1665f5" stopOpacity="0.34" />
                      <stop offset="55%" stopColor="#14c8ff" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#14c8ff" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient
                      id="kryptonGrowthStroke"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#1665f5" />
                      <stop offset="55%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#14c8ff" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 156 C 24 132, 42 132, 66 150 C 90 166, 108 110, 140 108 C 172 106, 186 128, 214 108 C 242 88, 260 80, 290 98 C 320 116, 344 50, 384 52 C 424 54, 444 92, 478 68 C 512 44, 540 24, 582 24 C 610 24, 628 38, 640 46 L 640 190 L 0 190 Z"
                    fill="url(#kryptonGrowthFill)"
                  />
                  <path
                    d="M 0 156 C 24 132, 42 132, 66 150 C 90 166, 108 110, 140 108 C 172 106, 186 128, 214 108 C 242 88, 260 80, 290 98 C 320 116, 344 50, 384 52 C 424 54, 444 92, 478 68 C 512 44, 540 24, 582 24 C 610 24, 628 38, 640 46"
                    fill="none"
                    stroke="url(#kryptonGrowthStroke)"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 4px 10px rgba(22, 101, 245, 0.28))",
                    }}
                  />
                </svg>
              </div>

              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-[#071630]">
                  {scaling.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#42597a]">
                  {scaling.description}
                </p>
              </div>
            </CardLift>
          </div>
        </div>
      </div>
    </section>
  );
}
