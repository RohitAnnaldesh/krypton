"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import { KRYPTON_CONTACT } from "@/data/krypton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Services", href: "/#services", prefetch: false },
  { label: "Our Work", href: "/playground" },
  { label: "Achievements", href: "/#achievements", prefetch: false },
  { label: "FAQs", href: "/#faq", prefetch: false },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Floating 3-part desktop navbar + in-place expanding mobile pill drawer.
 * Automatically hides on `/playground` and `/v1-backup` (which render their own navbars).
 */
export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Close mobile drawer on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape or resize to desktop
  React.useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  // /playground and /v1-backup render their own dedicated chrome
  if (pathname === "/playground" || pathname?.startsWith("/v1-backup")) {
    return null;
  }

  return (
    <header className="pointer-events-none fixed top-4 left-0 right-0 z-40 px-4 md:px-6 lg:px-10">
      {/* Desktop 3-Part Split */}
      <div className="mx-auto hidden h-[54px] max-w-[1360px] items-center justify-between gap-3 md:flex lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand Lockup Pill */}
        <Link
          href="/"
          aria-label="KRYPTON — Home"
          className="pointer-events-auto inline-flex items-center justify-self-start rounded-full border border-[#d6e6fa] bg-white/90 px-4 py-2 shadow-[0_8px_30px_-10px_rgba(7,22,48,0.12)] backdrop-blur-md transition-all duration-200 hover:bg-white"
        >
          <KryptonLogo variant="inline" size="md" />
        </Link>

        {/* Center: Floating White Glass Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-0.5 justify-self-center rounded-full border border-[#d6e6fa] bg-white/90 px-2 py-1 shadow-[0_8px_30px_-10px_rgba(7,22,48,0.12)] backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href === "/#services" && pathname?.startsWith("/services"));

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={"prefetch" in item ? item.prefetch : undefined}
                className={cn(
                  "relative inline-flex items-center justify-center rounded-full px-3 py-2 text-[13.5px] font-medium text-[#071630] transition-colors duration-200 lg:px-4 lg:text-[14px]",
                  "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:transition-colors before:duration-200 before:content-['']",
                  isActive
                    ? "before:bg-[#eaf3ff]"
                    : "before:bg-[#eaf3ff]/0 hover:before:bg-[#eaf3ff]"
                )}
              >
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Deep Midnight-Navy Pill "Book a Call" CTA */}
        <button
          type="button"
          onClick={() => openBooking({ source: "navbar" })}
          className="button-shadow group pointer-events-auto inline-flex cursor-pointer items-center gap-3 justify-self-end rounded-full bg-[#071630] py-1.5 pl-5 pr-2 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#0e2752]"
        >
          <span>Book a Call</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#38bdf8]/35 bg-[#1665f5]/25 text-[#7dd3fc] transition-transform duration-200 group-hover:scale-105">
            <ArrowRight
              className="h-4 w-4 -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      {/* Mobile: Single Full-Width Frosted White Rounded Pill Expanding In-Place */}
      <div className="pointer-events-auto w-full md:hidden">
        <div className="w-full overflow-hidden rounded-[24px] border border-[#d6e6fa] bg-white/95 shadow-[0_8px_30px_-10px_rgba(7,22,48,0.12)] backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-2.5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="KRYPTON — Home"
              className="inline-flex items-center py-0.5"
            >
              <KryptonLogo variant="inline" size="sm" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#eaf3ff] text-[#071630] transition-colors duration-200 hover:bg-[#dcebff] active:bg-[#cfe3ff]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {mobileOpen && (
              <m.div
                id="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden border-t border-[#eaf3ff]"
              >
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col px-4 pb-5 pt-2"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive =
                      item.href === pathname ||
                      (item.href === "/#services" &&
                        pathname?.startsWith("/services"));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={"prefetch" in item ? item.prefetch : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-xl px-3 py-2.5 text-[16px] font-medium text-[#071630] transition-colors hover:bg-[#f4f9ff] hover:text-[#1665f5]",
                          isActive && "bg-[#eaf3ff]/70 text-[#1665f5]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                  <div className="mt-3 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openBooking({ source: "mobile-navbar" });
                      }}
                      className="button-shadow inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#071630] py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#0e2752]"
                    >
                      <span>Book a Call</span>
                      <ArrowRight
                        className="h-4 w-4 -rotate-45 text-[#7dd3fc]"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={KRYPTON_CONTACT.getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#cfe3ff] bg-[#f4f9ff] py-2.5 text-[14px] font-medium text-[#071630] transition-colors duration-200 hover:bg-[#eaf3ff]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#1665f5]"
                        aria-hidden="true"
                      />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </nav>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
