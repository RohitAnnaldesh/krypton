"use client";

import * as React from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FAQ_ITEMS, type FaqDataItem } from "@/data/krypton";
import { cn } from "@/lib/utils";

function FounderAvatar({ item }: { item: FaqDataItem }) {
  const isRohit = item.founderName === "Rohit";
  const avatarBg = isRohit ? "#1665F5" : "#071630";
  const collarFill = isRohit ? "#071630" : "#1665F5";

  return (
    <a
      href={item.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.founderName} (${item.founderRole}) on LinkedIn`}
      className="relative group/avatar shrink-0 mb-1 block focus-visible:rounded-full"
    >
      {/* Desktop Hover Easter-Egg Greeting Pill — anchored cleanly left/outside the white answer bubble */}
      <div
        className={cn(
          "hidden lg:flex items-center gap-1 whitespace-nowrap rounded-full bg-[#071630] text-[#eaf4ff] border border-[#1e4280]/60 px-3 py-1.5 text-xs font-medium shadow-[0_10px_24px_-6px_rgba(7,22,48,0.4)] pointer-events-none",
          "absolute -top-11 right-1 z-20 origin-bottom-right",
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
        className="w-9 h-9 rounded-full overflow-hidden border-2 border-white ring-1 ring-[#cfe3ff] shadow-sm flex items-center justify-center transition-transform duration-300 group-hover/avatar:scale-110"
        style={{ backgroundColor: avatarBg }}
      >
        <svg
          viewBox="0 0 36 36"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="36" height="36" fill={avatarBg} />
          {/* Subtle collar/shoulders */}
          <path
            d="M7 36c1.5-6.5 5.8-9.5 11-9.5s9.5 3 11 9.5"
            fill={collarFill}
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
              fill="#0B1933"
            />
          ) : (
            <path
              d="M11.5 15c.2-4.6 3.1-7.4 6.5-7.4 3.7 0 6.5 2.8 6.5 7.4-.9-1.9-2.8-2.6-6.5-2.6-3.4 0-5.4.8-6.5 2.6z"
              fill="#132547"
            />
          )}
          {/* Minimalist glasses for Rohit */}
          {isRohit && (
            <g stroke="#071630" strokeWidth="1" fill="none">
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
 * Conversational iMessage-style accordion in KRYPTON's White · Light Blue · Dark Blue palette
 * with Q1 open by default, independent toggles, spring +/- buttons, origin-top-left answer bubbles,
 * and alternating founder avatars with crisp zero-overlap desktop hover greetings.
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
    <section id="faq" className="bg-[#f4f9ff] bg-sky-wash px-5 scroll-mt-10 cv-auto">
      <div className="max-w-[1100px] mx-auto dashed-x-custom">
        {/* Heading */}
        <Reveal className="pt-16 pb-12 px-4 text-center">
          <span className="inline-flex items-center rounded-full bg-[#eaf3ff] border border-[#cfe3ff] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1665f5]">
            ANSWERS
          </span>
          <h2 className="mt-4 font-display text-[32px] md:text-[40px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#071630]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 max-w-[540px] mx-auto text-[14px] md:text-[15px] leading-[1.6] text-[#42597a]">
            Curiosity leads to clarity. Here are straight answers on how we
            architect, design, and ship digital products.
          </p>
        </Reveal>

        {/* Inner Architectural Column */}
        <div className="dashed-y-custom">
          <Reveal
            y={70}
            duration={0.4}
            className="max-w-[720px] mx-auto dashed-x-custom px-4 sm:px-8 py-12 space-y-5"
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
                        "w-10 h-10 shrink-0 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 origin-center",
                        "group-hover/faq:scale-105 group-hover/faq:-rotate-12",
                        isOpen
                          ? "bg-[#1665f5] hover:bg-[#0f4fd1] text-white shadow-[0_8px_18px_-4px_rgba(22,101,245,0.45)]"
                          : "bg-white border border-[#c7dcf7] text-[#071630] hover:border-[#1665f5]/50 hover:text-[#1665f5]"
                      )}
                    >
                      {isOpen ? (
                        <Minus
                          className="w-4 h-4 stroke-[2.25]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="w-4 h-4 stroke-[2.25]"
                          aria-hidden="true"
                        />
                      )}
                    </m.button>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className={cn(
                        "max-w-[calc(100%-3.25rem)] rounded-l-3xl rounded-tr-3xl rounded-br-md px-5 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-[15px] font-medium text-left cursor-pointer transition-all duration-200",
                        isOpen
                          ? "bg-[#071630] text-white shadow-[0_12px_28px_-10px_rgba(7,22,48,0.35)]"
                          : "bg-[#e6f1ff] hover:bg-[#dcebff] text-[#071630] border border-[#d6e6fa]/80"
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

                        <div className="max-w-[468px] rounded-e-3xl rounded-tl-3xl rounded-bl-md bg-white border border-[#dceafe] p-5 card-shadow">
                          <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#283e5e]">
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
