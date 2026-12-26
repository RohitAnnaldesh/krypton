"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, Plus } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Typography";
import { Reveal } from "@/components/motion/Reveal";
import { FAQ_ITEMS, STUDIO_CONTACT } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Frequently Asked Questions — Clean Interactive Accordion
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <Section id="faq" surface="canvas" spacing="default" borderedBottom className="scroll-mt-24">
      <Container size="narrow">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Frequently Asked Questions"
            title="Clear answers before we ever start."
            description="Everything a new client usually wants to know about working with KRYPTON."
            align="center"
            className="mb-12"
          />
        </Reveal>

        <div className="divide-y divide-border rounded-[10px] border border-border bg-surface shadow-[var(--shadow-xs)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div key={item.question} className="px-6 sm:px-8">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                  >
                    <span className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink-primary transition-colors group-hover:text-accent sm:text-[18.5px]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                        isOpen
                          ? "rotate-45 border-accent bg-accent text-white"
                          : "border-border bg-canvas text-ink-secondary group-hover:border-ink-primary group-hover:text-ink-primary"
                      )}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[15px] leading-relaxed text-ink-secondary">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct Call Prompt */}
        <Reveal delay={0.08} className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <p className="text-[14px] text-ink-secondary">
            Have a specific question about your project?
          </p>
          <a
            href={STUDIO_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-[13.5px] font-medium text-ink-primary transition-colors hover:border-accent hover:text-accent"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Call {STUDIO_CONTACT.phoneDisplay}</span>
          </a>
        </Reveal>
      </Container>
    </Section>
  );
}
