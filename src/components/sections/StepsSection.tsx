"use client";

import * as React from "react";
import { Reveal } from "@/components/motion/Reveal";
import { StepMockup } from "@/components/visuals/StepMockups";
import { PROCESS_STEPS } from "@/data/krypton";
import { cn } from "@/lib/utils";

/**
 * Section 7 — How to Get Started with KRYPTON (#steps)
 * Replicates CodeDale's interactive 3-step spin-slide switcher on #f5f5f5.
 * Desktop: hover or click right cards to spin-slide left stacked StepMockup instances.
 * Mobile: all 3 cards render in solid white with their own inline StepMockup.
 */
export function StepsSection() {
  const [activeStep, setActiveStep] = React.useState<0 | 1 | 2>(0);
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="steps" className="bg-[#f5f5f5] px-5 cv-auto">
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Header */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-black">
            How to Get Started with KRYPTON
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#50576b]">
            Just step away from those traditional old methods of hiring plus
            managing and see for yourself
          </p>
        </Reveal>

        {/* Interactive Two-Column Stage */}
        <div className="dashed-y-custom">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-14 px-2 sm:px-6 items-center">
              {/* Left Column: Stacked Spin-Slide Mockups (Desktop) */}
              <div className="hidden md:block relative h-[480px] overflow-hidden rounded-[32px]">
                {isDesktop &&
                  ([0, 1, 2] as const).map((idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <div
                        key={idx}
                        aria-hidden={!isActive}
                        className={cn(
                          "absolute inset-0 transition-all duration-500 ease-in-out will-change-transform",
                          isActive
                            ? "opacity-100 translate-y-0 rotate-0 z-10"
                            : "opacity-0 translate-y-[150%] rotate-45 pointer-events-none"
                        )}
                      >
                        <StepMockup stepIndex={idx} />
                      </div>
                    );
                  })}
              </div>

              {/* Right Column: Interactive Step Cards */}
              <div className="flex flex-col gap-3">
                {PROCESS_STEPS.map((step, index) => {
                  const stepIdx = index as 0 | 1 | 2;
                  const isActive = activeStep === stepIdx;

                  return (
                    <div
                      key={step.stepNumber}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      onMouseEnter={() => setActiveStep(stepIdx)}
                      onFocus={() => setActiveStep(stepIdx)}
                      onClick={() => setActiveStep(stepIdx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveStep(stepIdx);
                        }
                      }}
                      className={cn(
                        "rounded-3xl p-6 transition-all duration-300 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0067F4]",
                        isActive
                          ? "bg-white scale-100 card-shadow"
                          : "bg-white max-md:card-shadow md:bg-transparent md:scale-90"
                      )}
                    >
                      <span className="block font-display text-[19px] md:text-[21px] font-medium text-black mb-3">
                        {step.stepNumber}
                      </span>
                      <h3 className="font-display text-[16px] md:text-[17px] font-medium text-black mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[1.5] text-[#50576b]">
                        {step.description}
                      </p>

                      {/* Mobile Inline Step Mockup */}
                      <div className="mt-5 md:hidden rounded-[24px] overflow-hidden">
                        <StepMockup stepIndex={stepIdx} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
