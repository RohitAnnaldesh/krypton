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
import { ArrowUpRight, MessageCircle, Phone, Sparkles } from "lucide-react";
import { useBooking } from "@/components/context/BookingContext";
import { Reveal } from "@/components/motion/Reveal";
import { CONVEYOR_SERVICES, KRYPTON_CONTACT } from "@/data/krypton";
import { cn } from "@/lib/utils";

/**
 * Subtle geometric faceted-K watermark glint echoing KRYPTON's crystalline polygon mark.
 */
function FacetedKWatermark() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -right-12 -top-10 sm:right-4 sm:-top-6 w-[250px] sm:w-[330px] lg:w-[390px] h-auto opacity-[0.075]"
    >
      {/* Left stem luminous cyan-to-blue facet */}
      <polygon points="14,12 34,12 34,46 14,88" fill="#22E0FF" />
      {/* Left stem lower cobalt bevel */}
      <polygon points="14,88 34,46 34,88" fill="#1854E0" />
      {/* Upper diagonal arm bright ice-cyan facet */}
      <polygon points="34,46 65,12 88,12" fill="#26E4FF" />
      {/* Upper diagonal arm electric royal ribbon */}
      <polygon points="88,12 34,68 34,46" fill="#1A75FF" />
      {/* Lower diagonal leg sky-blue upper facet */}
      <polygon points="59,53 88,88 46,67" fill="#0EC7FF" />
      {/* Lower diagonal leg deep royal lower facet */}
      <polygon points="46,67 88,88 63,88" fill="#1137A8" />
    </svg>
  );
}

/**
 * Orbiting-Spotlight MovingBorder CTA ("✨ Book a 30-Min Call")
 * Tracks SVG rect perimeter at 2500ms per full revolution via `getPointAtLength()`.
 */
function GlowCTA({ onClick }: { onClick: () => void }) {
  const pathRef = React.useRef<SVGRectElement | null>(null);
  const progress = useMotionValue<number>(0);
  const prefersReduced = useReducedMotion();

  useAnimationFrame((time) => {
    if (prefersReduced) return;
    const length = pathRef.current?.getTotalLength();
    if (length && length > 0) {
      const pxPerMillisecond = length / 2500;
      progress.set((time * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(progress, (val) => {
    const el = pathRef.current;
    const len = el?.getTotalLength();
    if (!el || !len) return 0;
    return el.getPointAtLength(val % len).x;
  });

  const y = useTransform(progress, (val) => {
    const el = pathRef.current;
    const len = el?.getTotalLength();
    if (!el || !len) return 0;
    return el.getPointAtLength(val % len).y;
  });

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-16 w-fit overflow-hidden bg-[#0c234a]/80 p-[3.5px] rounded-[calc(2rem*0.96)] border border-[#38bdf8]/25 cursor-pointer group shadow-[0_14px_34px_-10px_rgba(20,200,255,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8]"
    >
      {/* Orbiting Cyan-White Spotlight Track */}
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
            <div className="h-24 w-24 opacity-95 bg-[radial-gradient(circle,#ffffff_0%,#38bdf8_42%,rgba(22,101,245,0.45)_64%,transparent_76%)] blur-[5px]" />
          </m.div>
        )}
      </div>

      {/* Crisp Pure White Pill */}
      <span className="relative z-10 flex h-full w-full items-center justify-center gap-2.5 rounded-[calc(2rem*0.84)] bg-white px-7 text-[15px] font-semibold text-[#071630] shadow-sm transition-all duration-200 group-hover:scale-[0.985] group-hover:bg-[#f4f9ff]">
        <Sparkles
          className="h-4 w-4 fill-[#1665f5] text-[#1665f5] shrink-0"
          aria-hidden="true"
        />
        Book a 30-Min Call
      </span>
    </button>
  );
}

const SCANNER_CHARS = "KRYPTON...".split("");
const CONVEYOR_TRACK_ITEMS = [...CONVEYOR_SERVICES, ...CONVEYOR_SERVICES];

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
      <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-white">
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
      className="flex items-center justify-center font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-white select-none"
      aria-label="KRYPTON"
    >
      {SCANNER_CHARS.map((char, idx) => (
        <m.span
          key={`${idx}-${char}`}
          variants={{
            hidden: { opacity: 0.2, y: 3, color: "#7dd3fc" },
            visible: {
              opacity: 1,
              y: 0,
              color: "#ffffff",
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
  const isRaw = variant === "raw";

  return (
    <div
      className={cn(
        "flex w-max shrink-0 items-center animate-marquee-slide",
        isRaw ? "opacity-90" : "opacity-100"
      )}
      style={{ "--duration": "26s" } as React.CSSProperties}
    >
      {CONVEYOR_TRACK_ITEMS.map((label, idx) => (
        <div
          key={`${variant}-${idx}-${label}`}
          className={cn(
            "mx-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap",
            isRaw
              ? "border border-dashed border-[#38bdf8]/25 bg-[#081732]/90 text-[#8cb4e8]"
              : "bg-[#1665f5]/25 border border-[#38bdf8]/40 text-white shadow-[0_0_18px_-6px_rgba(56,189,248,0.4)]"
          )}
        >
          {isRaw ? (
            <span
              className="h-2 w-2 rounded-full border border-[#38bdf8]/45 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <span
              className="text-[#38bdf8] text-xs font-bold leading-none drop-shadow-[0_0_6px_rgba(56,189,248,0.75)] shrink-0"
              aria-hidden="true"
            >
              ✓
            </span>
          )}
          {label}
        </div>
      ))}
    </div>
  );
}

/**
 * Section 13 — Signature Deep Midnight Navy Architectural Closing Monument (#join-us)
 * Features ambient sky-cyan radial lighting, faceted-K watermark glint, orbiting cyan-white GlowCTA,
 * direct WhatsApp & phone contact links, and the dual-clipped Blue-Light Conveyor-Belt Scanner Machine.
 */
export function JoinUsSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="join-us"
      className="bg-[#ffffff] bg-krypton-atmosphere px-4 sm:px-6 py-10 sm:py-14 lg:p-14 cv-auto"
    >
      <Reveal y={60} duration={0.6}>
        <div className="bg-[#071630] navy-gradient-surface bg-navy-mesh rounded-[36px] max-w-[1280px] mx-auto p-6 sm:p-10 lg:p-14 text-white border border-[#1e4280]/60 cta-shadow relative overflow-hidden flex flex-col justify-between gap-10">

          {/* Ambient Top-Center Sky-Cyan Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(20, 200, 255, 0.16), transparent 70%)",
            }}
          />

          {/* Top Specular Edge Glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 sm:inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/45 to-transparent"
          />

          {/* Faint Geometric Faceted-K Watermark Glint */}
          <FacetedKWatermark />

          {/* Top Eyebrow & Monumental Headline */}
          <div className="relative z-10 flex flex-col items-center text-center pt-2 sm:pt-4">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-[#38bdf8]/30 text-[#7dd3fc] text-xs font-medium tracking-[0.14em] uppercase px-3.5 py-1 rounded-full">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]"
                aria-hidden="true"
              />
              READY WHEN YOU ARE
            </span>

            <h3 className="mt-5 font-display text-2xl sm:text-3xl lg:text-[42px] leading-[1.15] font-semibold tracking-tight text-center text-white max-w-2xl mx-auto">
              You&apos;ve reached the end — now let&apos;s build something
              unforgettable.
            </h3>
          </div>

          {/* Dual Effortless Contact Row + Direct Phone Line */}
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full">
              <GlowCTA onClick={() => openBooking({ source: "bottom-cta" })} />

              <a
                href={KRYPTON_CONTACT.getWhatsAppUrl(
                  "Hi KRYPTON, I'd like to discuss building a product together."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-16 items-center justify-center gap-2.5 rounded-full bg-white/10 hover:bg-white/[0.16] border border-white/20 hover:border-[#38bdf8]/45 px-6 py-4 text-[15px] font-medium text-white backdrop-blur-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#38bdf8] shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                Chat on WhatsApp
                <ArrowUpRight
                  className="h-4 w-4 text-white/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[#a5c8f5]/85 flex items-center justify-center gap-1.5 flex-wrap text-center">
              Or call us directly at
              <a
                href={KRYPTON_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#7dd3fc] underline decoration-[#38bdf8]/45 underline-offset-4 transition-colors"
              >
                <Phone
                  className="h-3.5 w-3.5 text-[#38bdf8]"
                  aria-hidden="true"
                />
                {KRYPTON_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Bottom Blue-Light Conveyor-Belt Scanner Machine */}
          <div className="relative z-10 rounded-2xl p-6 sm:p-8 overflow-hidden bg-[#040d1d]/80 border border-[#38bdf8]/15">
            <p className="text-center text-sm sm:text-[15px] font-medium text-[#a5c8f5] mb-7">
              Trust us — we engineer this end to end
            </p>

            <div className="relative h-16 flex items-center justify-center overflow-hidden">
              {/* Left & Right Soft Edge Fade Masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#040d1d] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#040d1d] to-transparent"
              />

              {/* Left Half: Raw Navy Dashed Pills (Clipped 0 -> 50%) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center overflow-hidden [clip-path:inset(0_50%_0_0)]"
              >
                <ConveyorBeltTrack variant="raw" />
              </div>

              {/* Right Half: Processed Royal/Sky Filled Checkmark Pills (Clipped 50% -> 100%) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center overflow-hidden [clip-path:inset(0_0_0_50%)]"
              >
                <ConveyorBeltTrack variant="processed" />
              </div>

              {/* Center #091c3d Scanner Box Framed by Glowing Sky-Cyan/White Curved Brackets */}
              <div className="relative z-20 w-[136px] md:w-[250px] h-14 rounded-lg bg-[#091c3d] border border-[#38bdf8]/25 flex items-center justify-center shadow-[0_0_30px_rgba(20,200,255,0.2),0_0_24px_rgba(4,13,29,0.92)]">
                {/* Ambient Internal Scanner Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-lg"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(56, 189, 248, 0.16), transparent 72%)",
                  }}
                />

                {/* Left Curved Glowing Bracket */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1 inset-y-0.5 w-2.5 rounded-l-[10px] border-l-2 border-y-2 border-[#7dd3fc] shadow-[-2px_0_10px_rgba(56,189,248,0.65)]"
                />

                <div className="relative z-10">
                  <ScannerTitle />
                </div>

                {/* Right Curved Glowing Bracket */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 inset-y-0.5 w-2.5 rounded-r-[10px] border-r-2 border-y-2 border-[#7dd3fc] shadow-[2px_0_10px_rgba(56,189,248,0.65)]"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
