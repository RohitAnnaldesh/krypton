import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ==========================================================================
   FOOTER LINK GROUP — Column foundation for Phase 6 footer architecture
   ========================================================================== */

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterLinkGroupProps {
  heading: string;
  links: FooterLinkItem[];
  tone?: "dark" | "light";
  className?: string;
}

export function FooterLinkGroup({
  heading,
  links,
  tone = "dark",
  className,
}: FooterLinkGroupProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("flex flex-col", className)}>
      <h4
        className={cn(
          "type-eyebrow mb-4",
          isDark ? "text-ink-inverse-muted" : "text-ink-muted"
        )}
      >
        {heading}
      </h4>
      <ul className="space-y-2.5">
        {links.map((item) => {
          const linkClass = cn(
            "text-[14px] transition-colors duration-200",
            isDark
              ? "text-ink-inverse-secondary hover:text-ink-inverse"
              : "text-ink-secondary hover:text-ink-primary"
          );

          return (
            <li key={item.label}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ==========================================================================
   FOOTER META BAR — Bottom legal & brand coordinate strip primitive
   ========================================================================== */

export interface FooterMetaBarProps {
  left: React.ReactNode;
  right?: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function FooterMetaBar({
  left,
  right,
  tone = "dark",
  className,
}: FooterMetaBarProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t pt-6 text-[12.5px] sm:flex-row sm:items-center sm:justify-between",
        isDark
          ? "border-white/[0.10] text-ink-inverse-muted"
          : "border-border text-ink-muted",
        className
      )}
    >
      <div>{left}</div>
      {right && <div className="flex flex-wrap items-center gap-5">{right}</div>}
    </div>
  );
}
