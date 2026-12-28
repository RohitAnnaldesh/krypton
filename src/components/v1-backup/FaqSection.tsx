"use client";

import * as React from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FAQ_ITEMS, type FaqDataItem } from "@/data/krypton";
import { cn } from "@/lib/utils";

function FounderAvatar({ item }: { item: FaqDataItem }) {
  const isRohit = item.founderName === "Rohit";
  return (
    <a
      href={item.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.founderName} (${item.founderRole}) on LinkedIn`}
      className="relative group/avatar shrink-0 mb-1 block"
    >
      {/* Desktop Hover Easter-Egg Greeting Pill */}
      <div
        className={cn(
          "hidden lg:flex items-center gap-1 whitespace-nowrap rounded-full bg-[#161616] text-white px-3 py-1.5 text-xs font-medium shadow-lg pointer-events-none",
          "absolute -top-11 right-2 z-20 origin-bottom-right",
          "opacity-0 translate-y-4 scale-50 blur-[6px] -rotate-[28deg]",
          "group-hover/avatar:opacity-100 group-hover/avatar:translate-y-0 group-hover/avatar:scale-100 group-hover/avatar:blur-none",
          isRohit
            ? "group-hover/avatar:-rotate-[10deg]"
            : "group-hover/avatar:-rotate-[14deg]",
          "transition-all duration-300 ease-out"
        )}
      >
        <span>{item.greeting}</span>
      </div>

      {/* Stylized Circular Avatar */}
      <div
        className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm flex items-center justify-center transition-transform duration-300 group-hover/avatar:scale-110"
        style={{ backgroundColor: item.avatarBg }}
      >
        <svg
          viewBox="0 0 36 36"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="36" height="36" fill={item.avatarBg} />
          {/* Subtle collar/shoulders */}
          <path
            d="M7 36c1.5-6.5 5.8-9.5 11-9.5s9.5 3 11 9.5"
            fill={isRohit ? "#151619" : "#0067F4"}
          />
          {/* Head */}
          <circle
            cx="18"
            cy="15"
            r="6.2"
            fill={isRohit ? "#D19766" : "#DCAA7B"}
          />
          {/* Hair */}
          {isRohit ? (
            <path
              d="M11.6 14.5c0-4.2 2.8-7 6.4-7s6.4 2.8 6.4 7c-.8-2-2.6-3.1-6.4-3.1s-5.6 1.1-6.4 3.1z"
              fill="#18181B"
            />
          ) : (
            <path
              d="M11.5 15c.2-4.6 3.1-7.4 6.5-7.4 3.7 0 6.5 2.8 6.5 7.4-.9-1.9-2.8-2.6-6.5-2.6-3.4 0-5.4.8-6.5 2.6z"
              fill="#27272A"
            />
          )}
          {/* Minimalist glasses for Rohit */}
          {isRohit && (
            <g stroke="#151619" strokeWidth="1" fill="none">
              <rect x="13.6" y="13.6" width="3.4" height="2.4" rx="0.8" />
              <rect x="19" y="13.6" width="3.4" height="2.4" rx="0.8" />
              <line x1="17" y1="14.7" x2="19" y2="14.7" />
            </g>
          )}
          {/* Subtle smile */}
          <path
            d="M16 18.2c.6.6 1.3.9 2 .9s1.4-.3 2-.9"
            stroke="#5C3A21"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </a>
  );
}

/**
 * Section 12 — Chat-Bubble FAQ (#faq)
 * Replicates CodeDale's iMessage-style conversational accordion with independent toggles
 * (Q1 open by default), spring +/- button, origin-top-left answer bubble, and founder avatar hover easter egg.
 */
export function FaqSection() {
  const prefersReduced = useReducedMotion();
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>(() => ({
    [FAQ_ITEMS[0].id]: true,
  }));

  const toggleItem = React.useCallback((id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  return (
    <section id="faq" className="bg-[#f5f5f5] px-5 scroll-mt-10 cv-auto">
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <h2 className="font-display text-[32px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-black">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.5] text-[#50576b]">
            We Get It—Curiosity Leads to Success! Got questions? That&apos;s a
            great sign. Here are some
          </p>
        </Reveal>

        {/* Inner Architectural Column */}
        <div className="dashed-y-custom">
          <Reveal
            y={70}
            duration={0.4}
            className="max-w-[700px] mx-auto dashed-x-custom px-4 sm:px-8 py-12 space-y-5"
          >
            {FAQ_ITEMS.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-btn-${item.id}`;

              return (
                <div key={item.id} className="w-full">
                  {/* Right-Aligned Question Row */}
                  <div className="group/faq flex items-center justify-end gap-3">
                    <m.button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-label={
                        isOpen
                          ? `Collapse answer for ${item.question}`
                          : `Expand answer for ${item.question}`
                      }
                      onClick={() => toggleItem(item.id)}
                      whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 15,
                      }}
                      className={cn(
                        "w-10 h-10 shrink-0 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200 origin-center",
                        "group-hover/faq:scale-105 group-hover/faq:-rotate-12 transition-transform duration-300",
                        isOpen
                          ? "bg-[#161616] text-white"
                          : "bg-white border border-[#dbdbdb] text-black"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </m.button>

                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={cn(
                        "rounded-l-3xl rounded-tr-3xl px-6 py-4 text-sm sm:text-base font-medium text-left cursor-pointer transition-colors duration-200",
                        isOpen
                          ? "bg-[#161616] text-white"
                          : "bg-[#e9e9e9] text-black hover:bg-[#e1e1e1]"
                      )}
                    >
                      {item.question}
                    </button>
                  </div>

                  {/* Left-Aligned Answer Bubble */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0 }
                        }
                        animate={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 1, scale: 1 }
                        }
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 0,
                                transition: { duration: 0.25, ease: "easeIn" },
                              }
                        }
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{ transformOrigin: "top left" }}
                        className="flex items-end gap-3 mt-4"
                      >
                        <FounderAvatar item={item} />

                        <div className="max-w-[447px] rounded-e-3xl rounded-tl-2xl bg-white p-5 card-shadow">
                          <p className="text-[14px] sm:text-[15px] leading-[1.55] text-[#151619]">
                            {item.answer}
                          </p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
