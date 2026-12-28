import * as React from "react";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { cn } from "@/lib/utils";

export interface StepMockupProps {
  stepIndex: 0 | 1 | 2;
  className?: string;
}

export function StepMockup({ stepIndex, className }: StepMockupProps) {
  if (stepIndex === 0) {
    return <StepOneMockup className={className} />;
  }
  if (stepIndex === 1) {
    return <StepTwoMockup className={className} />;
  }
  return <StepThreeMockup className={className} />;
}

function KryptonMiniBadge({
  surface = "light",
  className,
}: {
  surface?: "light" | "navy" | "glass";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        surface === "light" &&
          "bg-white ring-1 ring-[#cfe3ff] shadow-[0_2px_8px_-2px_rgba(7,22,48,0.16)]",
        surface === "navy" &&
          "bg-[#071630] ring-1 ring-[#38bdf8]/35 shadow-[0_4px_12px_-3px_rgba(7,22,48,0.45)]",
        surface === "glass" &&
          "bg-white/95 ring-1 ring-white/40 shadow-[0_4px_12px_-4px_rgba(7,22,48,0.28)]",
        className
      )}
      aria-hidden="true"
    >
      <KryptonLogo
        variant="glyph"
        size="sm"
        dark={surface === "navy"}
        className="h-full w-full [&>svg]:h-[60%] [&>svg]:w-[60%]"
      />
    </span>
  );
}

function StepOneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#cfe3ff]/80 bg-gradient-to-br from-[#e6f2ff] via-[#eef6ff] to-[#f4f9ff] p-5 sm:p-6 select-none",
        className
      )}
    >
      {/* Subtle glacier-blue top sheen & blueprint dot accent */}
      <div className="pointer-events-none absolute -top-12 left-1/2 h-36 w-60 -translate-x-1/2 rounded-full bg-white/80 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[#1665f5]/10 blur-2xl" />

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Client Chat Bubble */}
        <div className="flex max-w-[86%] items-start gap-2.5 self-start rounded-[20px] rounded-tl-md border border-[#dceafe] bg-white p-3.5 shadow-[0_12px_28px_-12px_rgba(7,22,48,0.14)]">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#cfe3ff] bg-[#eaf3ff] text-[11px] font-bold text-[#1665f5]">
            A
          </span>
          <div>
            <p className="text-[11px] font-semibold text-[#647b9c]">
              Your idea
            </p>
            <p className="mt-0.5 text-[12.5px] leading-snug font-medium text-[#071630]">
              We want to build an app that makes loans simple for our customers.
            </p>
          </div>
        </div>

        {/* KRYPTON Reply Bubble */}
        <div className="flex max-w-[85%] items-start gap-2.5 self-end rounded-[20px] rounded-br-md bg-[#1665f5] p-3.5 text-white shadow-[0_14px_30px_-10px_rgba(22,101,245,0.45)]">
          <KryptonMiniBadge surface="glass" className="h-7 w-7" />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.06em] text-[#bae6fd]">
              KRYPTON
            </p>
            <p className="mt-0.5 text-[12.5px] leading-snug font-medium text-white">
              Love it. Who is it for, and what does success look like?
            </p>
          </div>
        </div>
      </div>

      {/* Discovery Call Mini Calendar Card */}
      <div className="relative z-10 mt-5 rounded-[22px] border border-[#dceafe] bg-white p-4 shadow-[0_18px_40px_-14px_rgba(7,22,48,0.14)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#cfe3ff] bg-[#eaf3ff] text-[#1665f5]">
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="4"
                  width="14"
                  height="13"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M3 8.5 H17"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M7 2.5 V5 M13 2.5 V5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-[12.5px] font-semibold text-[#071630]">
                Free discovery call
              </p>
              <p className="text-[10.5px] text-[#42597a]">
                30 min · Google Meet
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bae0ff] bg-[#eaf3ff] px-2.5 py-1 text-[10.5px] font-semibold text-[#1665f5]">
            <KryptonMiniBadge surface="light" className="h-3.5 w-3.5" />
            <span>Free</span>
          </span>
        </div>

        {/* Date Picker Pills */}
        <div className="mt-3.5 grid grid-cols-4 gap-2">
          {[
            { day: "MON", num: "12", active: false },
            { day: "TUE", num: "13", active: true },
            { day: "WED", num: "14", active: false },
            { day: "THU", num: "15", active: false },
          ].map((slot) => (
            <div
              key={slot.day}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl py-2 text-center transition-colors",
                slot.active
                  ? "bg-[#071630] text-white shadow-[0_8px_18px_-6px_rgba(7,22,48,0.45)]"
                  : "border border-[#e2eeff] bg-[#f4f9ff] text-[#071630]"
              )}
            >
              <span
                className={cn(
                  "text-[9px] font-semibold uppercase tracking-wider",
                  slot.active ? "text-[#7dd3fc]" : "text-[#647b9c]"
                )}
              >
                {slot.day}
              </span>
              <span className="mt-0.5 text-[14px] font-bold leading-none">
                {slot.num}
              </span>
            </div>
          ))}
        </div>

        {/* Deep Navy CTA Bar */}
        <div className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#071630] text-[12px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,22,48,0.5)]">
          <KryptonMiniBadge surface="navy" className="h-5 w-5" />
          <span>Book your call</span>
        </div>
      </div>
    </div>
  );
}

function StepTwoMockup({ className }: { className?: string }) {
  const rows = [
    { label: "Scope defined", approved: false },
    { label: "Architecture & UI", approved: false },
    { label: "Fixed timeline", approved: false },
    { label: "Your sign-off", approved: true },
  ];

  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-[#cfe3ff]/80 bg-gradient-to-br from-[#e0eeff] via-[#e8f2ff] to-[#eff6ff] p-5 sm:p-7 select-none",
        className
      )}
    >
      {/* Soft radial royal highlight */}
      <div className="pointer-events-none absolute -top-14 -right-10 h-44 w-44 rounded-full bg-[#1665f5]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-[#14c8ff]/15 blur-3xl" />

      <div className="relative z-10 w-full rounded-[24px] border border-[#d6e6fa] bg-white p-5 shadow-[0_22px_46px_-16px_rgba(7,22,48,0.16)]">
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 pb-4">
          <div className="flex items-center gap-2.5">
            <KryptonMiniBadge surface="light" className="h-7 w-7" />
            <span className="text-[16px] font-bold tracking-tight text-[#071630]">
              Project blueprint
            </span>
          </div>

          <div className="flex items-center -space-x-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#071630] text-[9px] font-bold text-white">
              A
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#1665f5] text-[8.5px] font-bold text-white shadow-xs">
              KR
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#0ea5e9] text-[9px] font-bold text-white">
              S
            </span>
          </div>
        </div>

        {/* Checklist Rows */}
        <div className="space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-2xl border border-[#e2eeff] bg-[#f4f9ff] px-3.5 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1665f5] text-white shadow-[0_4px_10px_-3px_rgba(22,101,245,0.55)]">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3 w-3"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[13px] font-medium text-[#071630]">
                  {row.label}
                </span>
              </div>

              {row.approved && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#bae0ff] bg-[#dff2ff] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0c4a9e]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14c8ff]" />
                  Approved
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Blueprint Meta Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#eaf3ff] pt-3 text-[11px]">
          <span className="font-mono text-[#647b9c]">SPEC · v1.0 LOCKED</span>
          <span className="font-semibold text-[#1665f5]">Ready for Sprint 1</span>
        </div>
      </div>
    </div>
  );
}

function StepThreeMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#1d3f7a] bg-gradient-to-br from-[#071630] via-[#0a2147] to-[#0e2c5e] p-4 sm:p-5 select-none",
        className
      )}
    >
      {/* Luminous Cyan & Royal Blue Ambient Glows */}
      <div className="pointer-events-none absolute -top-12 right-0 h-44 w-44 rounded-full bg-[#1665f5]/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 -left-10 h-40 w-40 rounded-full bg-[#14c8ff]/20 blur-3xl" />

      {/* Top Stage: iPhone + Floating White Update Cards */}
      <div className="relative flex flex-1 items-start justify-between gap-2.5 pt-1">
        {/* iPhone Bezel */}
        <div className="relative z-10 w-[56%] max-w-[192px] rounded-[30px] border-[5px] border-[#173668] bg-white p-3 pb-8 shadow-[0_22px_44px_-12px_rgba(2,8,23,0.65)] ring-1 ring-white/15">
          <div className="mx-auto mb-2.5 h-2.5 w-14 rounded-full bg-[#071630]" />
          <p className="text-[9px] text-[#647b9c]">Good morning</p>
          <p className="text-[13px] font-bold tracking-tight text-[#071630]">
            Your app
          </p>

          <div className="mt-2.5 rounded-2xl bg-gradient-to-br from-[#14c8ff] via-[#1665f5] to-[#0f4fd1] p-2.5 text-white shadow-[0_10px_22px_-8px_rgba(22,101,245,0.65)]">
            <p className="text-[8.5px] font-medium text-white/85">Status</p>
            <p className="mt-0.5 text-[13px] font-bold leading-tight">
              Ready to launch
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="h-7 rounded-lg bg-[#eaf3ff]" />
            <div className="h-7 rounded-lg bg-[#eaf3ff]" />
            <div className="h-7 rounded-lg bg-[#eaf3ff]" />
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-[#dff2ff]" />
              <div className="h-2 flex-1 rounded bg-[#eef5ff]" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-[#cfe3ff]" />
              <div className="h-2 w-2/3 rounded bg-[#eef5ff]" />
            </div>
          </div>
        </div>

        {/* Right Floating White Widgets */}
        <div className="relative z-20 flex w-[48%] flex-col gap-3 pt-4">
          <div className="rounded-2xl border border-[#dceafe] bg-white p-3 shadow-[0_18px_36px_-10px_rgba(2,8,23,0.45)]">
            <div className="flex items-center gap-1.5">
              <KryptonMiniBadge surface="light" className="h-4.5 w-4.5" />
              <span className="text-[9px] font-semibold text-[#1665f5]">
                KR Update
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-semibold leading-snug text-[#071630]">
              Live in staging
            </p>
            <p className="mt-0.5 text-[9.5px] text-[#647b9c]">
              Onboarding & checkout verified
            </p>
          </div>

          <div className="rounded-2xl border border-[#dceafe] bg-white p-3 shadow-[0_18px_36px_-10px_rgba(2,8,23,0.45)]">
            <p className="text-[9px] font-medium text-[#647b9c]">
              Tasks this sprint
            </p>
            <p className="mt-0.5 text-[18px] font-bold leading-none text-[#071630]">
              12
              <span className="text-[12px] font-medium text-[#647b9c]">
                {" "}
                / 15
              </span>
            </p>
            <div className="mt-2 flex items-center -space-x-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#071630] text-[8px] font-bold text-white">
                A
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#1665f5] text-[7.5px] font-bold text-white">
                KR
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#0ea5e9] text-[8px] font-bold text-white">
                S
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Build Progress Bar Card */}
      <div className="relative z-30 -mt-5 rounded-[20px] border border-[#dceafe] bg-white p-3.5 shadow-[0_20px_42px_-12px_rgba(2,8,23,0.55)]">
        <div className="flex items-center justify-between text-[12px] font-bold">
          <span className="text-[#071630]">Build progress</span>
          <span className="text-[#1665f5]">100%</span>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#eaf3ff]">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-[#1665f5] via-[#0ea5e9] to-[#14c8ff]" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1 text-[10px] font-medium text-[#42597a]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1665f5] text-[8px] text-white">
                  ✓
                </span>
                Designs signed off
              </span>
              <span className="flex items-center gap-1">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1665f5] text-[8px] text-white">
                  ✓
                </span>
                Core features built
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#0c4a9e]">
              <KryptonMiniBadge surface="light" className="h-3.5 w-3.5" />
              <span className="font-semibold">All checks passed</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#071630] px-3 py-1.5 text-[10.5px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(7,22,48,0.45)]">
            <span>Launch</span>
            <span aria-hidden="true">🚀</span>
          </span>
        </div>
      </div>
    </div>
  );
}
