"use client";

import * as React from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useBooking } from "@/components/context/BookingContext";

/**
 * Global smooth-scroll controller powered by Lenis with a GPU-composited top
 * reading progress indicator.
 *
 * - Skips Lenis on `/playground`, `prefers-reduced-motion: reduce`, and coarse
 *   touch pointers so mobile devices keep native 120Hz hardware scrolling.
 * - Intercepts same-page `#anchor` (and `/#anchor` on `/`) links to glide with
 *   a sticky-header offset (`-88px`).
 * - Automatically pauses/resumes scrolling when the booking modal opens/closes.
 * - Updates the 2px top progress bar purely via DOM ref (`scaleX`) for zero
 *   React re-renders.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();
  const { isOpen } = useBooking();

  const lenisRef = React.useRef<Lenis | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);
  const isOpenRef = React.useRef(isOpen);

  const isPlayground = pathname === "/playground";

  React.useEffect(() => {
    isOpenRef.current = isOpen;
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (isPlayground) {
      return;
    }

    const setProgress = (value: number) => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const clamped = Number.isFinite(value)
        ? Math.min(1, Math.max(0, value))
        : 0;
      bar.style.transform = `scaleX(${clamped})`;
    };

    const computeNativeProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return window.scrollY / scrollable;
    };

    setProgress(computeNativeProgress());

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion || isCoarsePointer) {
      let nativeRafId = 0;
      const handleNativeScroll = () => {
        if (nativeRafId) return;
        nativeRafId = window.requestAnimationFrame(() => {
          nativeRafId = 0;
          setProgress(computeNativeProgress());
        });
      };

      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      window.addEventListener("resize", handleNativeScroll, { passive: true });

      return () => {
        if (nativeRafId) {
          window.cancelAnimationFrame(nativeRafId);
        }
        window.removeEventListener("scroll", handleNativeScroll);
        window.removeEventListener("resize", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    if (isOpenRef.current) {
      lenis.stop();
    }

    const unsubscribeScroll = lenis.on("scroll", (instance) => {
      setProgress(instance.progress);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest?.<HTMLAnchorElement>(
        'a[href^="#"], a[href^="/#"]'
      );
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      let hash: string | null = null;
      if (href.startsWith("#")) {
        hash = href;
      } else if (href.startsWith("/#") && pathname === "/") {
        hash = href.slice(1);
      }

      if (!hash || hash.length <= 1) return;

      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep raw hash fragment if URI decoding fails
      }

      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      lenis.scrollTo(el, { offset: -88, duration: 1.1 });

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      unsubscribeScroll();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [pathname, isPlayground]);

  if (isPlayground) {
    return null;
  }

  return (
    <div
      ref={progressBarRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#14c8ff] via-[#1665f5] to-[#071630] pointer-events-none"
      style={{ transform: "scaleX(0)", willChange: "transform" }}
    />
  );
}
