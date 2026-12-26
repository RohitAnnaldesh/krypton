import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   NAV LINK — Foundation link primitive for future header navigation
   ========================================================================== */

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  tone?: "light" | "dark";
  className?: string;
}

export function NavLink({
  href,
  children,
  active = false,
  tone = "light",
  className,
}: NavLinkProps) {
  const isDark = tone === "dark";

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center py-1.5 type-nav transition-colors duration-200",
        isDark
          ? active
            ? "text-ink-inverse"
            : "text-ink-inverse-secondary hover:text-ink-inverse"
          : active
            ? "text-ink-primary"
            : "text-ink-secondary hover:text-ink-primary",
        className
      )}
    >
      <span>{children}</span>
      {active && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -bottom-0.5 h-[1.5px]",
            isDark ? "bg-accent-blue" : "bg-accent"
          )}
        />
      )}
    </Link>
  );
}

/* ==========================================================================
   NAV DROPDOWN TRIGGER — Accessible expandable navigation control
   ========================================================================== */

export interface NavDropdownTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  open?: boolean;
  tone?: "light" | "dark";
}

export function NavDropdownTrigger({
  open = false,
  tone = "light",
  className,
  children,
  type = "button",
  ...props
}: NavDropdownTriggerProps) {
  const isDark = tone === "dark";

  return (
    <button
      type={type}
      aria-expanded={open}
      className={cn(
        "inline-flex items-center gap-1.5 py-1.5 type-nav cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isDark
          ? open
            ? "text-ink-inverse"
            : "text-ink-inverse-secondary hover:text-ink-inverse"
          : open
            ? "text-ink-primary"
            : "text-ink-secondary hover:text-ink-primary",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown
        className={cn(
          "h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-editorial)]",
          open && "rotate-180"
        )}
        aria-hidden="true"
      />
    </button>
  );
}

/* ==========================================================================
   AVAILABILITY INDICATOR — Restrained studio status indicator
   ========================================================================== */

export interface StatusIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  label: string;
  tone?: "light" | "dark";
  status?: "available" | "accent" | "neutral";
}

export function StatusIndicator({
  label,
  tone = "light",
  status = "available",
  className,
  ...props
}: StatusIndicatorProps) {
  const isDark = tone === "dark";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[2px] border px-2.5 py-1 type-meta",
        isDark
          ? "border-white/15 bg-white/[0.04] text-ink-inverse-secondary"
          : "border-border bg-surface text-ink-secondary",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "available" && "bg-success",
          status === "accent" && (isDark ? "bg-accent-blue" : "bg-accent"),
          status === "neutral" && "bg-ink-muted"
        )}
      />
      <span>{label}</span>
    </span>
  );
}
