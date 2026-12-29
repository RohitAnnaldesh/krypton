"use client";

import * as React from "react";
import { m } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { StepMockup } from "@/components/visuals/StepMockups";
import { PROCESS_STEPS } from "@/data/krypton";
import { cn } from "@/lib/utils";

/**
 * Section — Our Process (#steps)
 * Pure white #ffffff canvas with light-blue architectural rails, interactive 3-step
 * spin-slide mockup switcher on desktop (gated behind `isDesktop` so mobile mounts
 * zero hidden desktop mockups), and crisp numbered 01/02/03 cards.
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
    <section id="steps" className="bg-krypton-atmosphere px-5 cv-auto">
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Header */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1665f5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
            OUR PROCESS
          </span>
          <h2 className="mt-4 font-display text-[30px] sm:text-[34px] md:text-[40px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#071630]">
            From First Call to Live Launch — Effortlessly
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.55] text-[#42597a]">
            A transparent, founder-friendly cadence built to take your product
            from raw concept to production without hiring overhead.
          </p>
        </Reveal>

        {/* Interactive Two-Column Stage */}
        <div className="dashed-y-custom">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 py-14 px-2 sm:px-6 items-center">
              {/* Left Column: Stacked Spin-Slide Mockups (Desktop only, gated by isDesktop) */}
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

              {/* Right Column: Interactive Numbered Step Cards with subtle desktop progress rail */}
              <div className="relative flex flex-col gap-3 md:border-l-2 md:border-[#e0eeff] md:pl-5">
                {PROCESS_STEPS.map((step, index) => {
                  const stepIdx = index as 0 | 1 | 2;
                  const isActive = activeStep === stepIdx;
                  const numBadge = `0${index + 1}`;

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
                        "relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1665f5]",
                        isActive
                          ? "bg-white border-[#93c5fd] scale-100 card-shadow"
                          : "bg-white border-[#dceafe] max-md:card-shadow md:bg-transparent md:border-transparent md:scale-[0.96]"
                      )}
                    >
                      {/* Royal-Blue Left Accent Bar (Active on Desktop, subtle on Mobile) */}
                      <m.span
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scaleY: isActive ? 1 : 0.4,
                        }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute left-0 top-5 bottom-5 w-1 origin-center rounded-r-full bg-gradient-to-b from-[#14c8ff] via-[#1665f5] to-[#0f4fd1] max-md:opacity-100 max-md:scale-y-100"
                      />

                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "inline-flex h-8 min-w-[2.25rem] items-center justify-center rounded-xl font-mono text-[12px] font-semibold tracking-tight transition-colors duration-300",
                              isActive
                                ? "bg-[#071630] text-white shadow-[0_6px_14px_-4px_rgba(7,22,48,0.4)]"
                                : "bg-[#eaf3ff] text-[#1665f5]"
                            )}
                          >
                            {numBadge}
                          </span>
                          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#647b9c]">
                            {step.stepNumber}
                          </span>
                        </div>

                        {isActive && (
                          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#eaf3ff] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1665f5]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
                            Active
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-[17px] md:text-[18px] font-semibold tracking-[-0.015em] text-[#071630] mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[1.55] text-[#42597a]">
                        {step.description}
                      </p>

                      {/* Mobile Inline Step Mockup (gated behind !isDesktop to trim desktop DOM) */}
                      {!isDesktop && (
                        <div className="mt-5 md:hidden rounded-[24px] overflow-hidden">
                          <StepMockup stepIndex={stepIdx} />
                        </div>
                      )}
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
