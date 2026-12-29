"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { useBooking } from "@/components/context/BookingContext";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { BenefitIcon } from "@/components/visuals/BenefitIcons";
import { BENEFITS_DATA } from "@/data/krypton";

export function BenefitsSection() {
  const { openBooking } = useBooking();
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);

  return (
    <section id="benefits" className="bg-sky-wash px-5 cv-auto">
      <div className="mx-auto max-w-[1100px] dashed-x-custom">
        {/* Heading + Subcopy */}
        <div className="px-5 pt-16 pb-10 text-center">
          <Reveal>
            <div className="mb-4 flex justify-center">
              <span className="inline-flex items-center rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#1665f5] uppercase">
                WHY KRYPTON
              </span>
            </div>
            <h2 className="mx-auto max-w-[680px] font-display text-[32px] font-semibold leading-[1.18] tracking-[-0.9px] text-[#071630] md:text-[38px]">
              Built for Speed, Craft &amp; Measurable Growth
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-sm leading-relaxed text-[#42597a] md:text-base">
              Discover the advantages of partnering with an engineering studio
              obsessed with product quality and business outcomes.
            </p>
          </Reveal>
        </div>

        {/* Editorial 6-Card Bento Grid inside Dashed Horizontal Dividers */}
        <div className="dashed-y-custom px-5 py-12">
          <StaggerGroup className="grid grid-cols-1 gap-5 py-0 md:grid-cols-3">
            {BENEFITS_DATA.map((benefit, index) => {
              const badgeNumber = String(index + 1).padStart(2, "0");
              const isFeatured = index === 0;

              if (isFeatured) {
                return (
                  <StaggerItem key={benefit.id} className="h-full">
                    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#1e4280] p-6 text-white shadow-[0_24px_54px_-16px_rgba(7,22,48,0.42)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38bdf8]/60 navy-gradient-surface bg-navy-mesh">
                      {/* Ambient corner cyan glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#14c8ff]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#eaf3ff] p-1.5 shadow-[0_8px_22px_-6px_rgba(20,200,255,0.4)] transition-transform duration-300 group-hover:scale-105">
                          <BenefitIcon index={index} className="h-11 w-11" />
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14c8ff]/40 bg-[#14c8ff]/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#7dd3fc]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
                          {badgeNumber}
                        </span>
                      </div>

                      <div className="relative z-10 mt-7">
                        <div
                          aria-hidden="true"
                          className="mb-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#14c8ff] to-[#1665f5] transition-all duration-300 group-hover:w-20"
                        />
                        <h3 className="font-display text-[19px] font-semibold tracking-tight text-white">
                          {benefit.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#c7dcf7]">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              }

              return (
                <StaggerItem key={benefit.id} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#d6e6fa] bg-white p-6 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:border-[#93c5fd]">
                    {/* Whisper-subtle top-edge sky highlight glint on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#38bdf8]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#dceafe] bg-[#eaf3ff] p-1.5 transition-transform duration-300 group-hover:scale-105">
                        <BenefitIcon index={index} className="h-11 w-11" />
                      </div>

                      <span className="inline-flex items-center rounded-full border border-[#d6e6fa] bg-[#eaf3ff] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1665f5]">
                        {badgeNumber}
                      </span>
                    </div>

                    <div className="mt-7">
                      <div
                        aria-hidden="true"
                        className="mb-4 h-[2px] w-10 rounded-full bg-[#dceafe] transition-all duration-300 group-hover:w-16 group-hover:bg-gradient-to-r group-hover:from-[#1665f5] group-hover:to-[#14c8ff]"
                      />
                      <h3 className="font-display text-[19px] font-semibold tracking-tight text-[#071630]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#42597a]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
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
            className="group relative inline-flex h-[54px] min-w-[208px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#071630] px-8 text-[15px] font-medium text-white button-shadow transition-colors duration-200 hover:bg-[#0f2b5c]"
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

            {/* Vertical slot-flip rolling "Reserve Your Slot" -> "Let's Build" */}
            <span className="relative z-10 flex h-7 flex-col overflow-hidden leading-7">
              <span className="flex h-7 shrink-0 items-center justify-center transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Reserve Your Slot
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 shrink-0 items-center justify-center transition-transform duration-500 ease-in-out group-hover:-translate-y-full"
              >
                Let&apos;s Build
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
