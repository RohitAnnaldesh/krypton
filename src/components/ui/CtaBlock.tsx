import * as React from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Typography";

/* ==========================================================================
   CTA BLOCK — High-contrast conversion panel (Light or Selective Deep Navy)
   ========================================================================== */

export interface CtaBlockProps {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  description?: string;
  actions: React.ReactNode;
  tone?: "navy" | "light";
  className?: string;
}

export function CtaBlock({
  eyebrow,
  index,
  title,
  description,
  actions,
  tone = "navy",
  className,
}: CtaBlockProps) {
  const isDark = tone === "navy";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[4px] border p-8 sm:p-12 lg:p-16",
        isDark
          ? "border-white/[0.10] bg-navy text-ink-inverse"
          : "border-border bg-surface text-ink-primary",
        className
      )}
    >
      {/* Subtle architectural spectral wash on Deep Navy only */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-80"
        />
      )}

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {eyebrow && (
            <Eyebrow index={index} tone={isDark ? "dark" : "light"} className="mb-4">
              {eyebrow}
            </Eyebrow>
          )}
          <h3
            className={cn(
              "type-section max-w-[18ch]",
              isDark ? "text-ink-inverse" : "text-ink-primary"
            )}
          >
            {title}
          </h3>
          {description && (
            <p
              className={cn(
                "type-body-lg mt-4 max-w-[50ch]",
                isDark ? "text-ink-inverse-secondary" : "text-ink-secondary"
              )}
            >
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          {actions}
        </div>
      </div>
    </div>
  );
}
