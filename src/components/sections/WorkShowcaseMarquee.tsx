"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ShowcaseScreen } from "@/components/visuals/ShowcaseScreens";
import {
  BRAND_LOGOS,
  SHOWCASE_ITEMS,
  type BrandLogo,
  type BrandMarkType,
} from "@/data/krypton";

const BRAND_ACCENTS: Record<BrandMarkType, string> = {
  shield: "#1665F5",
  crest: "#0EA5E9",
  spark: "#1D4ED8",
  pulse: "#0284C7",
  arch: "#0B2A6B",
  prism: "#14C8FF",
  orbit: "#2563EB",
  hex: "#0369A1",
  wave: "#1665F5",
  diamond: "#0EA5E9",
  cube: "#1E40AF",
  grid: "#071630",
  rings: "#1665F5",
  leaf: "#0284C7",
};

function BrandGeometricMark({
  type,
  accent,
}: {
  type: BrandMarkType;
  accent: string;
}) {
  switch (type) {
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 2.5L20 6V11.8C20 16.9 16.6 20.8 12 22C7.4 20.8 4 16.9 4 11.8V6L12 2.5Z"
            fill={accent}
            fillOpacity="0.16"
            stroke={accent}
            strokeWidth="1.8"
          />
          <path
            d="M9 12.2L11.2 14.4L15.4 9.8"
            stroke={accent}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case "crest":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M4 17L8.5 7L12 13L15.5 7L20 17H4Z"
            fill={accent}
            fillOpacity="0.2"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="5" r="1.6" fill={accent} />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 2.5L14.6 9.4L21.5 12L14.6 14.6L12 21.5L9.4 14.6L2.5 12L9.4 9.4L12 2.5Z"
            fill={accent}
          />
        </svg>
      );
    case "pulse":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect
            x="3"
            y="8"
            width="18"
            height="8"
            rx="4"
            stroke={accent}
            strokeWidth="1.9"
            fill="none"
          />
          <circle cx="8" cy="12" r="2" fill={accent} />
          <line
            x1="12"
            y1="12"
            x2="17"
            y2="12"
            stroke={accent}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M4 19V11C4 6.58 7.58 3 12 3C16.42 3 20 6.58 20 11V19H4Z"
            stroke={accent}
            strokeWidth="1.8"
            fill="none"
          />
          <line
            x1="12"
            y1="3"
            x2="12"
            y2="19"
            stroke={accent}
            strokeWidth="1.6"
          />
          <line
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            stroke={accent}
            strokeWidth="1.6"
          />
        </svg>
      );
    case "prism":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <polygon
            points="12,3 21,19 3,19"
            fill={accent}
            fillOpacity="0.16"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="12"
            y1="3"
            x2="12"
            y2="19"
            stroke={accent}
            strokeWidth="1.6"
          />
        </svg>
      );
    case "orbit":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill={accent} />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.5"
            transform="rotate(-28 12 12)"
            stroke={accent}
            strokeWidth="1.7"
            fill="none"
          />
        </svg>
      );
    case "hex":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <polygon
            points="12,2.5 20,7.2 20,16.8 12,21.5 4,16.8 4,7.2"
            stroke={accent}
            strokeWidth="1.8"
            fill={accent}
            fillOpacity="0.14"
          />
          <circle cx="12" cy="12" r="2.6" fill={accent} />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M3 14C5.5 10 8.5 10 11 14C13.5 18 16.5 18 21 12"
            stroke={accent}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M3 9.5C5.5 6.5 8.5 6.5 11 9.5C13.5 12.5 16.5 12.5 21 7.5"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.55"
            fill="none"
          />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect
            x="12"
            y="3"
            width="12.7"
            height="12.7"
            rx="2.5"
            transform="rotate(45 12 3)"
            stroke={accent}
            strokeWidth="1.8"
            fill={accent}
            fillOpacity="0.15"
          />
        </svg>
      );
    case "cube":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            stroke={accent}
            strokeWidth="1.8"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L20 7.5M12 12L4 7.5M12 12V21"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" fill={accent} />
          <rect
            x="13.5"
            y="4"
            width="6.5"
            height="6.5"
            rx="1.5"
            fill={accent}
            fillOpacity="0.45"
          />
          <rect
            x="4"
            y="13.5"
            width="6.5"
            height="6.5"
            rx="1.5"
            fill={accent}
            fillOpacity="0.45"
          />
          <rect
            x="13.5"
            y="13.5"
            width="6.5"
            height="6.5"
            rx="1.5"
            fill={accent}
          />
        </svg>
      );
    case "rings":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle
            cx="9.5"
            cy="12"
            r="5.5"
            stroke={accent}
            strokeWidth="1.8"
            fill="none"
          />
          <circle
            cx="14.5"
            cy="12"
            r="5.5"
            stroke={accent}
            strokeWidth="1.8"
            fill="none"
          />
        </svg>
      );
    case "leaf":
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M19.5 4.5C12.5 4.5 6.5 8.2 5.5 16.5C5.3 18.2 6.8 19.7 8.5 19.5C16.8 18.5 19.5 12.5 19.5 4.5Z"
            fill={accent}
            fillOpacity="0.18"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7 18L15 10"
            stroke={accent}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function BrandLogoTile({ logo }: { logo: BrandLogo }) {
  const accent = BRAND_ACCENTS[logo.markType];
  return (
    <div className="group/tile flex shrink-0 cursor-default items-center gap-2.5 px-2 py-2 transition-transform duration-300 ease-out hover:-translate-y-1">
      <span className="opacity-65 saturate-0 contrast-90 transition-all duration-300 ease-out group-hover/tile:opacity-100 group-hover/tile:saturate-100 group-hover/tile:contrast-100">
        <BrandGeometricMark type={logo.markType} accent={accent} />
      </span>
      <span className="font-display whitespace-nowrap text-[17px] font-semibold tracking-[-0.025em] text-[#556d90] transition-colors duration-300 group-hover/tile:text-[#071630]">
        {logo.name}
      </span>
    </div>
  );
}

const HOMEPAGE_SHOWCASE_ITEMS = SHOWCASE_ITEMS.slice(0, 6);

export function WorkShowcaseMarquee() {
  return (
    <div className="bg-gradient-to-b from-white via-[#f7fbff] to-white">
      {/* Section 2: Full-bleed Selected Work Showcase Marquee */}
      <section aria-label="Selected work" className="relative py-4 md:py-7">
        {/* Soft gallery white edge fades on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-white via-white/80 to-transparent md:block lg:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-white via-white/80 to-transparent md:block lg:w-32"
        />

        <div
          className="group relative flex gap-[var(--gap)] overflow-hidden py-3"
          style={
            {
              "--duration": "42s",
              "--gap": "1.5rem",
            } as React.CSSProperties
          }
        >
          {/* Track 1 */}
          <div className="animate-marquee flex shrink-0 items-center gap-[var(--gap)] will-change-transform group-hover:[animation-play-state:paused]">
            {HOMEPAGE_SHOWCASE_ITEMS.map((item) => (
              <Link
                key={`t1-${item.id}`}
                href="/playground"
                prefetch={false}
                aria-label={`View ${item.title} in KRYPTON playground`}
                className="block aspect-[16/10] w-[300px] shrink-0 rounded-[24px] border border-[#dceafe] bg-white p-1.5 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9ec5fe] md:w-[460px] md:rounded-[34px] lg:w-[520px]"
              >
                <div className="h-full w-full overflow-hidden rounded-[19px] bg-[#f4f9ff] md:rounded-[28px]">
                  <ShowcaseScreen
                    screenId={item.id}
                    compact
                    className="h-full w-full"
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* Track 2 (seamless loop clone) */}
          <div
            aria-hidden="true"
            className="animate-marquee flex shrink-0 items-center gap-[var(--gap)] will-change-transform group-hover:[animation-play-state:paused]"
          >
            {HOMEPAGE_SHOWCASE_ITEMS.map((item) => (
              <Link
                key={`t2-${item.id}`}
                href="/playground"
                prefetch={false}
                tabIndex={-1}
                className="block aspect-[16/10] w-[300px] shrink-0 rounded-[24px] border border-[#dceafe] bg-white p-1.5 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9ec5fe] md:w-[460px] md:rounded-[34px] lg:w-[520px]"
              >
                <div className="h-full w-full overflow-hidden rounded-[19px] bg-[#f4f9ff] md:rounded-[28px]">
                  <ShowcaseScreen
                    screenId={item.id}
                    compact
                    className="h-full w-full"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Centered Floating Deep-Navy Pill with Luminous Cyan→Royal-Blue Aura */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center md:bottom-7">
          <Link
            href="/playground"
            className="rainbow-btn animate-rainbow pointer-events-auto group inline-flex h-12 items-center gap-2 rounded-full bg-[#071630] px-6 text-sm font-medium text-white shadow-[0_18px_38px_-12px_rgba(7,22,48,0.45)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <Sparkles
              className="relative z-10 h-4 w-4 text-[#7dd3fc] transition-transform duration-300 group-hover:rotate-12"
              aria-hidden="true"
            />
            <span className="relative z-10">Explore 3D Playground</span>
          </Link>
        </div>
      </section>

      {/* Section 3: 14-Logo Client Brand Marquee Strip on Clean White / Ice-Blue Band */}
      <section
        id="brand-carousel"
        aria-label="Client brands"
        className="relative overflow-hidden border-t border-[#e6f0fc] bg-white py-8 md:py-10"
      >
        {/* Subtle centered ice-blue architectural tint that fades cleanly to white at the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 100% at 50% 50%, rgba(234, 243, 255, 0.85), rgba(244, 249, 255, 0.4) 60%, transparent 88%)",
          }}
        />

        {/* Left & Right Soft White Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/85 to-transparent md:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/85 to-transparent md:w-36"
        />

        <div
          className="group/brands flex gap-[var(--gap)] overflow-hidden"
          style={
            {
              "--duration": "80s",
              "--gap": "3.5rem",
            } as React.CSSProperties
          }
        >
          {/* Logo Track 1 */}
          <div className="animate-marquee flex shrink-0 items-center gap-[var(--gap)] will-change-transform">
            {BRAND_LOGOS.map((logo) => (
              <BrandLogoTile key={`b1-${logo.id}`} logo={logo} />
            ))}
          </div>

          {/* Logo Track 2 */}
          <div
            aria-hidden="true"
            className="animate-marquee flex shrink-0 items-center gap-[var(--gap)] will-change-transform"
          >
            {BRAND_LOGOS.map((logo) => (
              <BrandLogoTile key={`b2-${logo.id}`} logo={logo} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
