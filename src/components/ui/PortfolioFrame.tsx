import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   PORTFOLIO FRAME — Architectural showcase preview element
   (Sharp editorial framing, restrained hover zoom, clean metadata rail)
   ========================================================================== */

export interface PortfolioFrameProps {
  index: string;
  title: string;
  category: string;
  summary: string;
  year?: string;
  aspect?: "16/10" | "4/3" | "16/9";
  visual: React.ReactNode;
  className?: string;
}

const ASPECT_MAP = {
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-video",
} as const;

export function PortfolioFrame({
  index,
  title,
  category,
  summary,
  year,
  aspect = "16/10",
  visual,
  className,
}: PortfolioFrameProps) {
  return (
    <article className={cn("group flex flex-col", className)}>
      {/* Media frame */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[2px] border border-border bg-surface-subtle transition-colors duration-300 group-hover:border-border-strong",
          ASPECT_MAP[aspect]
        )}
      >
        <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]">
          {visual}
        </div>

        {/* Crisp index overlay */}
        <span className="absolute left-3.5 top-3.5 rounded-[2px] border border-border bg-canvas/90 px-2 py-0.5 type-meta text-[11px] text-ink-primary backdrop-blur-xs">
          {index}
        </span>
      </div>

      {/* Editorial Metadata Rail */}
      <div className="mt-4 border-t border-border pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="type-eyebrow text-ink-muted">{category}</p>
            <h3 className="type-card-title mt-1.5 text-ink-primary group-hover:text-accent transition-colors duration-200">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            {year && <span className="type-meta text-ink-muted">{year}</span>}
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted transition-all duration-200 ease-[var(--ease-editorial)] group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>

        <p className="type-body-sm mt-2.5 max-w-[52ch] text-ink-secondary">
          {summary}
        </p>
      </div>
    </article>
  );
}
