"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { useBooking } from "@/components/context/BookingContext";
import { Reveal } from "@/components/motion/Reveal";
import { BenefitIcon } from "@/components/visuals/BenefitIcons";
import { BENEFITS_DATA } from "@/data/krypton";

export function BenefitsSection() {
  const { openBooking } = useBooking();
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);

  return (
    <section id="benefits" className="bg-[#f0f0f0] px-5 cv-auto">
      <div className="mx-auto max-w-[1100px] dashed-x-custom">
        {/* Heading + Subcopy */}
        <div className="px-5 pt-14 pb-10 text-center">
          <Reveal>
            <h2 className="font-display text-[32px] font-semibold leading-[1.2] tracking-[-0.9px] text-black md:text-[36px]">
              Why Choose KRYPTON?
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-sm leading-relaxed text-[#323745] md:text-base">
              Discover the advantages of partnering with a tech team that&apos;s
              built for results and client success:
            </p>
          </Reveal>
        </div>

        {/* 6-Item Benefits Grid inside Dashed Horizontal Dividers */}
        <div className="dashed-y-custom px-6 py-14">
          <Reveal>
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
              {BENEFITS_DATA.map((benefit, index) => (
                <div
                  key={benefit.id}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <BenefitIcon index={index} />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold tracking-tight text-black md:text-[19px]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-[#4b5563]">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Dual-Text Vertical Slot-Flip + Diagonal Light-Sheen CTA */}
        <div className="flex justify-center py-10 md:py-12">
          <button
            type="button"
            onClick={() => openBooking({ source: "benefits-reserve-slot" })}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            className="group relative inline-flex h-[54px] min-w-[208px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#151619] px-8 text-[15px] font-medium text-white button-shadow transition-colors duration-200 hover:bg-[#1e2024]"
          >
            {/* Diagonal white blur light-sheen sweep (-35deg) */}
            {!prefersReduced && (
              <m.span
                aria-hidden="true"
                initial={false}
                animate={
                  hovered
                    ? { y: 150, opacity: [0, 1, 0] }
                    : { y: -100, opacity: 0 }
                }
                transition={
                  hovered
                    ? { duration: 0.45, ease: "easeInOut" }
                    : { duration: 0 }
                }
                className="pointer-events-none absolute -inset-x-10 top-0 h-[30px] -rotate-[35deg] bg-white/35 blur-sm"
              />
            )}

            {/* Vertical slot-flip rolling "Reserve Your Slot" -> "Let's Go" */}
            <span className="relative z-10 flex h-7 flex-col overflow-hidden leading-7">
              <span className="flex h-7 shrink-0 items-center justify-center transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Reserve Your Slot
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 shrink-0 items-center justify-center transition-transform duration-500 ease-in-out group-hover:-translate-y-full"
              >
                Let&apos;s Go
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
