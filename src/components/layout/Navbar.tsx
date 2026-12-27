"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/playground" },
  { label: "Achievements", href: "/#achievements" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Floating 3-part desktop navbar + in-place expanding mobile pill drawer.
 * Automatically hides on `/playground`, which renders its own dedicated floating pill.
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

  // /playground uses its own floating "← Back | KRYPTON" bar
  if (pathname === "/playground") {
    return null;
  }

  return (
    <header className="pointer-events-none fixed top-4 left-0 right-0 z-40 px-4 md:px-0">
      {/* Desktop 3-Part Split */}
      <div className="relative hidden h-[52px] items-center justify-center md:flex">
        {/* Left: Brand Lockup */}
        <Link
          href="/"
          aria-label="KRYPTON — Home"
          className="pointer-events-auto absolute left-5 top-1/2 -translate-y-1/2 rounded-full py-1 transition-opacity duration-200 hover:opacity-90 lg:left-14"
        >
          <KryptonLogo variant="inline" size="sm" />
        </Link>

        {/* Center: Floating White Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-black/[0.04] bg-white px-2 py-1 shadow-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href === "/#services" && pathname?.startsWith("/services"));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative inline-flex items-center justify-center rounded-full px-4 py-2 text-[14px] font-medium text-[#151619] transition-colors duration-200",
                  "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:transition-colors before:duration-200 before:content-['']",
                  isActive
                    ? "before:bg-black/5"
                    : "before:bg-black/0 hover:before:bg-black/5"
                )}
              >
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Dark Pill "Book a Call" CTA */}
        <button
          type="button"
          onClick={() => openBooking({ source: "navbar" })}
          className="button-shadow group pointer-events-auto absolute right-5 top-1/2 inline-flex -translate-y-1/2 cursor-pointer items-center gap-3 rounded-full bg-[#151619] py-1.5 pl-5 pr-2 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#2a2c32] lg:right-14"
        >
          <span>Book a Call</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#545557] bg-[#333437] transition-transform duration-200 group-hover:scale-105">
            <ArrowRight
              className="h-4 w-4 -rotate-45 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      {/* Mobile: Single Full-Width White Rounded Pill Expanding In-Place */}
      <div className="pointer-events-auto w-full md:hidden">
        <div className="w-full overflow-hidden rounded-[24px] border border-black/[0.04] bg-white shadow-md">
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
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-[#151619] transition-colors duration-200 active:bg-gray-200"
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
                className="overflow-hidden"
              >
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col px-5 pb-5 pt-1"
                >
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2.5 text-[16px] font-medium text-[#151619] transition-colors hover:text-[#0067F4]"
                    >
                      {item.label}
                    </Link>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openBooking({ source: "mobile-navbar" });
                    }}
                    className="mt-3 w-full cursor-pointer rounded-full border border-gray-300 bg-[#f5f5f5] py-3 text-center text-[15px] font-medium text-[#151619] transition-colors duration-200 hover:border-[#151619] hover:bg-[#151619] hover:text-white"
                  >
                    Book a Call
                  </button>
                </nav>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
