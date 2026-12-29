"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { useBooking } from "@/components/context/BookingContext";
import { Reveal } from "@/components/motion/Reveal";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { SERVICES_DATA } from "@/data/krypton";
import { cn } from "@/lib/utils";

/**
 * Section — Interactive Split-Pane Capability Studio (#services)
 * Soft ice-blue #f4f9ff canvas showcasing all 9 KRYPTON capabilities.
 * Desktop: 5-col interactive selector rail paired with a 7-col Live Showcase Stage
 * (with dual live ShowcaseScreen toggle, deliverable chips, and direct booking CTA).
 * Mobile: Horizontal scrollable pill selector controlling one compact service card
 * with zero desktop ShowcaseScreen DOM mounted.
 */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [previewIdx, setPreviewIdx] = React.useState<0 | 1>(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const { openBooking } = useBooking();

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = SERVICES_DATA[activeIndex] ?? SERVICES_DATA[0];
  const activeNumber = String(activeIndex + 1).padStart(2, "0");

  const handleSelectService = (idx: number) => {
    setActiveIndex(idx);
    setPreviewIdx(0);
  };

  return (
    <section
      id="services"
      className="bg-[#f4f9ff] bg-sky-wash px-5 scroll-mt-10 cv-auto"
    >
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Section Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3ff] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1665f5] shadow-[0_2px_10px_-4px_rgba(7,22,48,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
            CAPABILITIES
          </span>
          <h2 className="mt-4 font-display text-[30px] sm:text-[34px] md:text-[40px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#071630]">
            Solutions Engineered for Your Growth
          </h2>
          <p className="mt-3 max-w-[560px] mx-auto text-[14px] md:text-[15px] leading-[1.55] text-[#42597a]">
            Select any capability below to inspect live product previews, core
            deliverables, and book a tailored discovery call.
          </p>
        </Reveal>

        <div className="dashed-y-custom">
          {/* Desktop Split-Pane Capability Studio */}
          <div className="hidden md:grid md:grid-cols-12 gap-6 py-12 px-4 lg:px-6 items-stretch">
            {/* Left 5 Cols: Interactive 01–09 Capability Selector Rail */}
            <div
              className="col-span-5 flex flex-col justify-between gap-1.5"
              role="tablist"
              aria-label="KRYPTON Capabilities"
              aria-orientation="vertical"
            >
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;
                const indexLabel = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={service.slug}
                    type="button"
                    role="tab"
                    id={`service-tab-${service.slug}`}
                    aria-selected={isActive}
                    aria-controls={`service-panel-${service.slug}`}
                    onMouseEnter={() => handleSelectService(idx)}
                    onFocus={() => handleSelectService(idx)}
                    onClick={() => handleSelectService(idx)}
                    className={cn(
                      "group relative flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1665f5]",
                      isActive
                        ? "border-[#071630] bg-[#071630] text-white shadow-lg"
                        : "border-transparent bg-white/75 text-[#071630] hover:border-[#cfe3ff] hover:bg-[#eaf3ff]"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-[12px] font-medium tabular-nums transition-colors",
                          isActive
                            ? "text-[#7dd3fc]"
                            : "text-[#647b9c] group-hover:text-[#1665f5]"
                        )}
                      >
                        {indexLabel}
                      </span>
                      <span
                        className={cn(
                          "truncate font-display text-[15px] font-semibold tracking-[-0.015em] transition-colors",
                          isActive ? "text-white" : "text-[#071630]"
                        )}
                      >
                        {service.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#14c8ff] shadow-[0_0_10px_#14c8ff]"
                        />
                      )}
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isActive
                            ? "translate-x-0.5 text-[#7dd3fc]"
                            : "text-[#647b9c] group-hover:translate-x-0.5 group-hover:text-[#1665f5]"
                        )}
                      >
                        <path
                          d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Tall Live Showcase Stage */}
            <div className="col-span-7 relative flex">
              {/* Luminous sky-blue ambient sheen behind Live Showcase Stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[42px] bg-[radial-gradient(ellipse_75%_65%_at_55%_45%,rgba(20,200,255,0.16),rgba(22,101,245,0.08)_50%,transparent_75%)] blur-2xl"
              />
              <div
                role="tabpanel"
                id={`service-panel-${active.slug}`}
                aria-labelledby={`service-tab-${active.slug}`}
                className="relative z-10 flex w-full flex-col justify-between rounded-[32px] border border-[#d6e6fa] bg-white p-6 card-shadow overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <m.div
                    key={active.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-5"
                  >
                    {/* Top Header */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3 py-1 text-[11.5px] font-semibold text-[#071630]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
                        <span className="font-mono text-[#1665f5]">
                          {activeNumber}
                        </span>
                        <span>{active.title}</span>
                      </span>

                      <Link
                        href={`/services/${active.slug}`}
                        prefetch={false}
                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1665f5] transition-colors hover:text-[#071630]"
                      >
                        <span>View full page</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    {/* Interactive Live Preview Stage (Desktop gated via isDesktop) */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#dceafe] bg-[#f4f9ff]">
                      {isDesktop && (
                        <AnimatePresence mode="wait">
                          <m.div
                            key={`${active.slug}-${previewIdx}`}
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.985 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="h-full w-full"
                          >
                            <ShowcaseScreen
                              screenId={active.previewIds[previewIdx]}
                            />
                          </m.div>
                        </AnimatePresence>
                      )}

                      {/* Subtle Preview 1 / Preview 2 Switcher Pill */}
                      <div
                        className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#071630]/85 p-1 backdrop-blur-md shadow-[0_8px_20px_-6px_rgba(7,22,48,0.55)]"
                        role="group"
                        aria-label="Switch live preview screen"
                      >
                        {([0, 1] as const).map((idx) => {
                          const selected = previewIdx === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setPreviewIdx(idx)}
                              className={cn(
                                "rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-tight transition-colors cursor-pointer",
                                selected
                                  ? "bg-[#1665f5] text-white shadow-xs"
                                  : "text-white/75 hover:text-white"
                              )}
                            >
                              View 0{idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Description & Top 4 Deliverable Chips */}
                    <div className="space-y-3.5">
                      <div>
                        <h3 className="font-display text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#071630]">
                          {active.heroHeadline}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.55] text-[#42597a]">
                          {active.shortDesc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {active.deliverables.slice(0, 4).map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-medium text-[#071630]"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1665f5]"
                            />
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf3ff] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            source: "services-studio",
                            service: active.title,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#071630] px-5 py-2.5 text-[13.5px] font-semibold text-white button-shadow transition-colors hover:bg-[#0e2752] cursor-pointer"
                      >
                        <span>Discuss {active.title}</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1665f5]/35 text-[11px] text-[#7dd3fc]"
                        >
                          ↗
                        </span>
                      </button>

                      <Link
                        href={`/services/${active.slug}`}
                        prefetch={false}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe3ff] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#071630] transition-colors hover:border-[#93c5fd] hover:bg-[#eaf3ff]"
                      >
                        <span>Explore Service</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Mobile Horizontal Pill Selector + Single Compact Service Detail Card */}
          <div className="block md:hidden py-8 px-1">
            <div
              className="flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="tablist"
              aria-label="Select a KRYPTON capability"
            >
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectService(idx)}
                    className={cn(
                      "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors",
                      isActive
                        ? "border-[#071630] bg-[#071630] text-white shadow-sm"
                        : "border-[#d6e6fa] bg-white text-[#071630]"
                    )}
                  >
                    {service.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 rounded-[26px] border border-[#d6e6fa] bg-white p-5 card-shadow">
              <AnimatePresence mode="wait">
                <m.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3ff] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1665f5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
                      {activeNumber} / 09
                    </span>
                    <span className="text-[11px] font-medium text-[#647b9c]">
                      KRYPTON Studio
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[#071630]">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#42597a]">
                    {active.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {active.deliverables.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3ff] px-3 py-1 text-[11.5px] font-medium text-[#071630]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1665f5]"
                        />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#eaf3ff] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          source: "services-studio-mobile",
                          service: active.title,
                        })
                      }
                      className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#071630] px-4 py-2.5 text-[13px] font-semibold text-white button-shadow active:scale-[0.98] transition-transform"
                    >
                      <span>Book a Call</span>
                    </button>
                    <Link
                      href={`/services/${active.slug}`}
                      prefetch={false}
                      className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1 rounded-full border border-[#cfe3ff] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#071630] active:scale-[0.98] transition-transform"
                    >
                      <span>View Details</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
