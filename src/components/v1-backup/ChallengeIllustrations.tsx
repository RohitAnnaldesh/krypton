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
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded-[32px] bg-[#f5f5f5] p-4 select-none transition-colors duration-300",
        active && "bg-[#f2f6fd]",
        className
      )}
    >
      {index === 0 && <OutdatedPresenceVignette active={active} />}
      {index === 1 && <TechnicalExpertiseVignette active={active} />}
      {index === 2 && <InefficientProcessVignette active={active} />}
      {index === 3 && <InconsistentBrandingVignette active={active} />}
      {index === 4 && <LowVisibilityVignette active={active} />}
      {index === 5 && <ChangingDemandsVignette active={active} />}
    </div>
  );
}

function OutdatedPresenceVignette({ active }: { active: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-[210px] w-[124px] flex-col justify-between rounded-[22px] border bg-white p-2.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.22)] transition-all duration-300",
        active
          ? "-translate-y-1 border-[#0067F4]/30 shadow-[0_18px_36px_-12px_rgba(0,103,244,0.28)]"
          : "border-black/10 grayscale"
      )}
    >
      {/* Dynamic notch */}
      <div className="mx-auto h-1.5 w-8 rounded-full bg-[#151619]/80" />

      {/* Storefront / App Hero */}
      <div
        className={cn(
          "relative mt-1.5 flex h-[108px] flex-col items-center justify-center overflow-hidden rounded-2xl p-2 text-center transition-all duration-300",
          active
            ? "bg-gradient-to-br from-[#0067F4] via-[#2563EB] to-[#4F46E5] text-white"
            : "bg-[#26272b] text-white/90"
        )}
      >
        <svg viewBox="0 0 64 48" className="h-11 w-14" aria-hidden="true">
          <path
            d="M12 18 L18 8 H46 L52 18 Z"
            fill={active ? "#93C5FD" : "#71717A"}
          />
          <rect
            x="14"
            y="18"
            width="36"
            height="22"
            rx="3"
            fill={active ? "#FFFFFF" : "#D4D4D8"}
          />
          <circle
            cx="32"
            cy="27"
            r="5"
            fill={active ? "#0067F4" : "#3F3F46"}
          />
          <rect
            x="24"
            y="34"
            width="16"
            height="3"
            rx="1.5"
            fill={active ? "#22C55E" : "#71717A"}
          />
        </svg>
        <span className="mt-1 text-[8px] font-semibold tracking-tight">
          {active ? "Modern App UI" : "Loan Services"}
        </span>
      </div>

      {/* Bottom text & CTA */}
      <div className="space-y-1.5 text-center">
        <p className="text-[7px] font-semibold leading-tight text-[#151619]">
          {active ? "KRYPTON: Built to Convert" : "Legacy: Static & Slow"}
        </p>
        <div
          className={cn(
            "mx-auto flex h-5 w-full items-center justify-center rounded-full text-[7px] font-semibold text-white transition-colors duration-300",
            active ? "bg-[#0067F4]" : "bg-[#151619]"
          )}
        >
          {active ? "Launch Live →" : "Login →"}
        </div>
      </div>
    </div>
  );
}

function TechnicalExpertiseVignette({ active }: { active: boolean }) {
  const chips = [
    { label: "Next.js", pos: "-top-3 -left-4", color: "bg-[#151619] text-white" },
    { label: "AI", pos: "-top-3 -right-3", color: "bg-[#0067F4] text-white" },
    { label: "UI/UX", pos: "-bottom-3 -left-3", color: "bg-[#7655E8] text-white" },
    { label: "Cloud", pos: "-bottom-3 -right-4", color: "bg-[#16A34A] text-white" },
  ];

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer light gray frame matching reference */}
      <div
        className={cn(
          "relative flex h-[178px] w-[206px] items-center justify-center rounded-2xl border bg-white/75 p-4 transition-all duration-300",
          active ? "border-[#0067F4]/30 bg-white shadow-sm" : "border-black/10"
        )}
      >
        <div
          className={cn(
            "flex h-[132px] w-[158px] flex-col items-center justify-center rounded-xl border bg-white px-3 text-center transition-all duration-300",
            active
              ? "border-[#0067F4]/35 shadow-[0_12px_28px_-12px_rgba(0,103,244,0.3)]"
              : "border-black/10"
          )}
        >
          <span className="text-[15px] font-bold tracking-tight text-[#151619]">
            Our Expert Team
          </span>
          <span
            className={cn(
              "mt-1.5 rounded-full px-2 py-0.5 text-[9px] font-medium transition-all duration-300",
              active
                ? "bg-blue-50 text-[#0067F4] opacity-100"
                : "bg-gray-100 text-gray-500 opacity-0"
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
    ? ["TailwindCSS", "TypeScript", "Next.js", "PostgreSQL", "GSAP"]
    : ["GSAP", "TailwindCSS", "Next.js", "PostgreSQL", "TypeScript"];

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
                    ? "text-[24px] text-[#0067F4]"
                    : "text-[24px] text-[#151619]"
                  : active
                    ? "pl-8 text-[17px] text-[#323745]/85"
                    : "pl-8 text-[17px] text-[#151619]/25 blur-[0.8px]"
              )}
            >
              {isCenter && (
                <span
                  className={cn(
                    "inline-flex items-center text-[22px] transition-transform duration-300",
                    active ? "translate-x-1 text-[#0067F4]" : "text-[#323745]"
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
          "absolute bottom-3 right-3 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm transition-all duration-300",
          active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        )}
      >
        Automated ✓
      </span>
    </div>
  );
}

function InconsistentBrandingVignette({ active }: { active: boolean }) {
  return (
    <div className="grid h-[196px] w-[238px] grid-cols-2 gap-2">
      {/* Tile 1: Typography */}
      <div
        className={cn(
          "flex flex-col justify-between rounded-xl p-2.5 text-white transition-all duration-300",
          active
            ? "rotate-0 bg-[#151619] shadow-md"
            : "-rotate-2 bg-[#232428] grayscale"
        )}
      >
        <div className="text-[11px] font-bold leading-tight">
          Satoshi
          <br />
          Bold
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[7px] text-white/65">Aa Bb Cc</span>
          <span
            className={cn(
              "h-2 w-2 rounded-full transition-colors",
              active ? "bg-[#0067F4]" : "bg-white/30"
            )}
          />
        </div>
      </div>

      {/* Tile 2: System Grid */}
      <div
        className={cn(
          "grid grid-cols-3 gap-1 rounded-xl border p-2 transition-all duration-300",
          active
            ? "rotate-0 border-[#0067F4]/30 bg-white shadow-md"
            : "rotate-2 border-black/10 bg-[#2a2b30] grayscale"
        )}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "rounded transition-colors duration-300",
              active
                ? idx % 2 === 0
                  ? "bg-[#0067F4]/20"
                  : "bg-[#151619]/10"
                : "bg-white/15"
            )}
          />
        ))}
      </div>

      {/* Tile 3: App Icon / UI */}
      <div
        className={cn(
          "flex items-center justify-between rounded-xl px-2.5 py-2 transition-all duration-300",
          active
            ? "rotate-0 bg-[#0067F4] text-white shadow-md"
            : "-rotate-1 bg-[#1e1f24] text-white/75 grayscale"
        )}
      >
        <span className="text-[10px] font-semibold">Mobile Kit</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20 text-[9px] font-bold">
          UI
        </span>
      </div>

      {/* Tile 4: Kr Monogram */}
      <div
        className={cn(
          "flex items-center justify-center rounded-xl border transition-all duration-300",
          active
            ? "rotate-0 border-[#0067F4]/30 bg-white shadow-md"
            : "rotate-3 border-black/10 bg-[#151619] grayscale"
        )}
      >
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "text-[18px] font-black tracking-tighter transition-colors",
              active ? "text-[#151619]" : "text-white"
            )}
          >
            Kr
          </span>
          <span
            className={cn(
              "h-2 w-2 rounded-xs transition-colors",
              active ? "bg-[#0067F4]" : "bg-white/60"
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
          "absolute h-36 w-36 rounded-[34px] border-2 border-[#0067F4]/25 transition-all duration-500",
          active ? "scale-110 opacity-100" : "scale-75 opacity-0"
        )}
      />
      <span
        className={cn(
          "absolute h-44 w-44 rounded-[40px] border border-[#22C55E]/30 transition-all duration-700",
          active ? "scale-115 opacity-100" : "scale-75 opacity-0"
        )}
      />

      {/* Center App Badge */}
      <div
        className={cn(
          "relative flex h-[118px] w-[118px] flex-col items-center justify-between rounded-[26px] p-3 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.35)] transition-all duration-300",
          active
            ? "scale-105 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0067F4]"
            : "scale-100 bg-[#151619]"
        )}
      >
        <div className="flex w-full items-center justify-between">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[8px] font-bold transition-colors duration-300",
              active
                ? "bg-emerald-500 text-white"
                : "bg-white/10 text-white/70"
            )}
          >
            {active ? "↑ +233%" : "SEO"}
          </span>
        </div>

        {/* Brand emblem */}
        <svg viewBox="0 0 48 36" className="h-10 w-12" aria-hidden="true">
          <path
            d="M8 28 C12 14, 22 10, 24 22 C26 10, 36 14, 40 28"
            fill="none"
            stroke={active ? "#38BDF8" : "#FACC15"}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="9" r="3.5" fill={active ? "#22C55E" : "#FACC15"} />
        </svg>

        <div className="flex w-full items-center justify-between text-[9px] font-semibold text-white">
          <span className="truncate text-white/80">KRYPTON</span>
          <span
            className={cn(
              "rounded px-1.5 py-0.5 text-[8.5px] font-bold transition-colors duration-300",
              active ? "bg-white text-[#0067F4]" : "bg-white/15 text-white"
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
        "relative flex h-[176px] w-[248px] flex-col justify-between overflow-hidden rounded-2xl border p-3 shadow-md transition-all duration-300",
        active
          ? "border-[#0067F4]/35 bg-gradient-to-br from-[#0B1120] via-[#132145] to-[#0067F4]/80 text-white"
          : "border-black/10 bg-[#27272A] text-white grayscale"
      )}
    >
      {/* Mini Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="text-[9px] font-bold tracking-tight">KRYPTON OS</span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[7.5px] font-semibold transition-colors",
            active
              ? "bg-emerald-500/25 text-emerald-300"
              : "bg-white/10 text-white/70"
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
          <p className="text-[7px] leading-snug text-white/70">
            {active
              ? "Ship new features, AI flows & integrations without rewrites."
              : "Static workflows slow teams down as markets shift."}
          </p>
          <div className="flex gap-1">
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[7px] font-semibold transition-colors",
                active ? "bg-[#0067F4] text-white" : "bg-white/15 text-white/80"
              )}
            >
              {active ? "Deploy +" : "Locked"}
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[7px] text-white/80">
              API
            </span>
          </div>
        </div>

        {/* Right live card */}
        <div className="col-span-5 space-y-1.5 rounded-xl border border-white/15 bg-white/10 p-2">
          <div className="flex items-center justify-between text-[7px]">
            <span className="text-white/70">Scale</span>
            <span className={active ? "font-bold text-emerald-300" : "text-white/60"}>
              {active ? "4.8x" : "1.0x"}
            </span>
          </div>
          <div className="flex items-end gap-1 pt-1">
            <span className="h-3 w-2 rounded-xs bg-white/30" />
            <span
              className={cn(
                "w-2 rounded-xs transition-all duration-300",
                active ? "h-5 bg-sky-400" : "h-3 bg-white/30"
              )}
            />
            <span
              className={cn(
                "w-2 rounded-xs transition-all duration-300",
                active ? "h-7 bg-emerald-400" : "h-3 bg-white/30"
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
