"use client";

import * as React from "react";
import { CardLift, Reveal } from "@/components/motion/Reveal";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { ACHIEVEMENTS_DATA } from "@/data/krypton";
import { cn } from "@/lib/utils";

interface PillSlot {
  positionClass: string;
  hiddenOffsetClass: string;
}

const EXPERIENCE_PILL_SLOTS: PillSlot[] = [
  // 6 always-visible pills
  { positionClass: "top-4 left-4", hiddenOffsetClass: "" },
  { positionClass: "top-4 right-4", hiddenOffsetClass: "" },
  { positionClass: "top-[104px] left-3", hiddenOffsetClass: "" },
  { positionClass: "top-[96px] right-3", hiddenOffsetClass: "" },
  { positionClass: "bottom-[52px] left-4", hiddenOffsetClass: "" },
  { positionClass: "bottom-4 right-5", hiddenOffsetClass: "" },
  // 5 burst-inward pills on hover (spaced cleanly from all 6 resting pills)
  {
    positionClass: "top-[56px] left-5",
    hiddenOffsetClass:
      "opacity-0 -translate-x-8 -translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
  },
  {
    positionClass: "top-[142px] left-1/2 -translate-x-1/2",
    hiddenOffsetClass:
      "opacity-0 scale-90 translate-y-4 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0",
  },
  {
    positionClass: "bottom-[52px] right-4",
    hiddenOffsetClass:
      "opacity-0 translate-x-10 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
  },
  {
    positionClass: "bottom-4 left-6",
    hiddenOffsetClass:
      "opacity-0 -translate-x-6 translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
  },
  {
    positionClass: "top-[54px] right-4",
    hiddenOffsetClass:
      "opacity-0 translate-x-8 -translate-y-6 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
  },
];

/**
 * Section 11 — Our Achievement (#achievements)
 * Replicates CodeDale's 3 interactive achievement cards on #f0f0f0:
 * 1) 30+ Brands Served (zoom-out + fanning miniature screens)
 * 2) 8 Years of Experience (giant 22rem "8" + 11 floating pills with 5 burst-inward pills)
 * 3) Empowering Brands to Scale (rising Growth Highlight rule + horizontal panning green graph)
 */
export function AchievementsSection() {
  const { brandsServed, experience, scaling } = ACHIEVEMENTS_DATA;

  return (
    <section
      id="achievements"
      className="bg-[#f0f0f0] px-5 scroll-mt-16 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-black">
            Our Achievement
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#50576b]">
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
              className="rounded-[38px] bg-white p-1.5 card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[32px] bg-[#f5f5f5] overflow-hidden relative flex items-center justify-center">
                {/* Left Flanking Screen */}
                <div className="absolute left-3 bottom-4 w-[134px] h-[168px] rounded-2xl overflow-hidden border-[3px] border-white shadow-md -rotate-6 transition-transform duration-300 ease-in-out -translate-x-10 group-hover:translate-x-0 bg-white">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[0]}
                    compact
                  />
                </div>

                {/* Right Flanking Screen */}
                <div className="absolute right-3 bottom-4 w-[134px] h-[168px] rounded-2xl overflow-hidden border-[3px] border-white shadow-md rotate-6 transition-transform duration-300 ease-in-out translate-x-10 group-hover:translate-x-0 bg-white">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[2]}
                    compact
                  />
                </div>

                {/* Center Focal Screen */}
                <div className="relative z-10 w-[184px] h-[204px] rounded-2xl overflow-hidden border-[3px] border-white shadow-lg transition-transform duration-300 ease-in-out scale-150 translate-y-10 group-hover:scale-100 group-hover:translate-y-0 bg-white">
                  <ShowcaseScreen
                    screenId={brandsServed.previewScreenIds[1]}
                    compact
                  />
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-black">
                  {brandsServed.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#50576b]">
                  {brandsServed.description}
                </p>
              </div>
            </CardLift>

            {/* Card 2: 8 Years of Experience */}
            <CardLift
              delay={0.12}
              wrapperClassName="max-w-[330px] w-full lg:max-w-none lg:flex-1"
              className="rounded-[38px] bg-white p-1.5 card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[32px] bg-[#f5f5f5] overflow-hidden relative flex items-center justify-center">
                {/* Giant "8" Backdrop */}
                <span
                  aria-hidden="true"
                  className="font-display text-[22rem] leading-[0.9] font-black text-[#a0a0a0] select-none transition-transform duration-300 ease-in-out scale-125 group-hover:scale-100"
                >
                  {experience.years}
                </span>

                {/* Soft Hover Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* 11 Floating Service Pills */}
                {experience.pills.map((pill, idx) => {
                  const slot = EXPERIENCE_PILL_SLOTS[idx];
                  if (!slot) return null;
                  return (
                    <span
                      key={pill.label}
                      className={cn(
                        "absolute z-10 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#151619] card-shadow whitespace-nowrap transition-all duration-500 ease-in-out",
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
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-black">
                  {experience.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#50576b]">
                  {experience.description}
                </p>
              </div>
            </CardLift>

            {/* Card 3: Empowering Brands to Scale */}
            <CardLift
              delay={0.24}
              wrapperClassName="max-w-[330px] w-full lg:max-w-none lg:flex-1"
              className="rounded-[38px] bg-white p-1.5 card-shadow h-full cursor-pointer"
            >
              <div className="h-64 rounded-[32px] bg-[#f5f5f5] overflow-hidden relative">
                {/* Top-Left Label */}
                <span className="absolute top-4 left-5 z-20 font-display text-[22px] font-semibold text-black">
                  {scaling.label}
                </span>

                {/* Dashed Green Growth Highlight Rule */}
                <div className="absolute top-[78px] inset-x-0 z-10 flex flex-col items-end pr-4 transition-transform duration-500 ease-in-out group-hover:-translate-y-8">
                  <span className="text-[12px] font-medium text-[#348425] mb-1.5">
                    {scaling.badge}
                  </span>
                  <div className="w-full border-b-2 border-dashed border-[#348425]" />
                </div>

                {/* Wide Smooth Green Area Graph SVG */}
                <svg
                  viewBox="0 0 640 190"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-[160%] max-w-none h-[175px] translate-x-0 group-hover:-translate-x-[35%] transition-transform duration-500 ease-in-out"
                >
                  <defs>
                    <linearGradient
                      id="kryptonGrowthFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#348425" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#348425" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 156 C 24 132, 42 132, 66 150 C 90 166, 108 110, 140 108 C 172 106, 186 128, 214 108 C 242 88, 260 80, 290 98 C 320 116, 344 50, 384 52 C 424 54, 444 92, 478 68 C 512 44, 540 24, 582 24 C 610 24, 628 38, 640 46 L 640 190 L 0 190 Z"
                    fill="url(#kryptonGrowthFill)"
                  />
                  <path
                    d="M 0 156 C 24 132, 42 132, 66 150 C 90 166, 108 110, 140 108 C 172 106, 186 128, 214 108 C 242 88, 260 80, 290 98 C 320 116, 344 50, 384 52 C 424 54, 444 92, 478 68 C 512 44, 540 24, 582 24 C 610 24, 628 38, 640 46"
                    fill="none"
                    stroke="#348425"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-black">
                  {scaling.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#50576b]">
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
