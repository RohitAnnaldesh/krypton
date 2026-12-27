"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { ServiceFaqItem } from "@/data/krypton";

export function ServiceFaqAccordion({ items }: { items: ServiceFaqItem[] }) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <div className="mx-auto max-w-2xl space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[26px] border border-black/[0.06] bg-white card-shadow"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-display text-[16px] font-semibold text-[#111827] sm:text-[17px]">
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? "bg-[#151619] text-white"
                    : "bg-[#f0f0f0] text-[#111827]"
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-black/[0.05] px-6 pb-5 pt-4 text-[15px] leading-relaxed text-[#50576b]">
                    {item.answer}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
