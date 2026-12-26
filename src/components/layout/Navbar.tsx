"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { useBooking } from "@/components/context/BookingContext";
import { Container } from "@/components/ui/Layout";
import { NAV_LINKS, STUDIO_CONTACT } from "@/data/site";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * KRYPTON Floating Pill Navigation System
 *
 * - Left: KRYPTON architectural mark + wordmark.
 * - Center: Floating frosted pill nav with active scroll-spy indicator.
 * - Right: Direct tap-to-call number (xl+) + signature high-contrast "Book a Call" pill CTA.
 * - Mobile: Full-height intentional drawer with 1-tap Call and Book a Call triggers.
 */
export function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("");
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for center pill navigation
  React.useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock background scroll & handle Escape on mobile menu
  React.useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveId(href);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
        <Container size="wide" className="pt-3.5 sm:pt-4">
          <div
            className={cn(
              "pointer-events-auto flex h-[60px] items-center justify-between gap-4 rounded-full px-3 sm:px-4 transition-all duration-300 ease-[var(--ease-editorial)]",
              scrolled
                ? "bg-canvas/75 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none"
                : "bg-transparent"
            )}
          >
            {/* Left: Brand Lockup */}
            <Link
              href="#top"
              onClick={() => handleNavClick("")}
              aria-label="KRYPTON — Home"
              className={cn(
                "inline-flex shrink-0 items-center rounded-full px-3 py-2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                scrolled && "lg:bg-surface/90 lg:border lg:border-border lg:shadow-[var(--shadow-xs)] lg:backdrop-blur-md"
              )}
            >
              <KryptonLogo variant="full" tone="dark" size="sm" showCoordinate />
            </Link>

            {/* Center: Floating White Pill Navigation (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className={cn(
                "hidden items-center gap-1 rounded-full border border-border bg-surface/95 p-1.5 backdrop-blur-md transition-shadow duration-300 lg:flex",
                scrolled ? "shadow-[var(--shadow-md)]" : "shadow-[var(--shadow-sm)]"
              )}
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      isActive
                        ? "text-ink-primary"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="kr-nav-pill"
                        transition={{ duration: 0.25, ease: MOTION_EASE.editorial }}
                        className="absolute inset-0 -z-10 rounded-full bg-surface-subtle border border-border"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Direct Phone + High-Contrast "Book a Call" Pill CTA */}
            <div className="flex items-center gap-2.5">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className={cn(
                  "hidden h-10 items-center gap-2 rounded-full border border-border bg-surface/90 px-4 text-[13px] font-medium text-ink-primary backdrop-blur-md transition-colors duration-200 hover:border-ink-primary hover:bg-surface xl:inline-flex",
                  scrolled && "shadow-[var(--shadow-xs)]"
                )}
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => openBooking()}
                className="group hidden h-11 items-center gap-2.5 rounded-full bg-navy pl-5 pr-2 text-[13.5px] font-medium tracking-[-0.01em] text-white shadow-[var(--shadow-sm)] transition-all duration-200 ease-[var(--ease-ui)] hover:bg-[#1C2236] hover:shadow-[var(--shadow-md)] active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex cursor-pointer"
              >
                <span>Book a Call</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white transition-colors duration-200 group-hover:bg-accent">
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>

              {/* Mobile Quick Call Icon */}
              <a
                href={STUDIO_CONTACT.phoneHref}
                aria-label={`Call KRYPTON at ${STUDIO_CONTACT.phoneDisplay}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink-primary shadow-[var(--shadow-xs)] transition-colors hover:border-accent hover:text-accent sm:hidden"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-expanded={mobileOpen}
                aria-controls="krypton-mobile-nav"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink-primary shadow-[var(--shadow-xs)] transition-colors hover:border-ink-primary lg:hidden cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-[18px] w-[18px]" aria-hidden="true" />
                ) : (
                  <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="krypton-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASE.ui }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas pt-[84px] lg:hidden"
          >
            <Container className="flex flex-1 flex-col justify-between py-6">
              <nav aria-label="Mobile primary navigation" className="border-t border-border">
                {NAV_LINKS.map((item) => {
                  const isActive = activeId === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="group flex min-h-[58px] items-center justify-between border-b border-border py-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "type-meta text-[12px]",
                            isActive ? "text-accent" : "text-ink-muted"
                          )}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-[22px] font-medium tracking-[-0.02em] text-ink-primary">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-accent" />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-8 space-y-3 pb-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBooking();
                  }}
                  className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white cursor-pointer"
                >
                  <span>Book a 30-Min Call</span>
                  <ArrowUpRight className="h-4 w-4 text-accent-blue" />
                </button>

                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="flex h-[50px] w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-[14.5px] font-medium text-ink-primary"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  <span>Call {STUDIO_CONTACT.phoneDisplay}</span>
                </a>

                <div className="flex items-center justify-between pt-3 text-[11.5px] text-ink-muted font-mono">
                  <span>KRYPTON DIGITAL STUDIO</span>
                  <span className="text-accent">KR · 36</span>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
