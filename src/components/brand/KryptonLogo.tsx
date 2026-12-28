import * as React from "react";
import { cn } from "@/lib/utils";

export type KryptonLogoSize = "sm" | "md" | "lg" | "xl";
export type KryptonLogoVariant =
  | "inline"
  | "glyph"
  | "stacked"
  | "watermark"
  | "full"
  | "mark"
  | "wordmark";

export interface KryptonLogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Scale preset (default: "md") */
  size?: KryptonLogoSize;
  /** Lockup layout: inline (navbar/footer), glyph (icon only), stacked (brand kit), or watermark */
  variant?: KryptonLogoVariant;
  /** Render ice-white `#EAF4FF` wordmark for dark surfaces (default: false -> `#071630` midnight navy) */
  dark?: boolean;
  /** Legacy tone compatibility prop */
  tone?: "dark" | "light" | "mono-dark" | "mono-light";
  /** Legacy compatibility prop (ignored in clean lockup) */
  showCoordinate?: boolean;
}

const GLYPH_SIZES: Record<KryptonLogoSize, string> = {
  sm: "h-6 w-6",
  md: "h-7 w-7",
  lg: "h-10 w-10",
  xl: "h-14 w-14",
};

const WORDMARK_SIZES: Record<KryptonLogoSize, string> = {
  sm: "text-[15px] tracking-[0.26em]",
  md: "text-[18px] tracking-[0.26em]",
  lg: "text-[24px] tracking-[0.26em]",
  xl: "text-[32px] tracking-[0.26em]",
};

const STACKED_GLYPH_SIZES: Record<KryptonLogoSize, string> = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  xl: "h-24 w-24",
};

const INLINE_GAPS: Record<KryptonLogoSize, string> = {
  sm: "gap-2",
  md: "gap-2.5",
  lg: "gap-3.5",
  xl: "gap-4",
};

interface KryptonGlyphSvgProps {
  className?: string;
  monoColor?: string;
}

/**
 * Official faceted crystalline K SVG mark faithfully modeled on KRYPTON's brand emblem.
 * Uses `React.useId()` so multiple marks on a single page never collide on SVG `<defs>` IDs.
 */
function KryptonGlyphSvg({ className, monoColor }: KryptonGlyphSvgProps) {
  const rawId = React.useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

  const stemId = `k-stem-${uid}`;
  const armTopId = `k-arm-top-${uid}`;
  const armRibbonId = `k-arm-ribbon-${uid}`;
  const stemBevelId = `k-stem-bevel-${uid}`;
  const legTopId = `k-leg-top-${uid}`;
  const legBottomId = `k-leg-bottom-${uid}`;

  if (monoColor) {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Left vertical stem — luminous top facet */}
        <polygon points="0,0 26,0 26,42 0,100" fill={monoColor} fillOpacity="0.88" />
        {/* Upper diagonal arm — upper facet */}
        <polygon points="65,0 100,0 26,42" fill={monoColor} fillOpacity="0.96" />
        {/* Upper diagonal arm — lower ribbon sweeping to stem base */}
        <polygon points="100,0 26,79.5 0,100 26,42" fill={monoColor} fillOpacity="0.72" />
        {/* Left stem — diagonal bottom-left bevel */}
        <polygon points="0,100 26,79.5 26,100" fill={monoColor} fillOpacity="0.58" />
        {/* Lower diagonal leg — upper facet */}
        <polygon points="58.2,55.3 100,100 40.8,74" fill={monoColor} fillOpacity="0.84" />
        {/* Lower diagonal leg — lower facet */}
        <polygon points="40.8,74 100,100 64.8,100" fill={monoColor} fillOpacity="0.62" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Left stem: luminous sky-cyan top sweeping into electric blue */}
        <linearGradient
          id={stemId}
          x1="13"
          y1="0"
          x2="8"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22E0FF" />
          <stop offset="54%" stopColor="#0AB8FF" />
          <stop offset="100%" stopColor="#1665F5" />
        </linearGradient>

        {/* Upper arm top facet: crisp bright ice-cyan */}
        <linearGradient
          id={armTopId}
          x1="98"
          y1="2"
          x2="28"
          y2="41"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#26E4FF" />
          <stop offset="100%" stopColor="#0BB6FF" />
        </linearGradient>

        {/* Upper arm lower ribbon: deep electric-royal sweeping down to stem base */}
        <linearGradient
          id={armRibbonId}
          x1="92"
          y1="8"
          x2="10"
          y2="96"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1A75FF" />
          <stop offset="52%" stopColor="#1665F5" />
          <stop offset="100%" stopColor="#164BD0" />
        </linearGradient>

        {/* Left stem diagonal bottom-left dark-cobalt bevel */}
        <linearGradient
          id={stemBevelId}
          x1="26"
          y1="80"
          x2="4"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D54E8" />
          <stop offset="100%" stopColor="#1038B8" />
        </linearGradient>

        {/* Lower diagonal leg upper facet: bright sky-blue */}
        <linearGradient
          id={legTopId}
          x1="94"
          y1="94"
          x2="45"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0EC7FF" />
          <stop offset="100%" stopColor="#0095F6" />
        </linearGradient>

        {/* Lower diagonal leg lower facet: deep royal-blue */}
        <linearGradient
          id={legBottomId}
          x1="44"
          y1="76"
          x2="96"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1854E0" />
          <stop offset="100%" stopColor="#1137A8" />
        </linearGradient>
      </defs>

      {/* Anti-seam precision base underlays */}
      <path d="M0 0H26V42L65 0H100L26 79.5V100H0V0Z" fill="#1665F5" />
      <path d="M58.2 55.3L100 100H64.8L40.8 74L58.2 55.3Z" fill="#1455DF" />

      {/* Facet 1: Left vertical stem — luminous sky-cyan to electric blue */}
      <polygon points="0,0 26,0 26,42 0,100" fill={`url(#${stemId})`} />

      {/* Facet 2: Upper diagonal arm — bright ice-cyan upper facet */}
      <polygon points="65,0 100,0 26,42" fill={`url(#${armTopId})`} />

      {/* Facet 3: Upper diagonal arm — deep electric-royal lower ribbon */}
      <polygon points="100,0 26,79.5 0,100 26,42" fill={`url(#${armRibbonId})`} />

      {/* Facet 4: Stem bottom-left diagonal dark-cobalt bevel */}
      <polygon points="0,100 26,79.5 26,100" fill={`url(#${stemBevelId})`} />

      {/* Facet 5: Lower diagonal leg — sky-blue upper facet (separated by signature diagonal notch) */}
      <polygon points="58.2,55.3 100,100 40.8,74" fill={`url(#${legTopId})`} />

      {/* Facet 6: Lower diagonal leg — deep royal-blue lower facet */}
      <polygon points="40.8,74 100,100 64.8,100" fill={`url(#${legBottomId})`} />
    </svg>
  );
}

/**
 * KRYPTON Official Faceted Crystalline Brand Mark & Wordmark
 *
 * Features the multi-facet crystalline geometric `K` prism paired with the
 * wide-tracked uppercase `K R Y P T O N` display wordmark (`#071630` on light
 * surfaces, `#EAF4FF` on dark surfaces).
 * Supports `inline`, `glyph`, `stacked`, and `watermark` lockups.
 */
export function KryptonLogo({
  size = "md",
  variant = "inline",
  dark = false,
  tone,
  className,
  showCoordinate: _showCoordinate,
  ...props
}: KryptonLogoProps) {
  void _showCoordinate;

  // Normalize legacy variant names
  const resolvedVariant: "inline" | "glyph" | "stacked" | "watermark" =
    variant === "full"
      ? "inline"
      : variant === "mark"
        ? "glyph"
        : variant === "wordmark"
          ? "inline"
          : variant;

  const isInverted = dark || tone === "light" || tone === "mono-light";
  const isMonoDark = tone === "mono-dark";
  const isMonoLight = tone === "mono-light";

  const monoGlyphColor = isMonoDark
    ? "#071630"
    : isMonoLight
      ? "#EAF4FF"
      : undefined;

  const textColorClass = isInverted ? "text-[#EAF4FF]" : "text-[#071630]";

  if (resolvedVariant === "watermark") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center gap-5 sm:gap-8 select-none pointer-events-none leading-none",
          className
        )}
        {...props}
      >
        <KryptonGlyphSvg
          className="h-[clamp(4.5rem,11.5vw,10.5rem)] w-[clamp(4.5rem,11.5vw,10.5rem)] shrink-0"
          monoColor={monoGlyphColor}
        />
        <span
          className={cn(
            "font-display font-semibold uppercase tracking-[0.26em] text-[clamp(3.25rem,9.5vw,9rem)] leading-none",
            textColorClass
          )}
        >
          KRYPTON
        </span>
      </span>
    );
  }

  if (resolvedVariant === "glyph") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center select-none",
          className
        )}
        {...props}
      >
        <KryptonGlyphSvg
          className={GLYPH_SIZES[size]}
          monoColor={monoGlyphColor}
        />
      </span>
    );
  }

  if (resolvedVariant === "stacked") {
    return (
      <span
        className={cn(
          "inline-flex flex-col items-center justify-center gap-3 select-none text-center",
          className
        )}
        {...props}
      >
        <KryptonGlyphSvg
          className={STACKED_GLYPH_SIZES[size]}
          monoColor={monoGlyphColor}
        />
        <span
          className={cn(
            "font-display font-semibold uppercase leading-none pl-[0.26em]",
            WORDMARK_SIZES[size],
            textColorClass
          )}
        >
          KRYPTON
        </span>
      </span>
    );
  }

  // Default: inline lockup
  return (
    <span
      className={cn(
        "inline-flex items-center select-none align-middle",
        INLINE_GAPS[size],
        className
      )}
      {...props}
    >
      {variant !== "wordmark" && (
        <KryptonGlyphSvg
          className={cn("shrink-0", GLYPH_SIZES[size])}
          monoColor={monoGlyphColor}
        />
      )}
      <span
        className={cn(
          "font-display font-semibold uppercase leading-none",
          WORDMARK_SIZES[size],
          textColorClass
        )}
      >
        KRYPTON
      </span>
    </span>
  );
}
