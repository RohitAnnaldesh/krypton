"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { useBooking } from "@/components/context/BookingContext";

const CONSENT_STORAGE_KEY = "krypton_cookie_consent";

/**
 * Floating bottom-right cookie consent card in White & Light-Blue theme.
 * Appears on first visit until Accepted/Rejected, persists in localStorage,
 * auto-hides on `/v1-backup`, and can be reopened anytime via Footer's "Cookie preferences".
 */
export function CookieBanner() {
  const pathname = usePathname();
  const { cookieOpen, setCookieOpen } = useBooking();
  const isV1Backup = pathname?.startsWith("/v1-backup");

  React.useEffect(() => {
    if (isV1Backup) return;
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => {
          setCookieOpen(true);
        }, 700);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, [isV1Backup, setCookieOpen]);

  const handleChoice = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors
    }
    setCookieOpen(false);
  };

  if (isV1Backup) {
    return null;
  }

  return (
    <AnimatePresence>
      {cookieOpen && (
        <m.aside
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed bottom-3 right-3 z-50 w-[calc(100vw-24px)] max-w-[300px] rounded-2xl border border-[#d6e6fa] bg-white/95 px-3 py-2.5 shadow-[0_14px_36px_-12px_rgba(7,22,48,0.18)] backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-[12.5px] font-semibold leading-none text-[#071630]">
              <span aria-hidden="true" className="mr-1">
                🍪
              </span>
              We value your privacy
            </h3>
            <Link
              href="/legal/privacy-policy"
              className="text-[11px] font-medium leading-none text-[#1665f5] transition-colors hover:underline"
            >
              Privacy
            </Link>
          </div>

          <p className="mt-1 text-[11.5px] leading-snug text-[#42597a]">
            Analytics cookies run only if accepted. Change anytime in the
            footer.
          </p>

          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="cursor-pointer rounded-full bg-[#071630] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#0d254e]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="cursor-pointer rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3 py-1.5 text-xs font-medium text-[#071630] transition-colors duration-200 hover:bg-[#dcebff]"
            >
              Decline
            </button>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
