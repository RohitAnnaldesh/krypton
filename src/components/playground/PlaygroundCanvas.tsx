"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  MessageCircle,
  Move,
  Sparkles,
  X,
} from "lucide-react";
import {
  FEATURED_WORKS,
  KRYPTON_CONTACT,
  SHOWCASE_ITEMS,
  type ShowcaseItem,
} from "@/data/krypton";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import { useBooking } from "@/components/context/BookingContext";

interface GridConfig {
  cols: number;
  rows: number;
  tileW: number;
  tileH: number;
  gapX: number;
  gapY: number;
  isFast2D: boolean;
}

const FEATURED_SLUG_SET = new Set(FEATURED_WORKS.map((w) => w.slug));

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function positiveMod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function getGridConfig(width: number, isCoarseOrReduced: boolean): GridConfig {
  if (width < 768) {
    return {
      cols: 5,
      rows: 5,
      tileW: 288,
      tileH: 186,
      gapX: 22,
      gapY: 22,
      isFast2D: true,
    };
  }
  return {
    cols: 6,
    rows: 4,
    tileW: width >= 1280 ? 520 : 440,
    tileH: width >= 1280 ? 326 : 278,
    gapX: width >= 1280 ? 64 : 48,
    gapY: width >= 1280 ? 58 : 44,
    isFast2D: isCoarseOrReduced,
  };
}

export function PlaygroundCanvas() {
  const { openBooking } = useBooking();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const tileRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedItem, setSelectedItem] = React.useState<ShowcaseItem | null>(null);
  const [isDraggingUI, setIsDraggingUI] = React.useState(false);
  const [config, setConfig] = React.useState<GridConfig>({
    cols: 6,
    rows: 4,
    tileW: 520,
    tileH: 326,
    gapX: 64,
    gapY: 58,
    isFast2D: false,
  });

  // Mutable physics state kept out of React renders for locked 60-120fps rAF updates
  const physicsRef = React.useRef({
    offsetX: 0,
    offsetY: 0,
    vx: 0,
    vy: 0,
    isPointerDown: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    vw: 1440,
    vh: 900,
    initialized: false,
  });

  // Build deterministic tile list covering the full wrapped grid without adjacent duplicates
  const tiles = React.useMemo(() => {
    const list: { key: string; col: number; row: number; item: ShowcaseItem }[] = [];
    const stride = config.cols === 6 ? 5 : 4;
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.cols; col++) {
        const idx = (row * stride + col) % SHOWCASE_ITEMS.length;
        list.push({
          key: `${row}-${col}-${config.cols}`,
          col,
          row,
          item: SHOWCASE_ITEMS[idx],
        });
      }
    }
    return list;
  }, [config.cols, config.rows]);

  // Responsive viewport + coarse-pointer / reduced-motion detection
  React.useEffect(() => {
    const updateViewport = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const next = getGridConfig(vw, coarse || reduced);

      physicsRef.current.vw = vw;
      physicsRef.current.vh = vh;

      // Center row 1, col 1 nicely in the dead-center of the viewport on first load
      if (!physicsRef.current.initialized) {
        const cellW = next.tileW + next.gapX;
        const cellH = next.tileH + next.gapY;
        physicsRef.current.offsetX = -cellW * 1.0 + vw * 0.5 - next.tileW * 0.5;
        physicsRef.current.offsetY = -cellH * 1.0 + vh * 0.5 - next.tileH * 0.5;
        physicsRef.current.initialized = true;
      }

      setConfig(next);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Lock body scroll while inside the full-viewport 3D canvas
  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Main requestAnimationFrame loop: inertia + infinite modulo wrap + 3D spherical projection
  React.useEffect(() => {
    let rafId = 0;
    const cellW = config.tileW + config.gapX;
    const cellH = config.tileH + config.gapY;
    const totalW = config.cols * cellW;
    const totalH = config.rows * cellH;
    const friction = 0.92;

    const tick = () => {
      const p = physicsRef.current;

      if (!p.isPointerDown) {
        if (Math.abs(p.vx) > 0.05 || Math.abs(p.vy) > 0.05) {
          p.offsetX += p.vx;
          p.offsetY += p.vy;
          p.vx *= friction;
          p.vy *= friction;
        } else {
          p.vx = 0;
          p.vy = 0;
        }
      }

      const halfW = Math.max(p.vw * 0.5, 1);
      const halfH = Math.max(p.vh * 0.5, 1);

      for (let i = 0; i < tiles.length; i++) {
        const el = tileRefs.current[i];
        if (!el) continue;

        const { col, row } = tiles[i];
        const rawX = col * cellW + p.offsetX;
        const rawY = row * cellH + p.offsetY;

        // Wrap around viewport center so tiles seamlessly recycle off-screen
        const wrappedCenterX =
          positiveMod(rawX + config.tileW * 0.5 - halfW + totalW * 0.5, totalW) -
          totalW * 0.5 +
          halfW;
        const wrappedCenterY =
          positiveMod(rawY + config.tileH * 0.5 - halfH + totalH * 0.5, totalH) -
          totalH * 0.5 +
          halfH;

        const left = wrappedCenterX - config.tileW * 0.5;
        const top = wrappedCenterY - config.tileH * 0.5;

        if (config.isFast2D) {
          // Pure GPU 2D transform for silky 60fps on mobile & reduced-motion
          el.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
        } else {
          // Desktop 3D Spherical Perspective projection
          const dx = wrappedCenterX - halfW;
          const dy = wrappedCenterY - halfH;
          const nx = clamp(dx / halfW, -1.5, 1.5);
          const ny = clamp(dy / halfH, -1.5, 1.5);
          const dist = Math.hypot(nx, ny);
          const distScale = Math.max(0.86, 1 - dist * 0.045);
          const rotX = 20 * ny;
          const rotY = -20 * nx;

          el.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${distScale.toFixed(3)})`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [config, tiles]);

  // Wheel & trackpad 2D scrolling + keyboard navigation
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (selectedItem) return;
      e.preventDefault();
      const p = physicsRef.current;
      // Smoothly impulse velocity for buttery trackpad & wheel inertia
      p.offsetX -= e.deltaX * 0.85;
      p.offsetY -= e.deltaY * 0.85;
      p.vx = clamp(-e.deltaX * 0.22, -45, 45);
      p.vy = clamp(-e.deltaY * 0.22, -45, 45);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedItem) {
        setSelectedItem(null);
        return;
      }
      if (selectedItem) return;
      const p = physicsRef.current;
      const step = 28;
      if (e.key === "ArrowLeft") p.vx += step;
      else if (e.key === "ArrowRight") p.vx -= step;
      else if (e.key === "ArrowUp") p.vy += step;
      else if (e.key === "ArrowDown") p.vy -= step;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      el.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedItem) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const p = physicsRef.current;
    p.isPointerDown = true;
    p.pointerId = e.pointerId;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.dragDistance = 0;
    p.vx = 0;
    p.vy = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.isPointerDown || p.pointerId !== e.pointerId) return;

    const deltaX = e.clientX - p.lastX;
    const deltaY = e.clientY - p.lastY;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.dragDistance += Math.hypot(deltaX, deltaY);

    if (p.dragDistance > 4 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDraggingUI(true);
    }

    p.offsetX += deltaX;
    p.offsetY += deltaY;
    p.vx = deltaX * 0.85;
    p.vy = deltaY * 0.85;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.isPointerDown || p.pointerId !== e.pointerId) return;
    p.isPointerDown = false;
    p.pointerId = -1;
    setIsDraggingUI(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleTileClick = (item: ShowcaseItem) => {
    if (physicsRef.current.dragDistance > 8) return;
    setSelectedItem(item);
  };

  const hasCaseStudy = selectedItem
    ? FEATURED_SLUG_SET.has(selectedItem.slug)
    : false;

  return (
    <>
      <div className="fixed inset-0 overflow-hidden bg-[#f5f5f5] select-none">
      {/* Subtle 32px Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dot-grid-bg opacity-45"
      />

      {/* Interactive Infinite 3D Spherical Surface */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="application"
        aria-label="Interactive 3D KRYPTON portfolio showcase wall. Drag or scroll in any direction to explore projects."
        className={`absolute inset-0 touch-none ${
          isDraggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {tiles.map((tile, index) => (
          <button
            key={tile.key}
            ref={(node) => {
              tileRefs.current[index] = node;
            }}
            type="button"
            onClick={() => handleTileClick(tile.item)}
            aria-label={`Preview ${tile.item.title} — ${tile.item.category}`}
            style={{
              width: config.tileW,
              height: config.tileH,
              willChange: "transform",
              transformOrigin: "center center",
            }}
            className="group absolute left-0 top-0 rounded-[28px] bg-white p-2 text-left shadow-[0_12px_36px_-14px_rgba(15,25,62,0.16),0_1px_3px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.04] transition-shadow duration-200 hover:shadow-[0_24px_54px_-16px_rgba(0,103,244,0.22)] focus-visible:outline-2 focus-visible:outline-[#0067F4]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[21px] bg-[#f6f7f9]">
              <ShowcaseScreen screenId={tile.item.id} compact={config.tileW < 340} />

              {/* Crisp Hover Overlay Chip */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-white/92 px-3.5 py-2.5 opacity-0 shadow-md backdrop-blur-md transition-all duration-200 translate-y-1.5 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[#111827]">
                    {tile.item.title}
                  </p>
                  <p className="truncate text-[11px] font-medium text-[#50576b]">
                    {tile.item.category} · {tile.item.metrics}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#151619] text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Floating Top Pill: ← Back | KRYPTON */}
      <header className="pointer-events-none fixed inset-x-0 top-5 z-30 flex justify-center px-4">
        <div className="pointer-events-auto inline-flex items-center gap-3.5 rounded-full border border-black/[0.06] bg-white/95 px-4 py-2.5 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.14)] backdrop-blur-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-medium text-[#111827] transition-colors hover:bg-black/5 hover:text-[#0067F4]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Link>

          <span className="h-5 w-px bg-black/10" aria-hidden="true" />

          <Link
            href="/"
            aria-label="KRYPTON Home"
            className="pr-1 transition-opacity hover:opacity-85"
          >
            <KryptonLogo size="sm" variant="inline" />
          </Link>
        </div>
      </header>

      {/* Floating Bottom Instruction Pill */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#151619]/92 px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <Move className="h-4 w-4 text-white/80" aria-hidden="true" />
          <span>Scroll/drag to move</span>
        </div>
      </div>
      </div>

      {/* Project Quick-Preview Modal (rendered outside fixed canvas stacking context so z-[65] layers cleanly above CookieBanner z-50) */}
      <AnimatePresence>
        {selectedItem && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="playground-modal-title"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-black/[0.06] bg-white p-4 sm:p-6 shadow-2xl"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-sm ring-1 ring-black/10 transition-colors hover:bg-[#151619] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Preview Stage */}
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#f6f7f9] ring-1 ring-black/[0.05]">
                <ShowcaseScreen screenId={selectedItem.id} />
              </div>

              {/* Project Details */}
              <div className="mt-5 px-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf2ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0067F4]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {selectedItem.category}
                  </span>
                  <span className="rounded-full bg-[#f0f0f0] px-3 py-1 text-xs font-medium text-[#323745]">
                    {selectedItem.metrics}
                  </span>
                  <span className="font-mono text-xs text-[#6b7280]">
                    {selectedItem.domain}
                  </span>
                </div>

                <h2
                  id="playground-modal-title"
                  className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111827]"
                >
                  {selectedItem.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#0067F4]">
                  {selectedItem.highlight} — {selectedItem.tagline}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#50576b]">
                  {selectedItem.description}
                </p>

                {/* Modal Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const category = selectedItem.category;
                      setSelectedItem(null);
                      openBooking({
                        source: "playground-preview",
                        service: category,
                      });
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#151619] px-5 py-3 text-sm font-medium text-white button-shadow transition-colors hover:bg-[#2a2c32]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Book a 30-Min call</span>
                  </button>

                  {hasCaseStudy && (
                    <Link
                      href={`/projects/${selectedItem.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-3 text-sm font-medium text-[#111827] transition-colors hover:border-[#0067F4] hover:text-[#0067F4]"
                    >
                      <span>View Case Study</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}

                  <a
                    href={KRYPTON_CONTACT.getWhatsAppUrl(
                      `Hi KRYPTON, I saw ${selectedItem.title} in your Playground and would love to build something similar.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
