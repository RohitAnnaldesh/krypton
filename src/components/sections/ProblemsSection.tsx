"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import { CardLift, Reveal } from "@/components/motion/Reveal";
import { ChallengeVisual } from "@/components/visuals/ChallengeIllustrations";
import { CHALLENGES_DATA, type ChallengeDataItem } from "@/data/krypton";
import { cn } from "@/lib/utils";

interface ProblemMorphCardProps {
  item: ChallengeDataItem;
  index: number;
  isTouch: boolean;
}

function ProblemMorphCard({ item, index, isTouch }: ProblemMorphCardProps) {
  const [active, setActive] = React.useState(false);

  const handleToggle = () => {
    setActive((prev) => !prev);
  };

  return (
    <CardLift
      delay={index * 0.1}
      wrapperClassName="w-full max-w-[330px]"
      className="w-full rounded-[38px] bg-white p-1.5 card-shadow"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={active}
        aria-label={`${item.title}: ${active ? item.solutionLabel : item.problemLabel}. Activate to toggle between problem and KRYPTON solution.`}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setActive(true);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setActive(false);
          }
        }}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        className="flex h-full cursor-pointer flex-col rounded-[32px] outline-none select-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
      >
        {/* Visual Well: grayscale at rest -> full vivid color + animated vignette when active */}
        <div className="relative h-64 w-full overflow-hidden rounded-[32px] bg-[#f5f5f5]">
          <div
            className={cn(
              "h-full w-full transition-[filter] duration-150",
              active ? "grayscale-0" : "grayscale"
            )}
          >
            <ChallengeVisual index={index} active={active} />
          </div>

          {/* Pulsing green touch affordance dot on mobile / touch devices */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-6 right-6 z-20 items-center justify-center rounded-full bg-[#bbf7d0]/70 p-1.5",
              isTouch ? "flex" : "flex md:hidden"
            )}
          >
            <span className="pulse-ring h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          </span>
        </div>

        {/* Badge + Title + Animated Problem/Solution Copy Swap */}
        <div className="flex flex-1 flex-col px-5 pt-5 pb-6 text-left">
          <div>
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200",
                active
                  ? "bg-green-100/60 text-green-500"
                  : "bg-red-100/60 text-red-500"
              )}
            >
              {active ? item.solutionLabel : item.problemLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[19px] font-medium leading-snug tracking-tight text-[#111827]">
            {item.title}
          </h3>

          <div className="mt-2 min-h-[64px] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={active ? "solution" : "problem"}
                initial={{ opacity: 0, y: active ? 16 : -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: active ? -16 : 16 }}
                transition={{ duration: 0.15, ease: "easeInOut" }}
                className="text-sm leading-relaxed text-[#4b5563]"
              >
                {active ? item.solutionCopy : item.problemCopy}
              </m.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </CardLift>
  );
}

export function ProblemsSection() {
  const [isTouch, setIsTouch] = React.useState(false);

  React.useEffect(() => {
    const coarse =
      typeof window !== "undefined" &&
      ("ontouchstart" in window ||
        window.matchMedia("(pointer: coarse)").matches);
    setIsTouch(coarse);
  }, []);

  return (
    <section id="problems" className="bg-[#f5f5f5] px-5 cv-auto">
      <div className="mx-auto max-w-[1100px] dashed-x-custom">
        <div className="px-5 pt-14 pb-10 text-center">
          <Reveal>
            <h2 className="mx-auto max-w-[660px] font-display text-[32px] font-semibold leading-[1.2] tracking-[-0.9px] text-black md:text-[36px]">
              The Challenges Modern Businesses Face
            </h2>
          </Reveal>
        </div>

        <div className="dashed-y-custom px-5 py-12">
          <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CHALLENGES_DATA.map((item, index) => (
              <ProblemMorphCard
                key={item.id}
                item={item}
                index={index}
                isTouch={isTouch}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
