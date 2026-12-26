"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";

/**
 * Restrained floating quick-call & WhatsApp pill that fades in softly once
 * the visitor scrolls past the hero, ensuring a new customer can make a call
 * from anywhere on the page in a single tap.
 */
export function FloatingCallDock() {
  const [visible, setVisible] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: MOTION_EASE.editorial }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-border-strong bg-surface/95 p-1.5 shadow-[var(--shadow-md)] backdrop-blur-md"
        >
          <a
            href={STUDIO_CONTACT.phoneHref}
            aria-label={`Call KRYPTON at ${STUDIO_CONTACT.phoneDisplay}`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-4 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-accent"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{STUDIO_CONTACT.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a
            href={STUDIO_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message KRYPTON on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-ink-primary transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
