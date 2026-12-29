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
  const [hoverActive, setHoverActive] = React.useState(false);
  const [tapActive, setTapActive] = React.useState(false);
  const active = hoverActive || tapActive;

  const handleTapToggle = () => {
    setTapActive((prev) => !prev);
  };

  return (
    <CardLift
      delay={index * 0.08}
      wrapperClassName="w-full max-w-[336px]"
      className="w-full rounded-[32px] border border-[#dceafe] bg-white p-2 card-shadow transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#7cb8ff] hover:shadow-lg"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={active}
        aria-label={`${item.title}: ${active ? "KRYPTON Solution" : item.problemLabel}. Activate to toggle between problem and KRYPTON solution.`}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setHoverActive(true);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setHoverActive(false);
          }
        }}
        onClick={(e) => {
          if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") {
            handleTapToggle();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTapToggle();
          }
        }}
        className="flex h-full cursor-pointer flex-col rounded-[26px] outline-none select-none focus-visible:ring-2 focus-visible:ring-[#1665f5]"
      >
        {/* Visual Well: pure Soft Sky #f4f9ff frame with cool muted vignette at rest -> vivid KRYPTON blue when active */}
        <div className="relative h-60 w-full overflow-hidden rounded-[26px] bg-[#f4f9ff]">
          <div
            className={cn(
              "h-full w-full transition-[filter,opacity] duration-200",
              active ? "saturate-100 opacity-100" : "saturate-[0.28] opacity-90"
            )}
          >
            <ChallengeVisual index={index} active={active} />
          </div>

          {/* Pulsing touch affordance dot on mobile / touch devices */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-5 right-5 z-20 items-center justify-center rounded-full bg-[#cfe3ff]/80 p-1.5",
              isTouch ? "flex" : "flex md:hidden"
            )}
          >
            <span className="pulse-ring h-2.5 w-2.5 rounded-full bg-[#1665f5]" />
          </span>
        </div>

        {/* Badge + Title + Animated Problem/Solution Copy Swap */}
        <div className="flex flex-1 flex-col px-4 pt-5 pb-5 text-left">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200",
                active
                  ? "border-[#bfdbfe] bg-[#eaf3ff] text-[#1665f5]"
                  : "border-rose-200/80 bg-rose-50 text-rose-600"
              )}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1665f5] text-[9px] text-white"
                >
                  ✓
                </span>
              )}
              {active ? "KRYPTON Solution" : item.problemLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug tracking-tight text-[#071630]">
            {item.title}
          </h3>

          <div className="mt-2 min-h-[78px] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={active ? "solution" : "problem"}
                initial={{ opacity: 0, y: active ? 16 : -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: active ? -16 : 16 }}
                transition={{ duration: 0.16, ease: "easeInOut" }}
                className="text-sm leading-relaxed text-[#42597a]"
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
    <section id="problems" className="bg-krypton-atmosphere px-5 cv-auto">
      <div className="mx-auto max-w-[1100px] dashed-x-custom">
        <div className="px-5 pt-16 pb-10 text-center">
          <Reveal>
            <div className="mb-4 flex justify-center">
              <span className="inline-flex items-center rounded-full bg-[#eaf3ff] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#1665f5] uppercase">
                THE GAP
              </span>
            </div>
            <h2 className="mx-auto max-w-[660px] font-display text-[32px] font-semibold leading-[1.18] tracking-[-0.9px] text-[#071630] md:text-[38px]">
              The Challenges Modern Businesses Face
            </h2>
          </Reveal>
        </div>

        <div className="dashed-y-custom px-5 py-12">
          <div className="grid grid-cols-1 justify-items-center gap-7 md:grid-cols-2 lg:grid-cols-3">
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
