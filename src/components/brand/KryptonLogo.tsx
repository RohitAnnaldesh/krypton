import * as React from "react";
import { cn } from "@/lib/utils";

export interface KryptonLogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Display format: full lockup (mark + wordmark), standalone monogram, or wordmark only */
  variant?: "full" | "mark" | "wordmark";
  /** Surface tone adaptation */
  tone?: "dark" | "light" | "mono-dark" | "mono-light";
  /** Size scale */
  size?: "sm" | "md" | "lg" | "xl";
  /** Optional subtle atomic coordinate superscript ("36") for editorial placements */
  showCoordinate?: boolean;
}

const MARK_SIZE = {
  sm: "h-6 w-6",
  md: "h-7 w-7",
  lg: "h-9 w-9",
  xl: "h-12 w-12",
} as const;

const WORDMARK_SIZE = {
  sm: "text-[15px] tracking-[0.16em]",
  md: "text-[17px] tracking-[0.18em]",
  lg: "text-[22px] tracking-[0.2em]",
  xl: "text-[30px] tracking-[0.22em]",
} as const;

const GAP_SIZE = {
  sm: "gap-2",
  md: "gap-2.5",
  lg: "gap-3",
  xl: "gap-4",
} as const;

/**
 * KRYPTON Architectural Monogram & Wordmark
 *
 * Constructed on a 32x32 geometric grid:
 * - Solid vertical pillar representing structural engineering reliability.
 * - Cantilevered diagonal arms creating a precision prism refraction notch.
 * - Single Electric Violet spectral node at the geometric intersection
 *   (subtle nod to Krypton's spectral light without literal chemistry clichés).
 */
export function KryptonLogo({
  variant = "full",
  tone = "dark",
  size = "md",
  showCoordinate = false,
  className,
  ...props
}: KryptonLogoProps) {
  const isLightInk = tone === "light" || tone === "mono-light";
  const isMono = tone === "mono-dark" || tone === "mono-light";

  const strokePrimary = isLightInk ? "#F8F8F5" : "#111522";
  const accentFill = isMono
    ? strokePrimary
    : isLightInk
      ? "#8E72F2"
      : "#7655E8";

  const frameClass = isLightInk
    ? "bg-white/[0.06] border-white/[0.12]"
    : "bg-navy border-navy";

  const markInk = isLightInk ? "#F8F8F5" : "#F8F8F5";

  return (
    <span
      className={cn(
        "inline-flex items-center select-none align-middle",
        GAP_SIZE[size],
        className
      )}
      {...props}
    >
      {variant !== "wordmark" && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-200",
            MARK_SIZE[size],
            isMono && !isLightInk && "bg-ink-primary border-ink-primary",
            isMono && isLightInk && "bg-canvas border-canvas",
            !isMono && frameClass
          )}
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
          >
            {/* Architectural vertical stem */}
            <path
              d="M8.5 7H12.25V25H8.5V7Z"
              fill={isMono && isLightInk ? "#111522" : markInk}
            />
            {/* Upper cantilevered diagonal */}
            <path
              d="M23.5 7H18.8L12.75 15.25L15.2 17.5L23.5 7Z"
              fill={isMono && isLightInk ? "#111522" : markInk}
            />
            {/* Lower structural vector */}
            <path
              d="M15.9 16.4L23.75 25H19L13.65 18.65L15.9 16.4Z"
              fill={isMono && isLightInk ? "#111522" : markInk}
            />
            {/* Krypton spectral precision node */}
            <rect
              x="12.25"
              y="14.5"
              width="3"
              height="3"
              fill={isMono && isLightInk ? "#111522" : accentFill}
            />
          </svg>
        </span>
      )}

      {variant !== "mark" && (
        <span className="inline-flex items-baseline">
          <span
            className={cn(
              "font-display font-semibold uppercase leading-none",
              WORDMARK_SIZE[size],
              isLightInk ? "text-ink-inverse" : "text-ink-primary"
            )}
          >
            KRYPTON
          </span>
          {showCoordinate && (
            <span
              className={cn(
                "ml-1 -translate-y-[0.45em] font-mono text-[10px] font-medium tracking-normal",
                isLightInk ? "text-accent-blue" : "text-accent"
              )}
              aria-hidden="true"
            >
              36
            </span>
          )}
        </span>
      )}
    </span>
  );
}
