import * as React from "react";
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

function StepOneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#D9E8FF] via-[#EAF1FF] to-[#F3F7FF] p-5 sm:p-6 select-none",
        className
      )}
    >
      {/* Subtle radial top glow */}
      <div className="pointer-events-none absolute -top-12 left-1/2 h-36 w-56 -translate-x-1/2 rounded-full bg-white/60 blur-2xl" />

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Client Chat Bubble */}
        <div className="flex max-w-[86%] items-start gap-2.5 self-start rounded-[20px] rounded-tl-md bg-white p-3.5 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.12)]">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-[11px] font-bold text-white">
            A
          </span>
          <div>
            <p className="text-[11px] font-semibold text-[#64748B]">Your idea</p>
            <p className="mt-0.5 text-[12.5px] leading-snug font-medium text-[#151619]">
              We want to build an app that makes loans simple for our customers.
            </p>
          </div>
        </div>

        {/* KRYPTON Reply Bubble */}
        <div className="flex max-w-[84%] items-start gap-2.5 self-end rounded-[20px] rounded-br-md bg-[#0067F4] p-3.5 text-white shadow-[0_14px_30px_-10px_rgba(0,103,244,0.45)]">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-[10px] font-bold tracking-tight text-white">
            KR
          </span>
          <div>
            <p className="text-[11px] font-semibold text-blue-100">KRYPTON</p>
            <p className="mt-0.5 text-[12.5px] leading-snug font-medium">
              Love it. Who is it for, and what does success look like?
            </p>
          </div>
        </div>
      </div>

      {/* Discovery Call Mini Calendar Card */}
      <div className="relative z-10 mt-5 rounded-[22px] bg-white p-4 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.14)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#0067F4]">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
                <rect x="3" y="4" width="14" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="M3 8.5 H17" stroke="currentColor" strokeWidth="1.7" />
                <path d="M7 2.5 V5 M13 2.5 V5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <p className="text-[12.5px] font-semibold text-[#151619]">
                Free discovery call
              </p>
              <p className="text-[10.5px] text-[#64748B]">
                30 minutes · Google Meet
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Free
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
                  ? "bg-[#151619] text-white shadow-sm"
                  : "bg-[#F6F7F9] text-[#151619]"
              )}
            >
              <span
                className={cn(
                  "text-[9px] font-semibold uppercase tracking-wider",
                  slot.active ? "text-white/70" : "text-[#64748B]"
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

        {/* CTA Bar */}
        <div className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#151619] text-[12px] font-semibold text-white">
          <span aria-hidden="true">✦</span>
          <span>Book your call</span>
        </div>
      </div>
    </div>
  );
}

function StepTwoMockup({ className }: { className?: string }) {
  const rows = [
    { label: "Scope defined", approved: false },
    { label: "Strategy and roadmap", approved: false },
    { label: "Budget agreed", approved: false },
    { label: "Your sign-off", approved: true },
  ];

  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#DFC7FF] via-[#EFE5FF] to-[#F7F2FF] p-5 sm:p-7 select-none",
        className
      )}
    >
      <div className="w-full rounded-[24px] bg-white p-5 shadow-[0_20px_44px_-16px_rgba(76,29,149,0.2)]">
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 pb-4">
          <span className="text-[16px] font-bold tracking-tight text-[#151619]">
            Project plan
          </span>
          <div className="flex items-center -space-x-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#F59E0B] text-[9px] font-bold text-white">
              A
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#0067F4] text-[8.5px] font-bold text-white">
              KR
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#10B981] text-[9px] font-bold text-white">
              S
            </span>
          </div>
        </div>

        {/* Checklist Rows */}
        <div className="space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-2xl bg-[#F5F2FF] px-3.5 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[13px] font-medium text-[#151619]">
                  {row.label}
                </span>
              </div>

              {row.approved && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                  Approved
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepThreeMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#C8F3DF] via-[#E5FAEF] to-[#F3FDF8] p-4 sm:p-5 select-none",
        className
      )}
    >
      {/* Top Stage: iPhone + Floating Update Cards */}
      <div className="relative flex flex-1 items-start justify-between gap-2 pt-1">
        {/* iPhone Bezel */}
        <div className="relative z-10 w-[56%] max-w-[190px] rounded-[30px] border-[5px] border-[#151619] bg-white p-3 pb-8 shadow-[0_18px_38px_-14px_rgba(15,23,42,0.28)]">
          <div className="mx-auto mb-2.5 h-2.5 w-14 rounded-full bg-[#151619]" />
          <p className="text-[9px] text-[#64748B]">Good morning</p>
          <p className="text-[13px] font-bold tracking-tight text-[#151619]">
            Your app
          </p>

          <div className="mt-2.5 rounded-2xl bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#7C3AED] p-2.5 text-white">
            <p className="text-[8.5px] text-white/75">Status</p>
            <p className="mt-0.5 text-[13px] font-bold leading-tight">
              Ready to launch
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="h-7 rounded-lg bg-[#F1F5F9]" />
            <div className="h-7 rounded-lg bg-[#F1F5F9]" />
            <div className="h-7 rounded-lg bg-[#F1F5F9]" />
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-emerald-100" />
              <div className="h-2 flex-1 rounded bg-slate-100" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-blue-100" />
              <div className="h-2 w-2/3 rounded bg-slate-100" />
            </div>
          </div>
        </div>

        {/* Right Floating Widgets */}
        <div className="relative z-20 flex w-[48%] flex-col gap-3 pt-4">
          <div className="rounded-2xl bg-white p-3 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
            <div className="flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0067F4] text-[7px] font-bold text-white">
                KR
              </span>
              <span className="text-[9px] text-[#64748B]">Update · just now</span>
            </div>
            <p className="mt-1.5 text-[11px] font-semibold leading-snug text-[#151619]">
              Onboarding flow is live in staging
            </p>
          </div>

          <div className="rounded-2xl bg-white p-3 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
            <p className="text-[9px] text-[#64748B]">Tasks this sprint</p>
            <p className="mt-0.5 text-[18px] font-bold leading-none text-[#151619]">
              12<span className="text-[12px] font-medium text-[#94A3B8]"> / 15</span>
            </p>
            <div className="mt-2 flex items-center -space-x-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#F59E0B] text-[8px] font-bold text-white">
                A
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#0067F4] text-[7.5px] font-bold text-white">
                KR
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#10B981] text-[8px] font-bold text-white">
                S
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Build Progress Bar Card */}
      <div className="relative z-30 -mt-5 rounded-[20px] bg-white p-3.5 shadow-[0_18px_38px_-12px_rgba(15,23,42,0.18)]">
        <div className="flex items-center justify-between text-[12px] font-bold">
          <span className="text-[#151619]">Build progress</span>
          <span className="text-[#10B981]">80%</span>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E]" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1 text-[10px] font-medium text-[#323745]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] text-white">
                  ✓
                </span>
                Designs signed off
              </span>
              <span className="flex items-center gap-1">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] text-white">
                  ✓
                </span>
                Core features built
              </span>
            </div>
            <div className="flex items-center gap-1 text-[#64748B]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Testing in progress</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#151619] px-3 py-1.5 text-[10.5px] font-semibold text-white">
            <span>Launch</span>
            <span aria-hidden="true">🚀</span>
          </span>
        </div>
      </div>
    </div>
  );
}
