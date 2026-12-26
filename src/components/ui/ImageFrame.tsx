import * as React from "react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   IMAGE FRAME — Controlled aspect ratios, subtle hairline border & caption
   ========================================================================== */

export interface ImageFrameProps extends React.HTMLAttributes<HTMLElement> {
  aspect?: "16/10" | "16/9" | "4/3" | "3/2" | "1/1" | "21/9";
  tone?: "light" | "dark";
  caption?: string;
  meta?: string;
  children?: React.ReactNode;
}

const ASPECT_CLASSES = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
} as const;

export function ImageFrame({
  aspect = "16/10",
  tone = "light",
  caption,
  meta,
  children,
  className,
  ...props
}: ImageFrameProps) {
  const isDark = tone === "dark";

  return (
    <figure className={cn("flex flex-col", className)} {...props}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[2px] border",
          ASPECT_CLASSES[aspect],
          isDark
            ? "border-white/[0.12] bg-navy-elevated"
            : "border-border bg-surface-muted"
        )}
      >
        {children}
      </div>

      {(caption || meta) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4">
          {caption && (
            <span
              className={cn(
                "type-body-sm",
                isDark ? "text-ink-inverse-secondary" : "text-ink-secondary"
              )}
            >
              {caption}
            </span>
          )}
          {meta && (
            <span
              className={cn(
                "type-meta shrink-0",
                isDark ? "text-ink-inverse-muted" : "text-ink-muted"
              )}
            >
              {meta}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
