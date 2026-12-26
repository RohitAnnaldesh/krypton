import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   BUTTON — Primary, Dark, Secondary, Ghost & Subtle Accent Variants
   ========================================================================== */

export type ButtonVariant =
  | "primary"
  | "dark"
  | "secondary"
  | "ghost"
  | "inverse-primary"
  | "inverse-secondary";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const BUTTON_BASE =
  "group inline-flex items-center justify-center gap-2.5 rounded-[4px] font-sans font-medium tracking-[-0.01em] whitespace-nowrap select-none cursor-pointer transition-all duration-200 ease-[var(--ease-ui)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-45";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white border border-transparent hover:bg-accent-hover active:bg-accent-active active:translate-y-[0.5px] shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-accent)]",
  dark:
    "bg-navy text-ink-inverse border border-navy hover:bg-[#1C2236] active:bg-[#0B0E17] active:translate-y-[0.5px] shadow-[var(--shadow-xs)]",
  secondary:
    "bg-transparent text-ink-primary border border-border-strong hover:border-ink-primary hover:bg-surface active:bg-surface-subtle",
  ghost:
    "bg-transparent text-ink-primary border border-transparent hover:bg-surface-muted/80 active:bg-surface-muted",
  "inverse-primary":
    "bg-canvas text-navy border border-transparent hover:bg-white active:bg-surface-muted active:translate-y-[0.5px]",
  "inverse-secondary":
    "bg-transparent text-ink-inverse border border-white/20 hover:border-white/50 hover:bg-white/[0.06] active:bg-white/[0.1]",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-[52px] px-7 text-[15px]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(
          BUTTON_BASE,
          BUTTON_VARIANTS[variant],
          BUTTON_SIZES[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!loading && rightIcon && (
          <span className="shrink-0 transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

/* ==========================================================================
   ICON BUTTON — Compact square control with crisp accessibility label
   ========================================================================== */

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "secondary" | "ghost" | "dark" | "inverse";
  size?: "sm" | "md" | "lg";
  "aria-label": string;
}

const ICON_BTN_SIZES = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
} as const;

const ICON_BTN_VARIANTS = {
  secondary:
    "bg-surface text-ink-primary border border-border hover:border-ink-primary hover:bg-surface-subtle",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:text-ink-primary hover:bg-surface-muted",
  dark:
    "bg-navy text-ink-inverse border border-navy hover:bg-[#1C2236]",
  inverse:
    "bg-white/[0.05] text-ink-inverse border border-white/15 hover:border-white/35 hover:bg-white/[0.1]",
} as const;

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      variant = "secondary",
      size = "md",
      className,
      type = "button",
      children,
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-[4px] cursor-pointer transition-all duration-200 ease-[var(--ease-ui)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-45",
          ICON_BTN_SIZES[size],
          ICON_BTN_VARIANTS[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

/* ==========================================================================
   TEXT LINK — Editorial animated hairline underline link
   ========================================================================== */

export interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: "primary" | "accent" | "inverse" | "muted";
  showArrow?: boolean;
  external?: boolean;
  className?: string;
}

const LINK_TONES = {
  primary: "text-ink-primary hover:text-accent",
  accent: "text-accent hover:text-accent-hover",
  inverse: "text-ink-inverse hover:text-accent-blue",
  muted: "text-ink-secondary hover:text-ink-primary",
} as const;

export function TextLink({
  href,
  children,
  tone = "primary",
  showArrow = false,
  external = false,
  className,
}: TextLinkProps) {
  const classes = cn(
    "group kr-link-underline text-[14px] font-medium tracking-[-0.005em] transition-colors duration-200",
    LINK_TONES[tone],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
