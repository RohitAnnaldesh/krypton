"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { useBooking } from "@/components/context/BookingContext";

const CONSENT_STORAGE_KEY = "krypton_cookie_consent";

/**
 * Floating bottom-right cookie consent card matching CodeDale's privacy banner.
 * Appears on first visit until Accepted/Rejected, persists in localStorage,
 * and can be reopened anytime via Footer's "Cookie preferences" button.
 */
export function CookieBanner() {
  const { cookieOpen, setCookieOpen } = useBooking();

  React.useEffect(() => {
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
  }, [setCookieOpen]);

  const handleChoice = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors
    }
    setCookieOpen(false);
  };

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
          className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-black/5 bg-white p-5 shadow-lg sm:left-auto sm:max-w-sm"
        >
          <h3 className="font-display text-[15px] font-semibold text-[#151619]">
            <span aria-hidden="true" className="mr-1.5">
              🍪
            </span>
            We value your privacy!
          </h3>

          <p className="mt-2 text-[13px] leading-relaxed text-[#323745]">
            Our website uses analytics cookies to understand how you interact
            with it. Tracking is enabled only if you accept, and you can change
            your choice anytime from &ldquo;Cookie preferences&rdquo; in the
            footer.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="cursor-pointer rounded-lg bg-black px-4 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#2a2c32]"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="cursor-pointer rounded-lg bg-black px-4 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#2a2c32]"
            >
              Reject all
            </button>
          </div>

          <div className="mt-3 flex items-center gap-4 text-[12px] text-[#50576b]">
            <Link
              href="/legal/privacy-policy"
              className="transition-colors hover:text-[#151619]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-of-service"
              className="transition-colors hover:text-[#151619]"
            >
              Terms of Service
            </Link>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
