import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChallengeVisualProps {
  index: number;
  active: boolean;
  className?: string;
}

export function ChallengeVisual({
  index,
  active,
  className,
}: ChallengeVisualProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26px] bg-transparent p-4 select-none transition-colors duration-300",
        active && "bg-[#eaf3ff]",
        className
      )}
    >
      {/* Subtle architectural dot grid when active */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 dot-grid-bg transition-opacity duration-300",
          active ? "opacity-60" : "opacity-25"
        )}
      />

      <div className="relative z-10 flex h-full w-full items-center justify-center">
        {index === 0 && <OutdatedPresenceVignette active={active} />}
        {index === 1 && <TechnicalExpertiseVignette active={active} />}
        {index === 2 && <InefficientProcessVignette active={active} />}
        {index === 3 && <InconsistentBrandingVignette active={active} />}
        {index === 4 && <LowVisibilityVignette active={active} />}
        {index === 5 && <ChangingDemandsVignette active={active} />}
      </div>
    </div>
  );
}

function OutdatedPresenceVignette({ active }: { active: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-[204px] w-[128px] flex-col justify-between rounded-[22px] border bg-white p-2.5 shadow-[0_14px_30px_-14px_rgba(7,22,48,0.2)] transition-all duration-300",
        active
          ? "-translate-y-1 border-[#1665f5]/35 shadow-[0_20px_40px_-14px_rgba(22,101,245,0.32)]"
          : "border-[#cbd5e1]"
      )}
    >
      {/* Dynamic notch */}
      <div
        className={cn(
          "mx-auto h-1.5 w-8 rounded-full transition-colors duration-300",
          active ? "bg-[#071630]" : "bg-[#64748b]"
        )}
      />

      {/* Storefront / App Hero */}
      <div
        className={cn(
          "relative mt-1.5 flex h-[106px] flex-col items-center justify-center overflow-hidden rounded-2xl p-2 text-center transition-all duration-300",
          active
            ? "bg-gradient-to-br from-[#071630] via-[#1665f5] to-[#14c8ff] text-white"
            : "bg-[#334155] text-white/90"
        )}
      >
        <svg viewBox="0 0 64 48" className="h-11 w-14" aria-hidden="true">
          <path
            d="M12 18 L18 8 H46 L52 18 Z"
            fill={active ? "#7dd3fc" : "#94a3b8"}
          />
          <rect
            x="14"
            y="18"
            width="36"
            height="22"
            rx="3"
            fill={active ? "#FFFFFF" : "#cbd5e1"}
          />
          <circle
            cx="32"
            cy="27"
            r="5"
            fill={active ? "#1665f5" : "#475569"}
          />
          <rect
            x="24"
            y="34"
            width="16"
            height="3"
            rx="1.5"
            fill={active ? "#14c8ff" : "#64748b"}
          />
        </svg>
        <span className="mt-1 text-[8px] font-semibold tracking-tight">
          {active ? "Modern App UI" : "Legacy Portal"}
        </span>
      </div>

      {/* Bottom text & CTA */}
      <div className="space-y-1.5 text-center">
        <p className="text-[7px] font-semibold leading-tight text-[#071630]">
          {active ? "KRYPTON: Built to Convert" : "Legacy: Static & Slow"}
        </p>
        <div
          className={cn(
            "mx-auto flex h-5 w-full items-center justify-center rounded-full text-[7px] font-semibold text-white transition-colors duration-300",
            active ? "bg-[#1665f5]" : "bg-[#334155]"
          )}
        >
          {active ? "Launch Live →" : "Open →"}
        </div>
      </div>
    </div>
  );
}

function TechnicalExpertiseVignette({ active }: { active: boolean }) {
  const chips = [
    {
      label: "Next.js",
      pos: "-top-3 -left-4",
      color: "bg-[#071630] text-white",
    },
    {
      label: "AI",
      pos: "-top-3 -right-3",
      color: "bg-[#1665f5] text-white",
    },
    {
      label: "UI/UX",
      pos: "-bottom-3 -left-3",
      color: "bg-[#14c8ff] text-[#071630]",
    },
    {
      label: "Cloud",
      pos: "-bottom-3 -right-4",
      color: "bg-[#eaf3ff] text-[#1665f5] border border-[#93c5fd]",
    },
  ];

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer blueprint frame */}
      <div
        className={cn(
          "relative flex h-[172px] w-[206px] items-center justify-center rounded-2xl border bg-white/80 p-4 transition-all duration-300",
          active
            ? "border-[#93c5fd] bg-white shadow-[0_14px_30px_-14px_rgba(22,101,245,0.2)]"
            : "border-[#cbd5e1]"
        )}
      >
        <div
          className={cn(
            "flex h-[130px] w-[158px] flex-col items-center justify-center rounded-xl border bg-white px-3 text-center transition-all duration-300",
            active
              ? "border-[#1665f5]/35 shadow-[0_12px_28px_-12px_rgba(22,101,245,0.28)]"
              : "border-[#cbd5e1]"
          )}
        >
          <span className="text-[15px] font-bold tracking-tight text-[#071630]">
            Our Expert Team
          </span>
          <span
            className={cn(
              "mt-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-semibold transition-all duration-300",
              active
                ? "bg-[#eaf3ff] text-[#1665f5] opacity-100"
                : "bg-[#f1f5f9] text-[#64748b] opacity-0"
            )}
          >
            Senior Architects
          </span>
        </div>

        {/* Orbiting skill chips */}
        {chips.map((chip, idx) => (
          <span
            key={chip.label}
            style={{ transitionDelay: `${idx * 45}ms` }}
            className={cn(
              "absolute rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-md transition-all duration-300",
              chip.pos,
              chip.color,
              active
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-75 opacity-0"
            )}
          >
            {chip.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function InefficientProcessVignette({ active }: { active: boolean }) {
  const stack = active
    ? ["TailwindCSS", "TypeScript", "Next.js", "PostgreSQL", "Motion"]
    : ["Motion", "TailwindCSS", "Next.js", "PostgreSQL", "TypeScript"];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div
        className={cn(
          "flex flex-col items-start gap-1.5 transition-transform duration-500 ease-out",
          active ? "-rotate-3 scale-105" : "-rotate-6 scale-100"
        )}
      >
        {stack.map((tech) => {
          const isCenter = tech === "Next.js";
          return (
            <div
              key={tech}
              className={cn(
                "flex items-center gap-2.5 font-bold tracking-tight transition-all duration-300",
                isCenter
                  ? active
                    ? "text-[24px] text-[#1665f5]"
                    : "text-[24px] text-[#071630]"
                  : active
                    ? "pl-8 text-[17px] text-[#42597a]"
                    : "pl-8 text-[17px] text-[#071630]/25 blur-[0.8px]"
              )}
            >
              {isCenter && (
                <span
                  className={cn(
                    "inline-flex items-center text-[22px] transition-transform duration-300",
                    active ? "translate-x-1 text-[#14c8ff]" : "text-[#475569]"
                  )}
                >
                  →
                </span>
              )}
              <span>{tech}</span>
            </div>
          );
        })}
      </div>

      {/* Automated badge when active */}
      <span
        className={cn(
          "absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-full border border-[#14c8ff]/40 bg-[#071630] px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm transition-all duration-300",
          active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
        Automated ✓
      </span>
    </div>
  );
}

function InconsistentBrandingVignette({ active }: { active: boolean }) {
  return (
    <div className="grid h-[188px] w-[236px] grid-cols-2 gap-2">
      {/* Tile 1: Typography */}
      <div
        className={cn(
          "flex flex-col justify-between rounded-xl p-2.5 text-white transition-all duration-300",
          active
            ? "rotate-0 bg-[#071630] shadow-md"
            : "-rotate-2 bg-[#334155]"
        )}
      >
        <div className="text-[11px] font-bold leading-tight">
          Plus Jakarta
          <br />
          Display
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[7px] text-white/70">Aa Bb Cc</span>
          <span
            className={cn(
              "h-2 w-2 rounded-full transition-colors",
              active ? "bg-[#14c8ff]" : "bg-white/30"
            )}
          />
        </div>
      </div>

      {/* Tile 2: System Grid */}
      <div
        className={cn(
          "grid grid-cols-3 gap-1 rounded-xl border p-2 transition-all duration-300",
          active
            ? "rotate-0 border-[#93c5fd] bg-white shadow-md"
            : "rotate-2 border-[#cbd5e1] bg-[#475569]"
        )}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "rounded transition-colors duration-300",
              active
                ? idx % 2 === 0
                  ? "bg-[#1665f5]/20"
                  : "bg-[#14c8ff]/30"
                : "bg-white/20"
            )}
          />
        ))}
      </div>

      {/* Tile 3: App Icon / UI */}
      <div
        className={cn(
          "flex items-center justify-between rounded-xl px-2.5 py-2 transition-all duration-300",
          active
            ? "rotate-0 bg-[#1665f5] text-white shadow-md"
            : "-rotate-1 bg-[#1e293b] text-white/80"
        )}
      >
        <span className="text-[10px] font-semibold">Design Kit</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20 text-[9px] font-bold">
          UI
        </span>
      </div>

      {/* Tile 4: Kr Monogram */}
      <div
        className={cn(
          "flex items-center justify-center rounded-xl border transition-all duration-300",
          active
            ? "rotate-0 border-[#93c5fd] bg-white shadow-md"
            : "rotate-3 border-[#cbd5e1] bg-[#0f172a]"
        )}
      >
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "text-[18px] font-black tracking-tighter transition-colors",
              active ? "text-[#071630]" : "text-white"
            )}
          >
            Kr
          </span>
          <span
            className={cn(
              "h-2 w-2 rounded-xs transition-colors",
              active ? "bg-[#14c8ff]" : "bg-white/60"
            )}
          />
        </div>
      </div>
    </div>
  );
}

function LowVisibilityVignette({ active }: { active: boolean }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Concentric growth rings */}
      <span
        className={cn(
          "absolute h-36 w-36 rounded-[34px] border-2 border-[#1665f5]/25 transition-all duration-500",
          active ? "scale-110 opacity-100" : "scale-75 opacity-0"
        )}
      />
      <span
        className={cn(
          "absolute h-44 w-44 rounded-[40px] border border-[#14c8ff]/35 transition-all duration-700",
          active ? "scale-115 opacity-100" : "scale-75 opacity-0"
        )}
      />

      {/* Center App Badge */}
      <div
        className={cn(
          "relative flex h-[118px] w-[118px] flex-col items-center justify-between rounded-[26px] p-3 shadow-[0_18px_36px_-12px_rgba(7,22,48,0.35)] transition-all duration-300",
          active
            ? "scale-105 bg-gradient-to-br from-[#071630] via-[#0c234a] to-[#1665f5]"
            : "scale-100 bg-[#1e293b]"
        )}
      >
        <div className="flex w-full items-center justify-between">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[8px] font-bold transition-colors duration-300",
              active
                ? "bg-[#14c8ff] text-[#071630]"
                : "bg-white/10 text-white/75"
            )}
          >
            {active ? "↑ +233%" : "SEO"}
          </span>
        </div>

        {/* Brand growth emblem */}
        <svg viewBox="0 0 48 36" className="h-10 w-12" aria-hidden="true">
          <path
            d="M8 28 C12 14, 22 10, 24 22 C26 10, 36 14, 40 28"
            fill="none"
            stroke={active ? "#14c8ff" : "#94a3b8"}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="9"
            r="3.5"
            fill={active ? "#ffffff" : "#94a3b8"}
          />
        </svg>

        <div className="flex w-full items-center justify-between text-[9px] font-semibold text-white">
          <span className="truncate text-white/80">KRYPTON</span>
          <span
            className={cn(
              "rounded px-1.5 py-0.5 text-[8.5px] font-bold transition-colors duration-300",
              active ? "bg-white text-[#1665f5]" : "bg-white/15 text-white"
            )}
          >
            {active ? "240K" : "72K"}
          </span>
        </div>
      </div>
    </div>
  );
}

function ChangingDemandsVignette({ active }: { active: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-[174px] w-[246px] flex-col justify-between overflow-hidden rounded-2xl border p-3 shadow-md transition-all duration-300",
        active
          ? "border-[#38bdf8]/40 bg-gradient-to-br from-[#071630] via-[#0c234a] to-[#1665f5] text-white"
          : "border-[#cbd5e1] bg-[#334155] text-white"
      )}
    >
      {/* Mini Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="text-[9px] font-bold tracking-tight">KRYPTON OS</span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[7.5px] font-semibold transition-colors",
            active
              ? "border border-[#14c8ff]/35 bg-[#14c8ff]/20 text-[#7dd3fc]"
              : "bg-white/10 text-white/75"
          )}
        >
          {active ? "v2.4 Live ✓" : "Rigid v1.0"}
        </span>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-12 items-center gap-2 py-1">
        <div className="col-span-7 space-y-1.5">
          <p className="text-[11px] font-bold leading-tight">
            {active
              ? "Modular Architecture That Scales"
              : "A Smarter Way to Build"}
          </p>
          <p className="text-[7px] leading-snug text-white/75">
            {active
              ? "Ship new features, AI flows & integrations without rewrites."
              : "Static workflows slow teams down as markets shift."}
          </p>
          <div className="flex gap-1">
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[7px] font-bold transition-colors",
                active
                  ? "bg-[#14c8ff] text-[#071630]"
                  : "bg-white/15 text-white/80"
              )}
            >
              {active ? "Deploy +" : "Locked"}
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[7px] text-white/85">
              API
            </span>
          </div>
        </div>

        {/* Right live card */}
        <div className="col-span-5 space-y-1.5 rounded-xl border border-white/15 bg-white/10 p-2">
          <div className="flex items-center justify-between text-[7px]">
            <span className="text-white/75">Scale</span>
            <span
              className={
                active ? "font-bold text-[#7dd3fc]" : "text-white/65"
              }
            >
              {active ? "4.8x" : "1.0x"}
            </span>
          </div>
          <div className="flex items-end gap-1 pt-1">
            <span className="h-3 w-2 rounded-xs bg-white/30" />
            <span
              className={cn(
                "w-2 rounded-xs transition-all duration-300",
                active ? "h-5 bg-[#60a5fa]" : "h-3 bg-white/30"
              )}
            />
            <span
              className={cn(
                "w-2 rounded-xs transition-all duration-300",
                active ? "h-7 bg-[#14c8ff]" : "h-3 bg-white/30"
              )}
            />
            <span
              className={cn(
                "w-2 rounded-xs transition-all duration-300",
                active ? "h-9 bg-white" : "h-3 bg-white/30"
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
