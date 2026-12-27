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
  /** Render crisp white mark + wordmark for dark surfaces (default: false -> #0067F4 brand blue) */
  dark?: boolean;
  /** Legacy tone compatibility prop */
  tone?: "dark" | "light" | "mono-dark" | "mono-light";
  /** Legacy compatibility prop (ignored in new clean wordmark) */
  showCoordinate?: boolean;
}

const GLYPH_SIZES: Record<KryptonLogoSize, string> = {
  sm: "h-6 w-6",
  md: "h-7 w-7",
  lg: "h-10 w-10",
  xl: "h-14 w-14",
};

const WORDMARK_SIZES: Record<KryptonLogoSize, string> = {
  sm: "text-[17px] tracking-[-0.03em]",
  md: "text-[20px] tracking-[-0.035em]",
  lg: "text-[28px] tracking-[-0.04em]",
  xl: "text-[38px] tracking-[-0.04em]",
};

const STACKED_GLYPH_SIZES: Record<KryptonLogoSize, string> = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  xl: "h-24 w-24",
};

function KryptonGlyphSvg({
  className,
  color,
  innerCut,
}: {
  className?: string;
  color: string;
  innerCut: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dynamic precision arc / orbital frame */}
      <path
        d="M20 3.5C29.1127 3.5 36.5 10.8873 36.5 20C36.5 29.1127 29.1127 36.5 20 36.5C12.712 36.5 6.526 31.775 4.33 25.22L9.82 23.38C11.24 27.64 15.26 30.7 20 30.7C25.91 30.7 30.7 25.91 30.7 20C30.7 14.09 25.91 9.3 20 9.3C15.26 9.3 11.24 12.36 9.82 16.62L4.33 14.78C6.526 8.225 12.712 3.5 20 3.5Z"
        fill={color}
      />
      {/* Precision geometric K core */}
      <circle cx="14.5" cy="20" r="8.5" fill={color} />
      {/* Sculpted 4-point spark / K prism cut inside core */}
      <path
        d="M11.6 15.2H14.1V18.85L17.4 15.2H20.3L16.35 19.65L20.55 24.8H17.55L14.1 20.55V24.8H11.6V15.2Z"
        fill={innerCut}
      />
      {/* Directional momentum notch accents */}
      <path
        d="M25.6 12.6L28.1 14.2L25.6 15.8V12.6Z"
        fill={innerCut}
        fillOpacity="0.92"
      />
    </svg>
  );
}

/**
 * KRYPTON Geometric Brand Mark & Wordmark
 *
 * Signature `#0067F4` brand blue emblem + crisp geometric `KRYPTON` wordmark.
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

  const primaryColor = isInverted
    ? "#FFFFFF"
    : isMonoDark
      ? "#151619"
      : "#0067F4";
  const innerCut = isInverted ? "#151619" : "#FFFFFF";
  const textColorClass = isInverted
    ? "text-white"
    : isMonoDark
      ? "text-[#151619]"
      : "text-[#0067F4]";

  if (resolvedVariant === "watermark") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center gap-4 sm:gap-6 select-none pointer-events-none leading-none",
          className
        )}
        {...props}
      >
        <KryptonGlyphSvg
          className="h-[clamp(5.5rem,14vw,13rem)] w-[clamp(5.5rem,14vw,13rem)] shrink-0"
          color={primaryColor}
          innerCut={innerCut}
        />
        <span
          className={cn(
            "font-display font-extrabold tracking-[-0.04em] text-[clamp(4.5rem,13.5vw,12.5rem)] leading-none",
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
        className={cn("inline-flex shrink-0 items-center justify-center select-none", className)}
        {...props}
      >
        <KryptonGlyphSvg
          className={GLYPH_SIZES[size]}
          color={primaryColor}
          innerCut={innerCut}
        />
      </span>
    );
  }

  if (resolvedVariant === "stacked") {
    return (
      <span
        className={cn(
          "inline-flex flex-col items-center justify-center gap-2.5 select-none text-center",
          className
        )}
        {...props}
      >
        <KryptonGlyphSvg
          className={STACKED_GLYPH_SIZES[size]}
          color={primaryColor}
          innerCut={innerCut}
        />
        <span
          className={cn(
            "font-display font-bold leading-none",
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
        "inline-flex items-center gap-2 select-none align-middle",
        className
      )}
      {...props}
    >
      {variant !== "wordmark" && (
        <KryptonGlyphSvg
          className={cn("shrink-0", GLYPH_SIZES[size])}
          color={primaryColor}
          innerCut={innerCut}
        />
      )}
      <span
        className={cn(
          "font-display font-bold leading-none",
          WORDMARK_SIZES[size],
          textColorClass
        )}
      >
        KRYPTON
      </span>
    </span>
  );
}
