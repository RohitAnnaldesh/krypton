"use client";

import * as React from "react";
import { Check, Star, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { COMPARISON_ROWS, type ComparisonStatus } from "@/data/krypton";
import { cn } from "@/lib/utils";

function StatusCell({
  text,
  status,
}: {
  text: string;
  status: ComparisonStatus;
}) {
  return (
    <div className="flex items-center gap-2.5 px-5 py-4 text-[13.5px] sm:text-[14px] leading-snug text-[#151619]">
      <span className="shrink-0" aria-hidden="true">
        {status === "check" && (
          <Check className="h-4 w-4 text-[#22c55e] stroke-[2.25]" />
        )}
        {status === "warn" && (
          <X className="h-4 w-4 text-[#a16207] stroke-[2]" />
        )}
        {status === "cross" && (
          <X className="h-4 w-4 text-[#dc2626] stroke-[2]" />
        )}
      </span>
      <span className={cn(status === "check" ? "font-medium" : "text-[#323745]")}>
        {text}
      </span>
    </div>
  );
}

/**
 * Section 10 — What Makes Us Different (Comparison Matrix)
 * Replicates CodeDale's #why-choose-us 4-column fixed-width matrix on #f0f0f0.
 */
export function ComparisonSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#f0f0f0] px-5 scroll-mt-10 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Section Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-black">
            What Makes Us Different
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#50576b]">
            Why leading businesses choose us over hiring or outsourcing elsewhere?
          </p>
        </Reveal>

        {/* Matrix Container */}
        <div className="dashed-y-custom py-12 px-2 sm:px-6">
          <Reveal>
            <div className="overflow-x-auto pb-2">
              <div className="w-[896px] mx-auto">
                {/* Column Headers */}
                <div className="grid grid-cols-[196px_1fr_1fr_1fr] items-end pb-5 px-1.5">
                  <div aria-hidden="true" />
                  <div className="flex flex-col items-center justify-end gap-1.5 text-center">
                    <Star
                      className="h-5 w-5 text-black stroke-[1.5]"
                      aria-hidden="true"
                    />
                    <span className="font-display text-[20px] font-semibold tracking-tight text-black">
                      KRYPTON
                    </span>
                  </div>
                  <div className="text-center pb-0.5">
                    <span className="font-display text-[15px] font-semibold text-black">
                      Hiring Employees
                    </span>
                  </div>
                  <div className="text-center pb-0.5">
                    <span className="font-display text-[15px] font-semibold text-black">
                      Other agencies
                    </span>
                  </div>
                </div>

                {/* Comparison Card */}
                <div className="bg-white rounded-[32px] p-1.5 card-shadow">
                  <div className="relative rounded-[28px] overflow-hidden">
                    {/* Tinted First Column */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[196px] bg-[#f6f7f9] rounded-l-[28px]"
                    />

                    <div className="relative divide-y divide-[#00000014]">
                      {COMPARISON_ROWS.map((row) => (
                        <div
                          key={row.criterion}
                          className="grid grid-cols-[196px_1fr_1fr_1fr] items-center min-h-[76px]"
                        >
                          <div className="px-6 py-4 text-[14px] font-medium text-[#151619]">
                            {row.criterion}
                          </div>
                          <StatusCell
                            text={row.krypton.text}
                            status={row.krypton.status}
                          />
                          <StatusCell
                            text={row.hiring.text}
                            status={row.hiring.status}
                          />
                          <StatusCell
                            text={row.agencies.text}
                            status={row.agencies.status}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
