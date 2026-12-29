"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ShowcaseScreen, WorkInsetCard } from "@/components/visuals/ShowcaseScreens";
import { FEATURED_WORKS } from "@/data/krypton";

/**
 * Section 9 — Our Works (#our-works)
 * Preserves the exact 2×2 tall aspect-[4/5] icy-blue gradient case study showcase
 * with ambient #1665f5 blur orb, oversized browser mockup, floating inset detail card,
 * and frosted bottom title bar — harmonized to KRYPTON's White / Light-Blue / Dark-Blue system.
 */
export function OurWorksSection() {
  return (
    <section
      id="our-works"
      className="bg-white bg-krypton-atmosphere px-5 scroll-mt-10 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#071630]">
            Our Works
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#42597a]">
            Still confused about us? Our Work Speaks for Itself
          </p>
        </Reveal>

        {/* Cards Grid */}
        <div className="dashed-y-custom px-2 sm:px-6">
          <Reveal>
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7 py-12">
              {FEATURED_WORKS.map((work, index) => {
                const href =
                  index === 3 ? "/playground" : `/projects/${work.slug}`;

                return (
                  <Link
                    key={work.slug}
                    href={href}
                    className="aspect-[4/5] rounded-[36px] overflow-hidden relative group block border border-[#dceafe] shadow-[0_1px_0_rgba(255,255,255,0.8),0_18px_44px_-16px_rgba(7,22,48,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1665f5]"
                    style={{
                      background:
                        "linear-gradient(165deg, #ffffff 0%, #eef5ff 55%, #dcebff 100%)",
                    }}
                  >
                    {/* Ambient Top-Right #1665f5 Blur Orb */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#1665f5] opacity-20 group-hover:opacity-35 blur-3xl transition-opacity duration-500"
                    />

                    {/* Subtle Dot Pattern */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 dot-grid-bg opacity-[0.22]"
                    />

                    {/* Top-Left Glass Category Pill */}
                    <div className="relative z-10 pt-5 pl-5 sm:pt-6 sm:pl-6">
                      <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm border border-[#cfe3ff] px-3.5 py-1.5 tracking-[0.16em] text-[11px] font-semibold uppercase text-[#071630] shadow-xs">
                        {work.category}
                      </span>
                    </div>

                    {/* Oversized Browser Mockup */}
                    <div className="absolute left-[7%] top-[16%] w-[112%] aspect-[16/10] rounded-[18px] overflow-hidden shadow-[0_28px_50px_-20px_rgba(7,22,48,0.36)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02] will-change-transform">
                      <ShowcaseScreen screenId={work.screenId} />
                    </div>

                    {/* Floating Inset Detail Card + Deep-Navy Sparkle Caption Pill */}
                    <div className="absolute bottom-[19%] right-[6%] z-10 w-[58%] flex flex-col items-center transition-transform duration-500 ease-out group-hover:-translate-y-2.5 will-change-transform">
                      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#071630] text-white px-3 py-1 text-[10.5px] sm:text-[11px] font-medium border border-[#38bdf8]/25 shadow-md whitespace-nowrap">
                        <Sparkles
                          className="h-3 w-3 text-[#38bdf8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{work.insetCaption}</span>
                      </div>
                      <WorkInsetCard screenId={work.screenId} />
                    </div>

                    {/* Bottom Frosted White Bar */}
                    <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between bg-white/90 md:bg-white/85 md:backdrop-blur-md rounded-full px-5 py-3 border border-[#dceafe] shadow-[0_8px_24px_-8px_rgba(7,22,48,0.12)]">
                      <span className="font-display text-[16px] md:text-[18px] font-medium text-[#071630]">
                        {work.name}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#071630] text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#1665f5]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
