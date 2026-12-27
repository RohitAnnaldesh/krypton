"use client";

import * as React from "react";
import {
  m,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Check, Circle, Sparkles } from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Reveal } from "@/components/motion/Reveal";
import { CONVEYOR_SERVICES } from "@/data/krypton";
import { cn } from "@/lib/utils";

/**
 * Orbiting-spotlight MovingBorder CTA button ("✨ Let's Connect")
 * Tracks SVG rect perimeter at 2500ms per full revolution via `getPointAtLength()`.
 */
function GlowCTA({ onClick }: { onClick: () => void }) {
  const pathRef = React.useRef<SVGRectElement | null>(null);
  const progress = useMotionValue<number>(0);
  const prefersReduced = useReducedMotion();

  useAnimationFrame((time) => {
    if (prefersReduced) return;
    const length = pathRef.current?.getTotalLength();
    if (length) {
      const pxPerMillisecond = length / 2500;
      progress.set((time * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).x ?? 0
  );
  const y = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).y ?? 0
  );

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-16 w-fit mx-auto overflow-hidden bg-transparent p-[4px] rounded-[calc(2rem*0.96)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {/* Orbiting Border Track */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[calc(2rem*0.96)] overflow-hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute h-full w-full pointer-events-none"
          width="100%"
          height="100%"
        >
          <rect
            ref={pathRef}
            fill="none"
            width="100%"
            height="100%"
            rx="30%"
            ry="30%"
          />
        </svg>

        {!prefersReduced && (
          <m.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              display: "inline-block",
              transform,
            }}
          >
            <div className="h-20 w-20 opacity-90 bg-[radial-gradient(#ffffff_40%,transparent_60%)] blur-[5px]" />
          </m.div>
        )}
      </div>

      {/* Crisp White Pill */}
      <span className="relative z-10 flex h-full w-full items-center justify-center gap-2.5 rounded-[calc(2rem*0.84)] bg-white px-7 text-[15px] font-semibold text-black shadow-sm transition-transform duration-200 group-hover:scale-[0.985]">
        <Sparkles
          className="h-4 w-4 fill-black text-black shrink-0"
          aria-hidden="true"
        />
        <span>Let&apos;s Connect</span>
      </span>
    </button>
  );
}

const SCANNER_CHARS = "KRYPTON...".split("");

function ScannerTitle() {
  const prefersReduced = useReducedMotion();
  const [cycle, setCycle] = React.useState(0);

  React.useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setCycle((c) => c + 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <span className="font-display text-sm sm:text-base font-medium tracking-wide text-white">
        KRYPTON...
      </span>
    );
  }

  return (
    <m.div
      key={cycle}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.09,
          },
        },
      }}
      className="flex items-center justify-center font-display text-sm sm:text-base font-medium tracking-wide text-white select-none"
      aria-label="KRYPTON"
    >
      {SCANNER_CHARS.map((char, idx) => (
        <m.span
          key={`${idx}-${char}`}
          variants={{
            hidden: { opacity: 0.18, y: 3 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.25, ease: "easeOut" },
            },
          }}
          className="inline-block"
        >
          {char}
        </m.span>
      ))}
    </m.div>
  );
}

function ConveyorBeltTrack({ variant }: { variant: "raw" | "processed" }) {
  const items = React.useMemo(
    () => [...CONVEYOR_SERVICES, ...CONVEYOR_SERVICES],
    []
  );

  return (
    <div
      className={cn(
        "flex w-max shrink-0 items-center animate-marquee-slide",
        variant === "raw" ? "opacity-90" : "opacity-100"
      )}
      style={{ "--duration": "26s" } as React.CSSProperties}
    >
      {items.map((label, idx) => (
        <div
          key={`${variant}-${idx}-${label}`}
          className={cn(
            "mx-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap",
            variant === "raw"
              ? "border border-dashed border-white/25 bg-[#1b1b1b] text-white/75"
              : "border border-transparent bg-[#2c2c2c] text-white"
          )}
        >
          {variant === "raw" ? (
            <Circle
              className="h-3.5 w-3.5 text-white/40 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Check
              className="h-3.5 w-3.5 text-white/90 shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Section 13 — Bottom Dark CTA Banner (#join-us)
 * Replicates CodeDale's #161616 rounded-[36px] banner with GlowCTA MovingBorder button
 * and the dual-clipped Conveyor-Belt Scanner Machine.
 */
export function JoinUsSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="join-us"
      className="bg-[#f5f5f5] px-4 sm:px-6 py-8 sm:py-12 lg:p-12 cv-auto"
    >
      <Reveal y={60} duration={0.6}>
        <div className="bg-[#161616] rounded-[36px] max-w-[1280px] mx-auto p-6 sm:p-10 lg:p-12 text-white flex flex-col justify-between gap-10 cta-shadow">
          {/* Top Headline */}
          <div className="pt-4 sm:pt-6">
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-center text-white">
              You&apos;ve reached the end — now let&apos;s start something new!
            </h3>
          </div>

          {/* Center Orbiting-Spotlight CTA */}
          <div className="flex justify-center">
            <GlowCTA onClick={() => openBooking({ source: "bottom-cta" })} />
          </div>

          {/* Bottom Conveyor-Belt Scanner Machine */}
          <div
            className="rounded-2xl p-6 sm:p-8 overflow-hidden relative"
            style={{
              background:
                "linear-gradient(rgb(33, 33, 33) 0%, rgb(28, 27, 27) 48.72%)",
            }}
          >
            <p className="text-center text-sm sm:text-base font-medium text-white/90 mb-7">
              Trust us we are good at this :)
            </p>

            <div className="relative h-16 flex items-center justify-center overflow-hidden">
              {/* Left Half: Raw Dashed Pills (Clipped 0 -> 50%) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center overflow-hidden [clip-path:inset(0_50%_0_0)]"
              >
                <ConveyorBeltTrack variant="raw" />
              </div>

              {/* Right Half: Processed Filled Checkmark Pills (Clipped 50% -> 100%) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center overflow-hidden [clip-path:inset(0_0_0_50%)]"
              >
                <ConveyorBeltTrack variant="processed" />
              </div>

              {/* Center Scanner Box with Curved White Brackets */}
              <div className="relative z-20 w-[132px] md:w-[250px] h-14 bg-[#282828] flex items-center justify-center shadow-[0_0_28px_rgba(0,0,0,0.65)]">
                {/* Left Bracket */}
                <svg
                  viewBox="0 0 12 56"
                  fill="none"
                  className="absolute -left-1.5 inset-y-0 h-full w-3 text-white pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 2C4.5 2 2 6.5 2 12v32c0 5.5 2.5 10 8 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

                <ScannerTitle />

                {/* Right Bracket */}
                <svg
                  viewBox="0 0 12 56"
                  fill="none"
                  className="absolute -right-1.5 inset-y-0 h-full w-3 text-white pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 2c5.5 0 8 4.5 8 10v32c0 5.5-2.5 10-8 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
