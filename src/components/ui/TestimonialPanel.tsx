import * as React from "react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   TESTIMONIAL PANEL — Editorial quote structure with strict authenticity support
   ========================================================================== */

export interface TestimonialPanelProps {
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  isPlaceholder?: boolean;
  tone?: "light" | "dark";
  className?: string;
}

export function TestimonialPanel({
  quote,
  authorName,
  authorRole,
  company,
  isPlaceholder = false,
  tone = "light",
  className,
}: TestimonialPanelProps) {
  const isDark = tone === "dark";

  return (
    <figure
      className={cn(
        "relative flex flex-col justify-between border p-7 sm:p-9",
        isDark
          ? "border-white/[0.11] bg-navy-elevated"
          : "border-border bg-surface",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            aria-hidden="true"
            className={cn(
              "font-display text-3xl leading-none",
              isDark ? "text-accent-blue" : "text-accent"
            )}
          >
            &ldquo;
          </span>
          {isPlaceholder && (
            <span
              className={cn(
                "rounded-[2px] border px-2 py-0.5 type-meta text-[10.5px]",
                isDark
                  ? "border-white/15 text-ink-inverse-muted"
                  : "border-border bg-canvas text-ink-muted"
              )}
            >
              TEMPLATE SLOT
            </span>
          )}
        </div>

        <blockquote
          className={cn(
            "type-body-lg mt-4",
            isDark ? "text-ink-inverse" : "text-ink-primary"
          )}
        >
          {quote}
        </blockquote>
      </div>

      <figcaption
        className={cn(
          "mt-8 flex items-center justify-between border-t pt-4",
          isDark ? "border-white/[0.10]" : "border-border"
        )}
      >
        <div>
          <p
            className={cn(
              "text-[14px] font-medium",
              isDark ? "text-ink-inverse" : "text-ink-primary"
            )}
          >
            {authorName}
          </p>
          <p
            className={cn(
              "text-[12.5px]",
              isDark ? "text-ink-inverse-muted" : "text-ink-muted"
            )}
          >
            {authorRole} · {company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
