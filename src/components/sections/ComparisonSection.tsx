"use client";

import * as React from "react";
import { Check, Minus, X } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { Reveal } from "@/components/motion/Reveal";
import { COMPARISON_ROWS, type ComparisonStatus } from "@/data/krypton";
import { cn } from "@/lib/utils";

function MutedStatusCell({
  text,
  status,
}: {
  text: string;
  status: ComparisonStatus;
}) {
  return (
    <div className="flex items-center gap-2 md:gap-2.5 px-3.5 md:px-5 py-3.5 md:py-4 text-[13px] sm:text-[14px] leading-snug text-[#42597a]">
      <span
        className={cn(
          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          status === "cross"
            ? "bg-[#fef2f2] text-[#ef4444]/80"
            : "bg-[#eef5ff] text-[#647b9c]"
        )}
        aria-hidden="true"
      >
        {status === "cross" ? (
          <X className="h-3 w-3 stroke-[2.25]" />
        ) : (
          <Minus className="h-3 w-3 stroke-[2.25]" />
        )}
      </span>
      <span className="text-[#42597a]">{text}</span>
    </div>
  );
}

function KryptonStatusCell({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 md:gap-2.5 px-3.5 md:px-5 py-3.5 md:py-4 text-[13px] sm:text-[14px] leading-snug text-white">
      <span
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/35 text-[#38bdf8]"
        aria-hidden="true"
      >
        <Check className="h-3 w-3 stroke-[2.75]" />
      </span>
      <span className="font-medium text-white">{text}</span>
    </div>
  );
}

/**
 * Section 10 — Why Leading Teams Choose KRYPTON (#why-choose-us)
 * High-contrast White + Light-Blue + Deep Midnight Navy comparison matrix
 * featuring an elevated Deep Midnight Navy KRYPTON monolith column.
 */
export function ComparisonSection() {
  const prefersReduced = useReducedMotion();
  const rowCount = COMPARISON_ROWS.length;

  return (
    <section
      id="why-choose-us"
      className="bg-[#f4f9ff] bg-sky-wash px-5 scroll-mt-10 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Section Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <span className="inline-flex items-center rounded-full bg-[#eaf3ff] border border-[#cfe3ff] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1665f5]">
            THE DIFFERENCE
          </span>
          <h2 className="mt-4 font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#071630]">
            Why Leading Teams Choose KRYPTON
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#42597a]">
            See why ambitious teams choose KRYPTON over full-time hiring or
            traditional agencies.
          </p>
        </Reveal>

        {/* Matrix Container */}
        <div className="dashed-y-custom py-12 px-2 sm:px-6">
          <Reveal>
            <div className="mb-3 flex items-center justify-end md:hidden">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf3ff] border border-[#cfe3ff] px-3 py-1 text-[11px] font-medium text-[#1665f5]">
                Swipe to compare →
              </span>
            </div>
            <div className="overflow-x-auto pb-4">
              <div className="w-[730px] md:w-[896px] mx-auto pt-2 pb-2">
                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-[128px_220px_190px_190px] md:grid-cols-[196px_1.15fr_1fr_1fr]"
                >
                  {/* White Outer Matrix Card Backdrop (spans Criteria + all columns across data rows) */}
                  <div
                    aria-hidden="true"
                    style={{ gridRow: `2 / span ${rowCount}` }}
                    className="col-start-1 col-end-5 bg-white rounded-[32px] border border-[#d6e6fa] card-shadow z-0 pointer-events-none"
                  />

                  {/* Column 1 Soft Glacier Backdrop */}
                  <div
                    aria-hidden="true"
                    style={{ gridRow: `2 / span ${rowCount}` }}
                    className="col-start-1 col-end-2 bg-[#eef5ff] rounded-l-[32px] border-r border-[#dceafe] z-[1] pointer-events-none"
                  />

                  {/* Elevated Deep Midnight Navy Featured Column Monolith (Header + all 7 rows) */}
                  <div
                    aria-hidden="true"
                    style={{ gridRow: `1 / span ${rowCount + 1}` }}
                    className="col-start-2 col-end-3 bg-[#071630] navy-gradient-surface bg-navy-mesh text-white rounded-[24px] shadow-[0_24px_60px_-15px_rgba(7,22,48,0.4)] border border-[#2563eb]/40 z-10 -mb-2 pointer-events-none"
                  />

                  {/* Row 1: Column Headers */}
                  <div
                    aria-hidden="true"
                    style={{ gridRow: 1 }}
                    className="col-start-1"
                  />

                  {/* Featured KRYPTON Header */}
                  <div
                    style={{ gridRow: 1 }}
                    className="col-start-2 relative z-20 flex flex-col items-center justify-center gap-2.5 pt-5 pb-5 px-4 text-center border-b border-white/10"
                  >
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#7dd3fc]">
                      ★ Recommended
                    </span>
                    <div className="flex items-center justify-center gap-2">
                      <KryptonLogo variant="glyph" size="sm" />
                      <span className="font-display text-[19px] font-bold tracking-[0.08em] text-white">
                        KRYPTON
                      </span>
                    </div>
                  </div>

                  {/* Column 3 Header */}
                  <div
                    style={{ gridRow: 1 }}
                    className="col-start-3 relative z-20 flex items-end justify-center pb-5 pt-8 px-4 text-center"
                  >
                    <span className="font-display text-[15px] font-semibold text-[#071630]">
                      Hiring Employees
                    </span>
                  </div>

                  {/* Column 4 Header */}
                  <div
                    style={{ gridRow: 1 }}
                    className="col-start-4 relative z-20 flex items-end justify-center pb-5 pt-8 px-4 text-center"
                  >
                    <span className="font-display text-[15px] font-semibold text-[#071630]">
                      Other Agencies
                    </span>
                  </div>

                  {/* Comparison Rows */}
                  {COMPARISON_ROWS.map((row, idx) => {
                    const gridRow = idx + 2;
                    const isLast = idx === rowCount - 1;
                    const lightDivider = !isLast && "border-b border-[#e6f0fc]";
                    const darkDivider = !isLast && "border-b border-white/10";

                    return (
                      <React.Fragment key={row.criterion}>
                        {/* Col 1: Criteria */}
                        <div
                          style={{ gridRow }}
                          className={cn(
                            "col-start-1 relative z-20 flex items-center min-h-[70px] md:min-h-[74px] px-3.5 md:px-6 py-3.5 md:py-4 text-[13px] md:text-[14px] font-semibold text-[#071630]",
                            lightDivider
                          )}
                        >
                          {row.criterion}
                        </div>

                        {/* Col 2: KRYPTON (Featured Deep Midnight Navy) */}
                        <div
                          style={{ gridRow }}
                          className={cn(
                            "col-start-2 relative z-20 flex items-center min-h-[74px]",
                            darkDivider
                          )}
                        >
                          <KryptonStatusCell text={row.krypton.text} />
                        </div>

                        {/* Col 3: Hiring Employees */}
                        <div
                          style={{ gridRow }}
                          className={cn(
                            "col-start-3 relative z-20 flex items-center min-h-[74px] border-r border-[#eef5ff]",
                            lightDivider
                          )}
                        >
                          <MutedStatusCell
                            text={row.hiring.text}
                            status={row.hiring.status}
                          />
                        </div>

                        {/* Col 4: Other Agencies */}
                        <div
                          style={{ gridRow }}
                          className={cn(
                            "col-start-4 relative z-20 flex items-center min-h-[74px]",
                            lightDivider
                          )}
                        >
                          <MutedStatusCell
                            text={row.agencies.text}
                            status={row.agencies.status}
                          />
                        </div>
                      </React.Fragment>
                    );
                  })}
                </m.div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
