import * as React from "react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   CONTAINER — Consistent horizontal grid bounds and responsive gutters
   ========================================================================== */

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "narrow" | "default" | "wide" | "full";
}

const CONTAINER_SIZES = {
  narrow: "max-w-[960px]",
  default: "max-w-[1320px]",
  wide: "max-w-[1440px]",
  full: "max-w-none",
} as const;

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10 xl:px-12",
        CONTAINER_SIZES[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
   SECTION — Surface tone modulation and disciplined vertical spacing
   ========================================================================== */

export type SectionSurface = "canvas" | "white" | "subtle" | "stone" | "navy";
export type SectionSpacing = "none" | "compact" | "default" | "expansive";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  borderedTop?: boolean;
  borderedBottom?: boolean;
}

const SURFACE_STYLES: Record<SectionSurface, string> = {
  canvas: "bg-canvas text-ink-primary",
  white: "bg-surface text-ink-primary",
  subtle: "bg-surface-subtle text-ink-primary",
  stone: "bg-surface-muted text-ink-primary",
  navy: "bg-navy text-ink-inverse",
};

const SPACING_STYLES: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-12 md:py-16 lg:py-20",
  default: "py-16 md:py-24 lg:py-32",
  expansive: "py-20 md:py-28 lg:py-36",
};

export function Section({
  surface = "canvas",
  spacing = "default",
  borderedTop = false,
  borderedBottom = false,
  className,
  children,
  ...props
}: SectionProps) {
  const borderColor =
    surface === "navy" ? "border-white/[0.10]" : "border-border";

  return (
    <section
      className={cn(
        "relative",
        SURFACE_STYLES[surface],
        SPACING_STYLES[spacing],
        borderedTop && `border-t ${borderColor}`,
        borderedBottom && `border-b ${borderColor}`,
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

/* ==========================================================================
   DIVIDER — Architectural hairline rule
   ========================================================================== */

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  tone?: "light" | "dark";
}

export function Divider({
  tone = "light",
  className,
  ...props
}: DividerProps) {
  return (
    <hr
      className={cn(
        "w-full border-0 border-t",
        tone === "dark" ? "border-white/[0.11]" : "border-border",
        className
      )}
      {...props}
    />
  );
}
