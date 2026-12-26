import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   SERVICE FEATURE BLOCK — Emphasized anchor presentation for Primary Services
   (Designed to give Web Development commanding editorial weight without
   generic rounded SaaS cards)
   ========================================================================== */

export interface ServiceFeatureBlockProps {
  index: string;
  tierLabel?: string;
  title: string;
  description: string;
  capabilities: string[];
  action?: React.ReactNode;
  className?: string;
}

export function ServiceFeatureBlock({
  index,
  tierLabel = "CORE CAPABILITY",
  title,
  description,
  capabilities,
  action,
  className,
}: ServiceFeatureBlockProps) {
  return (
    <article
      className={cn(
        "relative border border-border bg-surface p-7 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-border-strong",
        className
      )}
    >
      {/* Subtle architectural accent rule */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-accent"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="type-meta font-medium text-accent">{index}</span>
            <span className="h-3 w-px bg-border-strong" aria-hidden="true" />
            <span className="type-eyebrow text-ink-muted">{tierLabel}</span>
          </div>

          <h3 className="type-sub mt-4 text-ink-primary">{title}</h3>
          <p className="type-body mt-4 max-w-[56ch] text-ink-secondary">
            {description}
          </p>

          {action && <div className="mt-7">{action}</div>}
        </div>

        <div className="border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="type-eyebrow text-ink-muted">Key Deliverables</p>
          <ul className="mt-4 space-y-3">
            {capabilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[14px] leading-snug text-ink-primary"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ==========================================================================
   SERVICE INDEX ROW — Structured horizontal editorial row for complementary
   capabilities (hairline-separated architectural table feel)
   ========================================================================== */

export interface ServiceIndexRowProps {
  index: string;
  title: string;
  summary: string;
  tags?: string[];
  interactive?: boolean;
  className?: string;
}

export function ServiceIndexRow({
  index,
  title,
  summary,
  tags,
  interactive = true,
  className,
}: ServiceIndexRowProps) {
  return (
    <div
      className={cn(
        "group grid grid-cols-1 gap-4 border-t border-border py-6 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-6 transition-colors duration-200",
        interactive && "hover:bg-surface/70 md:px-4 md:-mx-4",
        className
      )}
    >
      <div className="flex items-center justify-between md:col-span-2">
        <span className="type-meta text-ink-muted group-hover:text-accent transition-colors duration-200">
          {index}
        </span>
      </div>

      <div className="md:col-span-4">
        <h4 className="type-card-title text-ink-primary">{title}</h4>
      </div>

      <div className="md:col-span-5">
        <p className="type-body-sm text-ink-secondary">{summary}</p>
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] border border-border bg-canvas px-2 py-0.5 type-meta text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="hidden md:col-span-1 md:flex md:justify-end">
        {interactive && (
          <ArrowUpRight
            className="h-4 w-4 text-ink-subtle transition-all duration-200 ease-[var(--ease-editorial)] group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
