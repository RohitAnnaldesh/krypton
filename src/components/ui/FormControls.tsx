import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   FORM FIELD — Accessible label, helper hint, and error/success state wrapper
   ========================================================================== */

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  success?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  success,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-center justify-between text-[13px] font-medium tracking-[-0.005em] text-ink-primary"
      >
        <span>
          {label}
          {required && (
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          )}
        </span>
      </label>

      {children}

      {error ? (
        <p role="alert" className="text-[12.5px] font-medium text-error">
          {error}
        </p>
      ) : success ? (
        <p className="text-[12.5px] font-medium text-success">{success}</p>
      ) : hint ? (
        <p className="text-[12.5px] text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   SHARED CONTROL STYLES
   ========================================================================== */

const CONTROL_BASE =
  "w-full rounded-[4px] border bg-surface px-3.5 text-[14px] text-ink-primary placeholder:text-ink-subtle transition-colors duration-200 ease-[var(--ease-ui)] focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-60";

const CONTROL_STATE = {
  default: "border-border hover:border-border-strong",
  error: "border-error bg-error-bg/30 focus-visible:border-error focus-visible:ring-error/20",
  success: "border-success/60 focus-visible:border-success focus-visible:ring-success/20",
} as const;

type FieldState = keyof typeof CONTROL_STATE;

/* ==========================================================================
   INPUT
   ========================================================================== */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  state?: FieldState;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ state = "default", className, ...props }, ref) {
    return (
      <input
        ref={ref}
        aria-invalid={state === "error" || undefined}
        className={cn(CONTROL_BASE, "h-11", CONTROL_STATE[state], className)}
        {...props}
      />
    );
  }
);

/* ==========================================================================
   TEXTAREA
   ========================================================================== */

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  state?: FieldState;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ state = "default", className, rows = 4, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={state === "error" || undefined}
        className={cn(
          CONTROL_BASE,
          "min-h-[112px] py-3 leading-relaxed resize-y",
          CONTROL_STATE[state],
          className
        )}
        {...props}
      />
    );
  }
);

/* ==========================================================================
   SELECT
   ========================================================================== */

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  state?: FieldState;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ state = "default", className, children, ...props }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={state === "error" || undefined}
          className={cn(
            CONTROL_BASE,
            "h-11 appearance-none pr-10 cursor-pointer",
            CONTROL_STATE[state],
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    );
  }
);

/* ==========================================================================
   CHECKBOX
   ========================================================================== */

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ id, label, description, className, disabled, ...props }, ref) {
    return (
      <label
        htmlFor={id}
        className={cn(
          "group inline-flex items-start gap-3 select-none",
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          className
        )}
      >
        <span className="relative mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />
          <span
            aria-hidden="true"
            className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border border-border-strong bg-surface transition-all duration-150 group-hover:border-ink-primary peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
          />
          <Check
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
          />
        </span>

        <span className="flex flex-col">
          <span className="text-[14px] font-medium leading-snug text-ink-primary">
            {label}
          </span>
          {description && (
            <span className="mt-0.5 text-[12.5px] leading-relaxed text-ink-muted">
              {description}
            </span>
          )}
        </span>
      </label>
    );
  }
);
