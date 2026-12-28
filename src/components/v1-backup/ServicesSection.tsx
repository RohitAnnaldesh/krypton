"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import {
  MOBILE_SERVICE_PILLS,
  SERVICES_DATA,
  type ServiceDataItem,
} from "@/data/krypton";
import { cn } from "@/lib/utils";

function ServiceDesktopTile({
  service,
  delay,
  isDesktop,
}: {
  service: ServiceDataItem;
  delay: number;
  isDesktop: boolean;
}) {
  const [hoveredThumb, setHoveredThumb] = React.useState<0 | 1 | null>(null);

  const handleEnter = (idx: 0 | 1) => {
    setHoveredThumb(idx);
  };

  const handleLeave = () => {
    setHoveredThumb(null);
  };

  return (
    <Reveal delay={delay} y={32} className="relative flex justify-center">
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0067F4] rounded-2xl px-3 py-2"
      >
        {/* Floating Large Preview Popover (mounted only while hovered) */}
        <AnimatePresence>
          {isDesktop && hoveredThumb !== null && (
            <m.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-[110%] left-1/2 -translate-x-1/2 w-[90%] min-w-[270px] h-52 z-50 rounded-2xl border-4 border-white shadow-2xl overflow-hidden bg-white"
            >
              <ShowcaseScreen screenId={service.previewIds[hoveredThumb]} />
            </m.div>
          )}
        </AnimatePresence>

        {/* Overlapping Dual Fanned Thumbnails */}
        <div className="relative mb-3.5 flex items-center justify-center transition-transform duration-300 ease-in-out group-hover:-translate-y-2">
          <div
            onMouseEnter={() => handleEnter(0)}
            onMouseLeave={handleLeave}
            className="relative z-10 w-[4.4rem] h-[3.3rem] rounded-lg border-[3px] border-white filter-shadow overflow-hidden bg-[#eef2f9] -rotate-12 translate-x-3.5 transition-transform duration-300 hover:scale-105"
          >
            {isDesktop && (
              <div className="pointer-events-none h-[220px] w-[294px] origin-top-left scale-[0.225]">
                <ShowcaseScreen screenId={service.previewIds[0]} />
              </div>
            )}
          </div>

          <div
            onMouseEnter={() => handleEnter(1)}
            onMouseLeave={handleLeave}
            className="relative w-[4.4rem] h-[3.3rem] rounded-lg border-[3px] border-white filter-shadow overflow-hidden bg-[#eef2f9] rotate-12 -translate-x-3.5 transition-transform duration-300 hover:scale-105"
          >
            {isDesktop && (
              <div className="pointer-events-none h-[220px] w-[294px] origin-top-left scale-[0.225]">
                <ShowcaseScreen screenId={service.previewIds[1]} />
              </div>
            )}
          </div>
        </div>

        {/* Service Title */}
        <span className="max-w-[210px] font-display text-[16px] font-medium leading-snug text-black transition-transform duration-300 ease-in-out group-hover:-translate-y-2 group-hover:underline underline-offset-4">
          {service.title}
        </span>
      </Link>
    </Reveal>
  );
}

/**
 * Section 8 — Solutions Tailored for Your Growth (#services)
 * Desktop: 3×3 grid of 9 linked service tiles with overlapping dual fanned thumbnails
 * and independent hover preview popovers.
 * Mobile: Centered wrapped cloud of 13 crisp white pill links.
 */
export function ServicesSection() {
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="services"
      className="bg-[#f5f5f5] px-5 scroll-mt-10 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-black">
            Solutions Tailored for Your Growth
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#50576b]">
            Discover our full-service offerings — crafted to deliver
            reliability, scalability, and results
          </p>
        </Reveal>

        <div className="dashed-y-custom">
          {/* Desktop 3×3 Fanned-Thumbnail Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-y-14 gap-x-8 py-14 px-6">
            {SERVICES_DATA.map((service, idx) => (
              <ServiceDesktopTile
                key={service.slug}
                service={service}
                delay={idx * 0.03}
                isDesktop={isDesktop}
              />
            ))}
          </div>

          {/* Mobile Centered Pill Cloud */}
          <div className="flex md:hidden flex-wrap justify-center gap-2.5 py-10 px-2">
            {MOBILE_SERVICE_PILLS.map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black card-shadow transition-transform active:scale-95"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
