import * as React from "react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   EYEBROW — Architectural index + tracked label
   ========================================================================== */

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional numeric or technical prefix (e.g. "01", "KR-36") */
  index?: string;
  /** Visual marker style */
  marker?: "dot" | "rule" | "none";
  /** Surface context */
  tone?: "light" | "dark";
}

export function Eyebrow({
  index,
  marker = "dot",
  tone = "light",
  className,
  children,
  ...props
}: EyebrowProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5",
        isDark ? "text-ink-inverse-secondary" : "text-ink-muted",
        className
      )}
      {...props}
    >
      {marker === "dot" && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 shrink-0 rounded-full",
            isDark ? "bg-accent-blue" : "bg-accent"
          )}
        />
      )}
      {marker === "rule" && (
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-6 shrink-0",
            isDark ? "bg-accent-blue/70" : "bg-accent"
          )}
        />
      )}
      {index && (
        <span
          className={cn(
            "type-meta font-medium",
            isDark ? "text-accent-blue" : "text-accent"
          )}
        >
          {index}
        </span>
      )}
      <span className="type-eyebrow">{children}</span>
    </div>
  );
}

/* ==========================================================================
   SECTION HEADING — Composed editorial header with intentional line lengths
   ========================================================================== */

export interface SectionHeadingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center" | "split";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  tone = "light",
  as: HeadingTag = "h2",
  action,
  className,
  ...props
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  if (align === "split") {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10",
          className
        )}
        {...props}
      >
        <div className="lg:col-span-7">
          {eyebrow && (
            <Eyebrow index={index} tone={tone} className="mb-4">
              {eyebrow}
            </Eyebrow>
          )}
          <HeadingTag
            className={cn(
              "type-section max-w-[18ch]",
              isDark ? "text-ink-inverse" : "text-ink-primary"
            )}
          >
            {title}
          </HeadingTag>
        </div>

        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:pb-1">
          {description && (
            <p
              className={cn(
                "type-body-lg max-w-[46ch]",
                isDark ? "text-ink-inverse-secondary" : "text-ink-secondary"
              )}
            >
              {description}
            </p>
          )}
          {action && <div>{action}</div>}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl items-start",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <Eyebrow index={index} tone={tone} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <HeadingTag
        className={cn(
          "type-section",
          align === "center" ? "max-w-[20ch]" : "max-w-[19ch]",
          isDark ? "text-ink-inverse" : "text-ink-primary"
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "type-body-lg mt-5 max-w-[54ch]",
            isDark ? "text-ink-inverse-secondary" : "text-ink-secondary"
          )}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}
