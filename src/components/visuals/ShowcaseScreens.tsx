import * as React from "react";
import { cn } from "@/lib/utils";

export interface ShowcaseScreenProps {
  screenId: string;
  compact?: boolean;
  className?: string;
}

interface ChromeProps {
  domain: string;
  compact?: boolean;
  dark?: boolean;
  children: React.ReactNode;
}

function BrowserFrame({ domain, compact, dark, children }: ChromeProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col overflow-hidden rounded-[12px] border shadow-[0_14px_34px_-12px_rgba(15,23,42,0.28)]",
        dark
          ? "border-white/15 bg-[#0e1015] text-white"
          : "border-black/10 bg-white text-[#151619]"
      )}
    >
      {/* macOS Top Chrome */}
      <div
        className={cn(
          "flex shrink-0 items-center justify-between border-b px-2.5",
          compact ? "h-4 px-1.5" : "h-6 px-3",
          dark ? "border-white/10 bg-[#181a22]" : "border-black/5 bg-[#f7f8fa]"
        )}
      >
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "rounded-full bg-[#ff5f57]",
              compact ? "h-1.5 w-1.5" : "h-2 w-2"
            )}
          />
          <span
            className={cn(
              "rounded-full bg-[#febc2e]",
              compact ? "h-1.5 w-1.5" : "h-2 w-2"
            )}
          />
          <span
            className={cn(
              "rounded-full bg-[#28c840]",
              compact ? "h-1.5 w-1.5" : "h-2 w-2"
            )}
          />
        </div>
        <div
          className={cn(
            "truncate rounded-full px-2 py-0.5 font-medium tracking-tight",
            compact ? "text-[6px]" : "text-[9px]",
            dark ? "bg-white/10 text-white/75" : "bg-black/[0.04] text-[#50576b]"
          )}
        >
          {domain}
        </div>
        <div className={compact ? "w-4" : "w-8"} />
      </div>

      {/* Screen Content */}
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function renderScreenContent(screenId: string, compact: boolean): React.ReactNode {
  switch (screenId) {
    case "fluent-ai-academy":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF9DB] via-[#FEF3C7] to-[#E0F2FE] p-2.5 sm:p-4">
          {/* Playful decorative sun & A/B tiles */}
          {!compact && (
            <>
              <svg
                viewBox="0 0 64 64"
                className="pointer-events-none absolute -top-2 right-4 h-12 w-12 opacity-90"
                aria-hidden="true"
              >
                <circle cx="32" cy="32" r="14" fill="#FBBF24" />
                <g stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
                  <line x1="32" y1="6" x2="32" y2="12" />
                  <line x1="32" y1="52" x2="32" y2="58" />
                  <line x1="6" y1="32" x2="12" y2="32" />
                  <line x1="52" y1="32" x2="58" y2="32" />
                  <line x1="14" y1="14" x2="18" y2="18" />
                  <line x1="46" y1="46" x2="50" y2="50" />
                  <line x1="50" y1="14" x2="46" y2="18" />
                  <line x1="18" y1="46" x2="14" y2="50" />
                </g>
              </svg>
              <div className="pointer-events-none absolute bottom-2 left-2.5 z-20 flex gap-1">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#EF4444] text-[10px] font-bold text-white shadow-sm">
                  A
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#3B82F6] text-[10px] font-bold text-white shadow-sm">
                  B
                </span>
              </div>
              <div className="pointer-events-none absolute bottom-2 right-3 z-20 rounded-md bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-[#5B21B6] shadow-sm">
                📖 AI Tutor
              </div>
            </>
          )}
          <BrowserFrame domain="ai.fluentacademy.in" compact={compact}>
            <div className="relative flex h-full flex-col justify-between bg-gradient-to-b from-[#5B21F6] via-[#6D28D9] to-[#4338CA] p-2.5 text-white">
              {/* Top Nav */}
              <div className="flex items-center justify-between rounded-lg bg-white px-2 py-1 text-[#151619]">
                <span className={cn("font-bold text-[#5B21F6]", compact ? "text-[6px]" : "text-[9px]")}>
                  FluentAI
                </span>
                {!compact && (
                  <div className="flex items-center gap-2 text-[7px] font-medium text-[#50576b]">
                    <span>Features</span>
                    <span>Reviews</span>
                    <span>Parent</span>
                  </div>
                )}
                <span
                  className={cn(
                    "rounded-full bg-[#5B21F6] px-1.5 py-0.5 font-semibold text-white",
                    compact ? "text-[5px]" : "text-[7px]"
                  )}
                >
                  Start Now
                </span>
              </div>

              {/* Hero Copy */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="mb-1 flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F472B6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#60A5FA]" />
                </div>
                <p
                  className={cn(
                    "font-bold leading-tight tracking-tight text-white",
                    compact ? "text-[8px]" : "text-[13px] sm:text-[15px]"
                  )}
                >
                  English made fun
                  <br />
                  and personal with AI
                </p>
                {!compact && (
                  <p className="mt-1 text-[8px] text-white/80">
                    with AI-powered books and a talking chatbot
                  </p>
                )}
                <span
                  className={cn(
                    "mt-1.5 rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#4C1D95] shadow",
                    compact ? "text-[5px]" : "text-[8px]"
                  )}
                >
                  Start Learning Now
                </span>
              </div>

              {/* Botanical wave foreground */}
              <svg
                viewBox="0 0 320 42"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-6 w-full opacity-90"
                aria-hidden="true"
              >
                <path
                  d="M0 24 Q 45 6 95 22 T 190 18 T 320 20 L320 42 L0 42 Z"
                  fill="#312E81"
                />
                <path
                  d="M0 32 Q 70 14 140 30 T 260 24 T 320 28 L320 42 L0 42 Z"
                  fill="#1E1B4B"
                />
              </svg>
            </div>
          </BrowserFrame>
        </div>
      );

    case "beyond-stays":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FEF3E2] via-[#FDE6C4] to-[#FBD5A5] p-2.5 sm:p-4">
          {!compact && (
            <svg
              viewBox="0 0 64 64"
              className="pointer-events-none absolute -top-2 right-6 h-12 w-12 opacity-90"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="13" fill="#F59E0B" />
              <g stroke="#D97706" strokeWidth="2.5" strokeLinecap="round">
                <line x1="32" y1="8" x2="32" y2="14" />
                <line x1="32" y1="50" x2="32" y2="56" />
                <line x1="8" y1="32" x2="14" y2="32" />
                <line x1="50" y1="32" x2="56" y2="32" />
              </g>
            </svg>
          )}
          <BrowserFrame domain="beyondstays.in" compact={compact}>
            <div className="relative flex h-full flex-col justify-between bg-gradient-to-br from-[#7C2D12] via-[#B45309] to-[#451A03] p-2.5 text-white">
              {/* Warm sunlit room SVG backdrop */}
              <svg
                viewBox="0 0 300 180"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                aria-hidden="true"
              >
                <rect x="130" y="14" width="66" height="105" rx="3" fill="#FBBF24" opacity="0.55" />
                <rect x="134" y="18" width="28" height="96" fill="#FDE68A" opacity="0.7" />
                <rect x="24" y="24" width="54" height="68" rx="2" fill="#1C1917" stroke="#FDBA74" strokeWidth="2" />
                <rect x="0" y="128" width="300" height="52" fill="#431407" />
                <rect x="30" y="114" width="150" height="30" rx="6" fill="#FFFBEB" opacity="0.88" />
                <circle cx="242" cy="52" r="22" fill="#78350F" />
              </svg>
              <div className="relative z-10 flex items-center justify-between">
                <span className={cn("font-bold tracking-tight", compact ? "text-[7px]" : "text-[10px]")}>
                  beyond.
                </span>
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[7px] font-semibold text-[#7C2D12]">
                  Book Stay
                </span>
              </div>
              <div className="relative z-10 mt-auto flex items-end justify-between gap-2 rounded-lg bg-gradient-to-t from-black/70 via-black/35 to-transparent p-2">
                <div>
                  <p className={cn("font-semibold leading-tight", compact ? "text-[7px]" : "text-[12px]")}>
                    Family Stays,
                    <br />
                    Crafted Warmly
                  </p>
                  {!compact && (
                    <p className="mt-0.5 text-[7px] text-amber-100/85">
                      Boutique villas · Instant WhatsApp desk
                    </p>
                  )}
                </div>
                {!compact && (
                  <div className="flex gap-1">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[8px] font-bold text-white">
                      W
                    </span>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#7C2D12]">
                      →
                    </span>
                  </div>
                )}
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "novapay-finserv":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBE9EC] via-[#F5D6DB] to-[#EED5E7] p-2.5 sm:p-4">
          <BrowserFrame domain="novapayfinserv.com" compact={compact} dark>
            <div className="relative flex h-full flex-col justify-between bg-[radial-gradient(circle_at_25%_85%,#881337_0%,#1F0A12_48%,#0B0B0F_100%)] p-3 text-white">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-[#E11D48] text-[7px] font-bold">
                    N
                  </span>
                  <span className={cn("font-semibold tracking-tight", compact ? "text-[6px]" : "text-[9px]")}>
                    NOVAPAY
                  </span>
                </div>
                {!compact && (
                  <div className="flex gap-2 text-[6.5px] text-white/65">
                    <span>Loans</span>
                    <span>Eligibility</span>
                    <span>Contact</span>
                  </div>
                )}
              </div>

              {/* Split Content */}
              <div className="my-auto grid grid-cols-12 items-center gap-2 py-1">
                <div className="col-span-7 space-y-1.5">
                  <span className="inline-block rounded-full border border-rose-400/30 bg-rose-500/15 px-1.5 py-0.5 text-[6px] font-medium text-rose-200">
                    SME & Personal Credit
                  </span>
                  <p
                    className={cn(
                      "font-bold leading-tight tracking-tight",
                      compact ? "text-[7.5px]" : "text-[11px] sm:text-[13px]"
                    )}
                  >
                    NovaPay Finserv:
                    <br />
                    Smarter Way of Getting Loans
                  </p>
                  {!compact && (
                    <p className="text-[7px] leading-snug text-white/65">
                      Transparent rates, 4-minute digital underwriting, zero hidden charges.
                    </p>
                  )}
                  <span
                    className={cn(
                      "inline-block rounded-full bg-gradient-to-r from-[#E11D48] to-[#FB7185] px-2.5 py-0.5 font-semibold text-white shadow-[0_4px_14px_rgba(225,29,72,0.5)]",
                      compact ? "text-[5px]" : "text-[7.5px]"
                    )}
                  >
                    Enquiry Now
                  </span>
                </div>

                <div className="col-span-5">
                  <div className="rounded-lg border border-white/15 bg-white/[0.06] p-2 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-[6.5px] text-white/70">
                      <span>Approval</span>
                      <span className="text-emerald-400">98.2%</span>
                    </div>
                    <div className="mt-1.5 space-y-1">
                      <div className="h-1.5 w-full rounded-full bg-white/10">
                        <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-rose-500 to-amber-400" />
                      </div>
                      <div className="flex justify-between text-[6px] text-white/60">
                        <span>₹25L Limit</span>
                        <span>3.8 min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "paypulse-global":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF0FF] via-[#E0E4FF] to-[#D6CCFF] p-2.5 sm:p-4">
          <BrowserFrame domain="paypulse.global" compact={compact} dark>
            <div className="relative flex h-full flex-col justify-between bg-[radial-gradient(circle_at_50%_42%,#5B21B6_0%,#2E1065_45%,#0D0B1A_100%)] p-2.5 text-white">
              {/* Top Nav */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#A855F7]" />
                  <span className={cn("font-semibold", compact ? "text-[6px]" : "text-[8.5px]")}>
                    PayPulse
                  </span>
                </div>
                <span className="rounded-full bg-[#6D28D9] px-2 py-0.5 text-[6px] font-medium text-white">
                  Request a demo
                </span>
              </div>

              {/* 3D Isometric Glowing Cubes SVG */}
              <div className="my-auto flex flex-col items-center">
                <svg
                  viewBox="0 0 180 95"
                  className={cn("w-full", compact ? "h-12" : "h-20 sm:h-24")}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cubeTopA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F8FAFC" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>
                    <linearGradient id="cubeTopB" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#818CF8" />
                    </linearGradient>
                    <linearGradient id="cubeTopC" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="100%" stopColor="#FB7185" />
                    </linearGradient>
                  </defs>
                  {/* Left Cube */}
                  <g transform="translate(36,24)">
                    <polygon points="24,0 48,14 24,28 0,14" fill="url(#cubeTopB)" />
                    <polygon points="0,14 24,28 24,52 0,38" fill="#312E81" />
                    <polygon points="48,14 24,28 24,52 48,38" fill="#4338CA" />
                    <circle cx="24" cy="14" r="5" fill="#fff" opacity="0.9" />
                  </g>
                  {/* Right Cube */}
                  <g transform="translate(96,24)">
                    <polygon points="24,0 48,14 24,28 0,14" fill="url(#cubeTopA)" />
                    <polygon points="0,14 24,28 24,52 0,38" fill="#4C1D95" />
                    <polygon points="48,14 24,28 24,52 48,38" fill="#6D28D9" />
                    <rect x="19" y="9" width="10" height="10" rx="2" fill="#6366F1" />
                  </g>
                  {/* Center Elevated Cube */}
                  <g transform="translate(66,6)">
                    <polygon points="24,0 48,14 24,28 0,14" fill="#1E1B4B" stroke="#A78BFA" strokeWidth="1" />
                    <polygon points="0,14 24,28 24,52 0,38" fill="#0F172A" />
                    <polygon points="48,14 24,28 24,52 48,38" fill="url(#cubeTopC)" opacity="0.9" />
                    <circle cx="24" cy="14" r="5" fill="#A855F7" />
                  </g>
                </svg>

                <p
                  className={cn(
                    "mt-0.5 text-center font-semibold tracking-tight text-white",
                    compact ? "text-[7px]" : "text-[11px]"
                  )}
                >
                  Empowering Global Digital Businesses
                </p>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "atelier-repose":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDF1EB] via-[#F9DED1] to-[#F5CBB7] p-2.5 sm:p-4">
          <BrowserFrame domain="atelierrepose.in" compact={compact}>
            <div className="relative flex h-full flex-col bg-gradient-to-br from-[#431407] via-[#7C2D12] to-[#9A3412] text-white">
              {/* Top Promo Banner */}
              <div className="bg-[#DC2626] px-2 py-0.5 text-center text-[6px] font-semibold uppercase tracking-wider text-white">
                Sleep Festival · Free 100-Night Trial
              </div>
              <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1">
                <span className={cn("font-bold tracking-wider", compact ? "text-[6px]" : "text-[8.5px]")}>
                  ATELIER REPOSE
                </span>
                {!compact && (
                  <div className="flex gap-2 text-[6px] text-white/75">
                    <span>Mattresses</span>
                    <span>Pillows</span>
                    <span>Stores</span>
                  </div>
                )}
              </div>
              <div className="relative flex flex-1 items-center justify-between p-3">
                <div className="z-10 max-w-[65%] space-y-1">
                  <p className={cn("font-semibold leading-tight", compact ? "text-[7.5px]" : "text-[12px]")}>
                    Leave your sleep to us.
                    <br />
                    Wake up fully rested.
                  </p>
                  {!compact && (
                    <p className="text-[6.5px] text-orange-100/80">
                      Engineered orthopedic & hybrid sleep systems crafted for modern homes.
                    </p>
                  )}
                  <span className="inline-block rounded bg-[#EA580C] px-2 py-0.5 text-[6.5px] font-semibold text-white">
                    Explore Mattresses
                  </span>
                </div>
                {/* Stylized mattress layers */}
                <svg viewBox="0 0 80 70" className="h-14 w-16 shrink-0 opacity-90" aria-hidden="true">
                  <rect x="6" y="34" width="68" height="16" rx="4" fill="#FFF7ED" />
                  <rect x="6" y="46" width="68" height="12" rx="3" fill="#FDBA74" />
                  <rect x="14" y="24" width="22" height="10" rx="4" fill="#FFFFFF" />
                  <circle cx="56" cy="18" r="8" fill="#FDE68A" opacity="0.45" />
                </svg>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "good-homestory":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4EFEA] via-[#EAE0D5] to-[#DFD3C3] p-2.5 sm:p-4">
          {!compact && (
            <svg
              viewBox="0 0 50 50"
              className="pointer-events-none absolute bottom-1.5 left-2 z-20 h-9 w-9"
              aria-hidden="true"
            >
              <path d="M25 46 C20 30, 8 24, 6 10 C18 14, 24 24, 25 46 Z" fill="#15803D" />
              <path d="M25 46 C30 30, 42 22, 44 8 C32 12, 26 24, 25 46 Z" fill="#22C55E" />
            </svg>
          )}
          <BrowserFrame domain="goodhomestory.com" compact={compact}>
            <div className="relative flex h-full flex-col justify-between bg-gradient-to-br from-[#F5EFE6] via-[#E8DFCA] to-[#D4C5B0] p-3 text-[#292524]">
              <div className="flex items-center justify-between">
                <span className={cn("font-semibold", compact ? "text-[6px]" : "text-[8.5px]")}>
                  Good Homestory
                </span>
                <span className="rounded-full bg-[#B45309] px-2 py-0.5 text-[6px] font-medium text-white">
                  Book Studio
                </span>
              </div>
              <div className="my-auto grid grid-cols-12 items-center gap-2">
                <div className="col-span-7">
                  <p className={cn("font-semibold leading-tight", compact ? "text-[7.5px]" : "text-[11px]")}>
                    Every space is a story worth getting right
                  </p>
                  {!compact && (
                    <p className="mt-1 text-[6.5px] text-[#57534E]">
                      Bespoke architectural interiors & warm modular kitchens.
                    </p>
                  )}
                </div>
                <div className="col-span-5 flex justify-end">
                  <svg viewBox="0 0 64 64" className="h-14 w-14 rounded-lg bg-[#FFFBEB] p-1 shadow-sm" aria-hidden="true">
                    <rect x="8" y="34" width="48" height="22" rx="2" fill="#D97706" opacity="0.25" />
                    <path d="M18 34 A14 14 0 0 1 46 34" fill="#F59E0B" opacity="0.4" />
                    <rect x="20" y="14" width="24" height="16" rx="2" fill="#78350F" opacity="0.2" />
                  </svg>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "senquire-ai":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F3FF] via-[#D3E6FF] to-[#C2DCFF] p-2.5 sm:p-4">
          <BrowserFrame domain="senquire.ai" compact={compact}>
            <div className="flex h-full flex-col justify-between bg-[#F8FAFC] p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-[#0067F4]">Senquire Copilot</span>
                <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[6px] font-semibold text-emerald-700">
                  98.4% Grounded
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2 py-1">
                <div className="col-span-4 space-y-1 rounded-lg bg-white p-1.5 shadow-xs">
                  <div className="h-2 w-full rounded bg-[#E0ECFF]" />
                  <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                  <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                  <div className="h-1.5 w-full rounded bg-slate-100" />
                </div>
                <div className="col-span-8 space-y-1.5 rounded-lg border border-blue-100 bg-white p-2 shadow-xs">
                  <p className={cn("font-semibold text-[#151619]", compact ? "text-[6.5px]" : "text-[9px]")}>
                    Q3 Enterprise SLA Summary
                  </p>
                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded bg-slate-200" />
                    <div className="h-1.5 w-5/6 rounded bg-slate-200" />
                  </div>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    <span className="rounded bg-blue-50 px-1 py-0.5 text-[5.5px] font-medium text-[#0067F4]">
                      [1] SLA_Policy.pdf
                    </span>
                    <span className="rounded bg-blue-50 px-1 py-0.5 text-[5.5px] font-medium text-[#0067F4]">
                      [2] Audit_Log
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "fleet-enable":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5] to-[#A7F3D0] p-2.5 sm:p-4">
          <BrowserFrame domain="fleetenable.io" compact={compact} dark>
            <div className="flex h-full flex-col justify-between bg-[#0B131E] p-2.5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-emerald-400">FleetEnable Dispatch</span>
                <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[6px] text-emerald-300">
                  ● 142 Active
                </span>
              </div>
              <svg viewBox="0 0 220 80" className="my-1 h-16 w-full" aria-hidden="true">
                <path
                  d="M16 58 Q 68 18 118 44 T 204 22"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <circle cx="16" cy="58" r="5" fill="#34D399" />
                <circle cx="118" cy="44" r="6" fill="#0067F4" stroke="#fff" strokeWidth="1.5" />
                <circle cx="204" cy="22" r="5" fill="#34D399" />
              </svg>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="rounded bg-white/5 p-1">
                  <div className="text-[8px] font-bold text-white">1.2M+</div>
                  <div className="text-[5px] text-white/60">Shipments</div>
                </div>
                <div className="rounded bg-white/5 p-1">
                  <div className="text-[8px] font-bold text-emerald-400">99.4%</div>
                  <div className="text-[5px] text-white/60">On-Time</div>
                </div>
                <div className="rounded bg-white/5 p-1">
                  <div className="text-[8px] font-bold text-sky-400">24ms</div>
                  <div className="text-[5px] text-white/60">Telemetry</div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "paneluxe-studio":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] p-2.5 sm:p-4">
          <BrowserFrame domain="paneluxe.co" compact={compact}>
            <div className="flex h-full items-center justify-between bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] p-3">
              <div className="space-y-1.5">
                <span className="text-[7px] font-semibold uppercase tracking-widest text-slate-500">
                  PANELUXE
                </span>
                <p className={cn("font-semibold leading-tight text-slate-900", compact ? "text-[7px]" : "text-[11px]")}>
                  Architectural
                  <br />
                  Surfaces
                </p>
                <span className="inline-block rounded-full bg-[#151619] px-2 py-0.5 text-[6px] font-medium text-white">
                  Download CAD →
                </span>
              </div>
              <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0" aria-hidden="true">
                <polygon points="20,12 56,6 64,62 28,70" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                <polygon points="12,18 20,12 28,70 18,64" fill="#CBD5E1" />
                <line x1="36" y1="18" x2="41" y2="54" stroke="#94A3B8" strokeWidth="1.2" />
              </svg>
            </div>
          </BrowserFrame>
        </div>
      );

    case "conquer-health":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E6F7F2] via-[#CCF0E4] to-[#B4E8D7] p-2.5 sm:p-4">
          <BrowserFrame domain="conquerhealth.app" compact={compact}>
            <div className="flex h-full items-center justify-between bg-gradient-to-br from-[#0F766E] to-[#064E3B] p-3 text-white">
              <div className="space-y-1">
                <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[6px] font-medium">
                  iOS & Android
                </span>
                <p className={cn("font-bold leading-tight", compact ? "text-[7.5px]" : "text-[11px]")}>
                  Conquer Health
                </p>
                <p className="text-[6.5px] text-emerald-100/80">92% Weekly Readiness</p>
              </div>
              <div className="flex h-20 w-12 flex-col items-center justify-center rounded-xl border-2 border-white/25 bg-[#042F2E] p-1.5 shadow-lg">
                <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
                  <circle cx="18" cy="18" r="13" fill="none" stroke="#134E4A" strokeWidth="3.5" />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="3.5"
                    strokeDasharray="68 100"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="mt-1 text-[6px] font-bold text-emerald-300">92%</span>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "wishon-jobs":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#C7D2FE] p-2.5 sm:p-4">
          <BrowserFrame domain="wishon.jobs" compact={compact}>
            <div className="flex h-full flex-col justify-between bg-white p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-[#1D4ED8]">Wishon Talent</span>
                <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[6px] font-semibold text-[#0067F4]">
                  48h Match
                </span>
              </div>
              <div className="space-y-1.5">
                {[
                  { role: "Staff Next.js Engineer", score: "98% Match" },
                  { role: "Senior Product Designer", score: "96% Match" },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F8FAFC] px-2 py-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-4 w-4 rounded-full bg-[#0067F4]/15 text-center text-[7px] font-bold leading-4 text-[#0067F4]">
                        ★
                      </span>
                      <span className="text-[7px] font-semibold text-[#151619]">{item.role}</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[5.5px] font-semibold text-emerald-700">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "mach-cloud":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EBF0F7] via-[#D9E2EF] to-[#C6D4E7] p-2.5 sm:p-4">
          <BrowserFrame domain="machcloud.dev" compact={compact} dark>
            <div className="flex h-full flex-col justify-between bg-[#0D1117] p-2.5 font-mono text-white">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-sky-400">mach.dev</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[6px] text-emerald-300">
                  28ms p95
                </span>
              </div>
              <div className="space-y-1 rounded-lg border border-white/10 bg-black/50 p-2 text-[6.5px] text-slate-300">
                <div>$ mach deploy --prod</div>
                <div className="text-emerald-400">✓ Built 18 edge routes in 1.4s</div>
                <div className="text-sky-400">✓ Live at edge-bom-01.mach.dev</div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-[#0067F4] to-[#38BDF8]" />
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "beyond-clan":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF3E8] via-[#F2E2C9] to-[#E6CEAA] p-2.5 sm:p-4">
          <BrowserFrame domain="beyondclan.com" compact={compact} dark>
            <div className="relative flex h-full flex-col justify-between bg-[radial-gradient(circle_at_60%_30%,#78350F_0%,#1C1917_55%,#09090B_100%)] p-3 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-semibold uppercase tracking-widest text-amber-300">
                  Beyond Clan
                </span>
                <span className="rounded-full border border-amber-300/40 px-1.5 py-0.5 text-[5.5px] text-amber-200">
                  Events
                </span>
              </div>
              <div className="my-auto">
                <p className={cn("font-semibold leading-tight", compact ? "text-[7.5px]" : "text-[11px]")}>
                  Luxury Elegance,
                  <br />
                  Flawlessly Executed
                </p>
                <span className="mt-1.5 inline-block rounded-full bg-amber-400 px-2 py-0.5 text-[6px] font-bold text-black">
                  Start Conversation
                </span>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "isaka-group":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFF3F8] via-[#DFEAFA] to-[#CFDFF8] p-2.5 sm:p-4">
          <BrowserFrame domain="isakagroup.com" compact={compact}>
            <div className="flex h-full flex-col justify-between bg-[#F8FAFC] p-2.5">
              <p className={cn("font-semibold leading-tight text-[#0F172A]", compact ? "text-[7.5px]" : "text-[11px]")}>
                A world of opportunity,
                <br />
                brought closer.
              </p>
              <svg viewBox="0 0 200 56" className="h-12 w-full rounded-lg bg-[#0F172A]" aria-hidden="true">
                <rect x="0" y="0" width="200" height="56" rx="6" fill="#1E293B" />
                <rect x="18" y="20" width="14" height="36" fill="#334155" />
                <rect x="38" y="12" width="18" height="44" fill="#475569" />
                <rect x="64" y="24" width="14" height="32" fill="#334155" />
                <rect x="90" y="16" width="20" height="40" fill="#64748B" />
                <rect x="122" y="22" width="16" height="34" fill="#475569" />
                <circle cx="168" cy="18" r="8" fill="#FBBF24" opacity="0.7" />
              </svg>
            </div>
          </BrowserFrame>
        </div>
      );

    case "vault-protocol":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#ECEBFF] via-[#DCD8FF] to-[#C8C2FF] p-2.5 sm:p-4">
          <BrowserFrame domain="vaultx.network" compact={compact} dark>
            <div className="flex h-full flex-col justify-between bg-[#0E0C24] p-2.5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-indigo-300">VaultX MPC</span>
                <span className="rounded-full bg-indigo-500/25 px-1.5 py-0.5 text-[6px] text-indigo-200">
                  3/5 Signed ✓
                </span>
              </div>
              <div className="my-auto flex items-center justify-between gap-2">
                <div>
                  <div className="text-[12px] font-bold text-white">$420M+</div>
                  <div className="text-[6px] text-indigo-200/75">Institutional Custody</div>
                </div>
                <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
                  <path d="M20 4 L34 10 V20 C34 29 27 34 20 37 C13 34 6 29 6 20 V10 Z" fill="#4F46E5" opacity="0.35" stroke="#818CF8" strokeWidth="2" />
                  <path d="M14 20 L18 24 L26 16" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "caindil-brand":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F5F7] via-[#E5E7EB] to-[#D1D5DB] p-2.5 sm:p-4">
          <BrowserFrame domain="caindil.design" compact={compact}>
            <div className="grid h-full grid-cols-2 gap-1.5 bg-white p-2">
              <div className="flex flex-col justify-between rounded-lg bg-[#151619] p-2 text-white">
                <span className="text-[12px] font-bold leading-none">Aa</span>
                <span className="text-[6px] text-white/70">Satoshi / Inter</span>
              </div>
              <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC]">
                <span className="text-[12px] font-black tracking-tighter text-[#0067F4]">Kr</span>
              </div>
              <div className="flex items-center justify-center rounded-lg bg-[#0067F4] text-[7px] font-bold text-white">
                Grid 8px
              </div>
              <div className="flex items-center justify-center rounded-lg bg-slate-100 text-[7px] font-semibold text-slate-700">
                Brand Kit
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "kinetix-mvp":
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F2FF] via-[#D5E8FF] to-[#BFD9FF] p-2.5 sm:p-4">
          <BrowserFrame domain="kinetix.build" compact={compact}>
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1E1B4B] to-[#312E81] p-2.5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[6px] font-semibold text-amber-300">
                  14-Day MVP
                </span>
                <span className="text-[8px] font-bold text-emerald-400">$18.4K MRR ↑</span>
              </div>
              <svg viewBox="0 0 180 50" className="h-10 w-full" aria-hidden="true">
                <path
                  d="M4 42 Q 44 38 72 28 T 126 18 T 176 6"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex gap-1">
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[5.5px]">Auth ✓</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[5.5px]">Billing ✓</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[5.5px]">Analytics ✓</span>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );

    case "aurora-growth":
    default:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EDFDF3] via-[#D3F9E2] to-[#B7F2CF] p-2.5 sm:p-4">
          <BrowserFrame domain="auroraorganic.in" compact={compact}>
            <div className="flex h-full flex-col justify-between bg-white p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-[#15803D]">Aurora Growth</span>
                <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[6px] font-bold text-emerald-700">
                  +310% Organic
                </span>
              </div>
              <svg viewBox="0 0 180 54" className="h-12 w-full" aria-hidden="true">
                <path
                  d="M6 46 C40 44, 72 34, 102 24 C132 14, 152 10, 174 4 L174 52 L6 52 Z"
                  fill="#22C55E"
                  opacity="0.18"
                />
                <path
                  d="M6 46 C40 44, 72 34, 102 24 C132 14, 152 10, 174 4"
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex justify-between text-[6px] font-medium text-slate-500">
                <span>99 Lighthouse</span>
                <span>JSON-LD Ready</span>
              </div>
            </div>
          </BrowserFrame>
        </div>
      );
  }
}

interface CompactScreenConfig {
  domain: string;
  dark?: boolean;
  backdrop: string;
  screenBg: string;
  badge: string;
  badgeCls: string;
  headline: string;
  headlineCls: string;
  metric: string;
  metricCls: string;
  cta: string;
  ctaCls: string;
}

const COMPACT_SCREENS: Record<string, CompactScreenConfig> = {
  "fluent-ai-academy": {
    domain: "ai.fluentacademy.in",
    backdrop: "bg-gradient-to-br from-[#FFF9DB] via-[#FEF3C7] to-[#E0F2FE]",
    screenBg: "bg-gradient-to-br from-[#5B21F6] via-[#6D28D9] to-[#4338CA] text-white",
    badge: "FluentAI · EdTech",
    badgeCls: "bg-white text-[#5B21F6]",
    headline: "English made fun and personal with AI",
    headlineCls: "text-white",
    metric: "45K+ active learners",
    metricCls: "border border-white/20 bg-white/15 text-amber-200",
    cta: "Start Learning",
    ctaCls: "bg-white text-[#4C1D95]",
  },
  "beyond-stays": {
    domain: "beyondstays.in",
    backdrop: "bg-gradient-to-br from-[#FEF3E2] via-[#FDE6C4] to-[#FBD5A5]",
    screenBg: "bg-gradient-to-br from-[#7C2D12] via-[#B45309] to-[#451A03] text-white",
    badge: "beyond. · Hospitality",
    badgeCls: "border border-amber-300/30 bg-amber-300/20 text-amber-100",
    headline: "Family Stays, Crafted Warmly",
    headlineCls: "text-white",
    metric: "3.2x direct bookings",
    metricCls: "border border-white/15 bg-black/30 text-amber-100",
    cta: "Book Stay",
    ctaCls: "bg-white text-[#7C2D12]",
  },
  "novapay-finserv": {
    domain: "novapayfinserv.com",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#FBE9EC] via-[#F5D6DB] to-[#EED5E7]",
    screenBg:
      "bg-[radial-gradient(circle_at_25%_85%,#881337_0%,#1F0A12_52%,#0B0B0F_100%)] text-white",
    badge: "NOVAPAY · SME Credit",
    badgeCls: "border border-rose-400/35 bg-rose-500/20 text-rose-200",
    headline: "Smarter Way of Getting Loans",
    headlineCls: "text-white",
    metric: "98.2% Approval · 3.8 min",
    metricCls: "border border-white/15 bg-white/10 text-emerald-300",
    cta: "Enquiry Now",
    ctaCls: "bg-gradient-to-r from-[#E11D48] to-[#FB7185] text-white",
  },
  "paypulse-global": {
    domain: "paypulse.global",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#EEF0FF] via-[#E0E4FF] to-[#D6CCFF]",
    screenBg:
      "bg-[radial-gradient(circle_at_50%_35%,#5B21B6_0%,#2E1065_48%,#0D0B1A_100%)] text-white",
    badge: "PayPulse · Fintech",
    badgeCls: "border border-sky-400/30 bg-sky-400/20 text-sky-200",
    headline: "Empowering Global Digital Businesses",
    headlineCls: "text-white",
    metric: "99.98% uptime",
    metricCls: "border border-white/15 bg-white/10 text-indigo-100",
    cta: "Request Demo",
    ctaCls: "bg-[#6D28D9] text-white",
  },
  "atelier-repose": {
    domain: "atelierrepose.in",
    backdrop: "bg-gradient-to-br from-[#FDF1EB] via-[#F9DED1] to-[#F5CBB7]",
    screenBg: "bg-gradient-to-br from-[#431407] via-[#7C2D12] to-[#9A3412] text-white",
    badge: "ATELIER REPOSE · 100-Night Trial",
    badgeCls: "bg-[#DC2626] text-white",
    headline: "Leave your sleep to us. Wake up rested.",
    headlineCls: "text-white",
    metric: "+164% conversion lift",
    metricCls: "border border-white/20 bg-white/15 text-orange-100",
    cta: "Explore",
    ctaCls: "bg-[#EA580C] text-white",
  },
  "good-homestory": {
    domain: "goodhomestory.com",
    backdrop: "bg-gradient-to-br from-[#F4EFEA] via-[#EAE0D5] to-[#DFD3C3]",
    screenBg: "bg-gradient-to-br from-[#F5EFE6] via-[#E8DFCA] to-[#D4C5B0] text-[#292524]",
    badge: "Good Homestory · Interiors",
    badgeCls: "border border-[#78350F]/20 bg-[#78350F]/10 text-[#78350F]",
    headline: "Every space is a story worth getting right",
    headlineCls: "text-[#292524]",
    metric: "2.4x lead velocity",
    metricCls: "border border-[#78350F]/15 bg-white/80 text-[#57534E]",
    cta: "Book Studio",
    ctaCls: "bg-[#B45309] text-white",
  },
  "senquire-ai": {
    domain: "senquire.ai",
    backdrop: "bg-gradient-to-br from-[#E8F3FF] via-[#D3E6FF] to-[#C2DCFF]",
    screenBg: "bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#DBEAFE] text-[#151619]",
    badge: "Senquire Copilot · AI & Data",
    badgeCls: "border border-[#0067F4]/20 bg-[#0067F4]/10 text-[#0067F4]",
    headline: "Enterprise docs into instant grounded answers",
    headlineCls: "text-[#0F172A]",
    metric: "98.4% Grounded · 68% faster",
    metricCls: "bg-emerald-100 text-emerald-800",
    cta: "RAG Copilot",
    ctaCls: "bg-[#0067F4] text-white",
  },
  "fleet-enable": {
    domain: "fleetenable.io",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5] to-[#A7F3D0]",
    screenBg: "bg-gradient-to-br from-[#0B131E] via-[#0F1E2E] to-[#064E3B] text-white",
    badge: "FleetEnable · 142 Active",
    badgeCls: "border border-emerald-400/30 bg-emerald-500/20 text-emerald-300",
    headline: "Autonomous dispatch for modern carriers",
    headlineCls: "text-white",
    metric: "1.2M+ shipments · 99.4% On-Time",
    metricCls: "border border-white/15 bg-white/10 text-sky-300",
    cta: "24ms Live",
    ctaCls: "bg-emerald-500 text-[#052E16]",
  },
  "paneluxe-studio": {
    domain: "paneluxe.co",
    backdrop: "bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1]",
    screenBg: "bg-gradient-to-br from-[#F8FAFC] via-[#EEF2F6] to-[#E2E8F0] text-slate-900",
    badge: "PANELUXE · Industrial",
    badgeCls: "border border-slate-900/15 bg-slate-900/10 text-slate-700",
    headline: "Precision architectural surfaces at scale",
    headlineCls: "text-slate-900",
    metric: "40+ global showrooms",
    metricCls: "border border-slate-200 bg-white text-slate-700",
    cta: "Download CAD",
    ctaCls: "bg-[#151619] text-white",
  },
  "conquer-health": {
    domain: "conquerhealth.app",
    backdrop: "bg-gradient-to-br from-[#E6F7F2] via-[#CCF0E4] to-[#B4E8D7]",
    screenBg: "bg-gradient-to-br from-[#0F766E] via-[#0D5C54] to-[#064E3B] text-white",
    badge: "Conquer Health · iOS & Android",
    badgeCls: "border border-white/20 bg-white/15 text-emerald-100",
    headline: "Preventive care built around your week",
    headlineCls: "text-white",
    metric: "92% Weekly Readiness",
    metricCls: "border border-emerald-400/25 bg-[#042F2E] text-emerald-300",
    cta: "HealthTech",
    ctaCls: "bg-emerald-400 text-[#042F2E]",
  },
  "wishon-jobs": {
    domain: "wishon.jobs",
    backdrop: "bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#C7D2FE]",
    screenBg: "bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF2FF] text-[#151619]",
    badge: "Wishon Talent · HR Tech",
    badgeCls: "border border-blue-200 bg-blue-50 text-[#1D4ED8]",
    headline: "Verified engineering teams matched in 48h",
    headlineCls: "text-[#0F172A]",
    metric: "98% Match · 12K+ vetted",
    metricCls: "bg-emerald-100 text-emerald-800",
    cta: "48h Match",
    ctaCls: "bg-[#0067F4] text-white",
  },
  "mach-cloud": {
    domain: "machcloud.dev",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#EBF0F7] via-[#D9E2EF] to-[#C6D4E7]",
    screenBg: "bg-gradient-to-br from-[#0D1117] via-[#0F172A] to-[#082F49] text-white",
    badge: "mach.dev · Developer Tools",
    badgeCls: "border border-sky-400/30 bg-sky-500/20 text-sky-300",
    headline: "Edge deployments at zero cold-start",
    headlineCls: "font-mono text-white",
    metric: "28ms p95 · 1.4s build",
    metricCls: "border border-emerald-400/25 bg-emerald-500/20 text-emerald-300",
    cta: "Edge Live",
    ctaCls: "bg-gradient-to-r from-[#0067F4] to-[#38BDF8] text-white",
  },
  "beyond-clan": {
    domain: "beyondclan.com",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#FAF3E8] via-[#F2E2C9] to-[#E6CEAA]",
    screenBg:
      "bg-[radial-gradient(circle_at_65%_25%,#78350F_0%,#1C1917_58%,#09090B_100%)] text-white",
    badge: "BEYOND CLAN · Events",
    badgeCls: "border border-amber-300/40 bg-amber-400/10 text-amber-200",
    headline: "Luxury Elegance, Flawlessly Executed",
    headlineCls: "text-white",
    metric: "180+ flagship events",
    metricCls: "border border-white/15 bg-white/10 text-amber-100",
    cta: "Start Talk",
    ctaCls: "bg-amber-400 text-black",
  },
  "isaka-group": {
    domain: "isakagroup.com",
    backdrop: "bg-gradient-to-br from-[#EFF3F8] via-[#DFEAFA] to-[#CFDFF8]",
    screenBg: "bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E2E8F0] text-[#0F172A]",
    badge: "Isaka Group · Conglomerate",
    badgeCls: "bg-[#0F172A] text-white",
    headline: "A world of opportunity, brought closer.",
    headlineCls: "text-[#0F172A]",
    metric: "14 portfolio ventures",
    metricCls: "border border-amber-200 bg-amber-100 text-amber-900",
    cta: "Investor Hub",
    ctaCls: "bg-[#1E293B] text-white",
  },
  "vault-protocol": {
    domain: "vaultx.network",
    dark: true,
    backdrop: "bg-gradient-to-br from-[#ECEBFF] via-[#DCD8FF] to-[#C8C2FF]",
    screenBg: "bg-gradient-to-br from-[#0E0C24] via-[#1E1B4B] to-[#312E81] text-white",
    badge: "VaultX MPC · Web3 Security",
    badgeCls: "border border-indigo-400/30 bg-indigo-500/25 text-indigo-200",
    headline: "Institutional custody without single points",
    headlineCls: "text-white",
    metric: "$420M+ secured",
    metricCls: "border border-emerald-400/25 bg-emerald-500/20 text-emerald-300",
    cta: "3/5 Signed",
    ctaCls: "bg-indigo-500 text-white",
  },
  "caindil-brand": {
    domain: "caindil.design",
    backdrop: "bg-gradient-to-br from-[#F5F5F7] via-[#E5E7EB] to-[#D1D5DB]",
    screenBg: "bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] text-[#151619]",
    badge: "Caindil · Brand Identity",
    badgeCls: "bg-[#151619] text-white",
    headline: "Typography, grid, and unmistakable marks",
    headlineCls: "text-[#151619]",
    metric: "Full Brand System",
    metricCls: "border border-slate-200 bg-slate-100 text-slate-700",
    cta: "Grid 8px",
    ctaCls: "bg-[#0067F4] text-white",
  },
  "kinetix-mvp": {
    domain: "kinetix.build",
    backdrop: "bg-gradient-to-br from-[#E8F2FF] via-[#D5E8FF] to-[#BFD9FF]",
    screenBg: "bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#1D4ED8] text-white",
    badge: "Kinetix · 14-Day MVP",
    badgeCls: "border border-white/20 bg-white/15 text-amber-300",
    headline: "Figma wireframe to live SaaS in 14 days",
    headlineCls: "text-white",
    metric: "$18.4K MRR ↑",
    metricCls: "border border-emerald-400/25 bg-emerald-500/20 text-emerald-300",
    cta: "Stripe Ready",
    ctaCls: "bg-white text-[#1E1B4B]",
  },
  "aurora-growth": {
    domain: "auroraorganic.in",
    backdrop: "bg-gradient-to-br from-[#EDFDF3] via-[#D3F9E2] to-[#B7F2CF]",
    screenBg: "bg-gradient-to-br from-white via-[#F0FDF4] to-[#DCFCE7] text-[#151619]",
    badge: "Aurora Growth · SEO & CRO",
    badgeCls: "bg-[#15803D] text-white",
    headline: "Technical SEO & funnels that compound",
    headlineCls: "text-[#052E16]",
    metric: "+310% Organic",
    metricCls: "border border-emerald-200 bg-emerald-100 text-emerald-800",
    cta: "99 Lighthouse",
    ctaCls: "bg-[#16A34A] text-white",
  },
};

function renderCompactScreen(screenId: string): React.ReactNode {
  const card = COMPACT_SCREENS[screenId] ?? COMPACT_SCREENS["aurora-growth"];
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center p-2 @[260px]:p-3 @[400px]:p-4",
        card.backdrop
      )}
    >
      <div
        className={cn(
          "flex h-full w-full flex-col overflow-hidden rounded-[12px] border shadow-[0_14px_34px_-12px_rgba(15,23,42,0.28)]",
          card.dark
            ? "border-white/15 bg-[#0e1015] text-white"
            : "border-black/10 bg-white text-[#151619]"
        )}
      >
        <div
          className={cn(
            "relative flex h-4 shrink-0 items-center justify-center border-b px-2 @[260px]:h-5 @[400px]:h-6",
            card.dark ? "border-white/10 bg-[#181a22]" : "border-black/5 bg-[#f7f8fa]"
          )}
        >
          <span
            aria-hidden="true"
            className="absolute left-2 h-1.5 w-1.5 rounded-full bg-[#ff5f57] shadow-[8px_0_0_#febc2e,16px_0_0_#28c840] @[400px]:left-2.5 @[400px]:h-2 @[400px]:w-2 @[400px]:shadow-[11px_0_0_#febc2e,22px_0_0_#28c840]"
          />
          <span
            className={cn(
              "max-w-[58%] truncate rounded-full px-2 py-0.5 text-[6.5px] font-medium tracking-tight @[260px]:text-[8px] @[400px]:text-[9.5px]",
              card.dark ? "bg-white/10 text-white/75" : "bg-black/[0.04] text-[#50576b]"
            )}
          >
            {card.domain}
          </span>
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col justify-between overflow-hidden p-2.5 @[260px]:p-3.5 @[400px]:p-5",
            card.screenBg
          )}
        >
          <span
            className={cn(
              "self-start rounded-full px-2 py-0.5 text-[6.5px] font-bold tracking-wide @[260px]:px-2.5 @[260px]:text-[8px] @[400px]:text-[9.5px]",
              card.badgeCls
            )}
          >
            {card.badge}
          </span>
          <p
            className={cn(
              "my-auto line-clamp-2 font-display text-[10px] font-bold leading-[1.15] tracking-tight @[260px]:text-[15px] @[400px]:text-[20px]",
              card.headlineCls
            )}
          >
            {card.headline}
          </p>
          <div className="flex items-center justify-between gap-1.5">
            <span
              className={cn(
                "inline-flex truncate rounded-full px-2 py-0.5 text-[6.5px] font-semibold @[260px]:px-2.5 @[260px]:py-1 @[260px]:text-[8px] @[400px]:text-[9.5px]",
                card.metricCls
              )}
            >
              {card.metric}
            </span>
            <span
              className={cn(
                "hidden shrink-0 rounded-full px-2 py-0.5 text-[6.5px] font-semibold @[220px]:inline-flex @[260px]:px-2.5 @[260px]:py-1 @[260px]:text-[8px] @[400px]:text-[9.5px]",
                card.ctaCls
              )}
            >
              {card.cta}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseScreen({
  screenId,
  compact = false,
  className,
}: ShowcaseScreenProps) {
  if (compact) {
    return (
      <div className={cn("@container h-full w-full overflow-hidden select-none", className)}>
        {renderCompactScreen(screenId)}
      </div>
    );
  }
  return (
    <div className={cn("h-full w-full overflow-hidden select-none", className)}>
      {renderScreenContent(screenId, false)}
    </div>
  );
}

export function WorkInsetCard({
  screenId,
  className,
}: {
  screenId: string;
  className?: string;
}) {
  if (screenId === "novapay-finserv") {
    return (
      <div
        className={cn(
          "w-full rounded-[18px] border border-black/10 bg-white p-3 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.28)]",
          className
        )}
      >
        <p className="text-center text-[10px] font-bold tracking-tight text-[#151619]">
          Where Others Fall Short{" "}
          <span className="text-[#0067F4]">NovaPay Delivers</span>
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[7.5px]">
          <div className="rounded-xl bg-rose-50/80 p-2">
            <p className="mb-1 font-semibold text-rose-700">Without NovaPay</p>
            <ul className="space-y-1 text-slate-600">
              <li className="flex items-center gap-1">
                <span className="text-rose-500">✕</span> Slow manual review
              </li>
              <li className="flex items-center gap-1">
                <span className="text-rose-500">✕</span> Hidden charges
              </li>
              <li className="flex items-center gap-1">
                <span className="text-rose-500">✕</span> Zero post-loan help
              </li>
            </ul>
          </div>
          <div className="rounded-xl bg-sky-50/80 p-2">
            <p className="mb-1 font-semibold text-[#0067F4]">With NovaPay</p>
            <ul className="space-y-1 text-slate-700">
              <li className="flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 4-min eligibility
              </li>
              <li className="flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Zero hidden fees
              </li>
              <li className="flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Dedicated advisor
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (screenId === "fluent-ai-academy") {
    return (
      <div
        className={cn(
          "w-full rounded-[18px] border border-black/10 bg-white p-3 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.28)]",
          className
        )}
      >
        <p className="text-center text-[10px] font-bold text-[#151619]">
          Features Overview
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[7.5px] font-bold">
          <div className="flex items-center justify-between rounded-xl bg-[#FEF08A] p-2 text-[#713F12]">
            <span>Chat-Enabled English</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#22C55E] text-[9px] text-white">
              AI
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FED7AA] p-2 text-[#7C2D12]">
            <span>Books That Build</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#0EA5E9] text-[9px] text-white">
              📖
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#BBF7D0] p-2 text-[#14532D]">
            <span>Smart Quizzes</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#8B5CF6] text-[9px] text-white">
              ✓
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FBCFE8] p-2 text-[#831843]">
            <span>Growth Tracker</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#3B82F6] text-[9px] text-white">
              ↑
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (screenId === "paypulse-global") {
    return (
      <div
        className={cn(
          "w-full rounded-[18px] border border-black/10 bg-[#FAF9FF] p-3 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.28)]",
          className
        )}
      >
        <div className="grid grid-cols-12 items-center gap-2">
          <div className="col-span-7 grid grid-cols-2 gap-1 text-[7px] font-semibold text-[#1E1B4B]">
            {["Payouts", "Settlements", "API Hooks", "Compliance", "Reporting", "Automation"].map(
              (mod) => (
                <div
                  key={mod}
                  className="flex items-center gap-1 rounded-lg border border-indigo-100 bg-white px-1.5 py-1"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
                  <span>{mod}</span>
                </div>
              )
            )}
          </div>
          <div className="col-span-5 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-2 text-white">
            <div className="text-[6.5px] text-indigo-100">Treasury Wallet</div>
            <div className="mt-1 text-[10px] font-bold">₹14.8L</div>
            <div className="mt-1 inline-block rounded-full bg-white/20 px-1.5 py-0.5 text-[5.5px]">
              Instant Settle
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full rounded-[18px] border border-black/10 bg-white p-3 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.28)]",
        className
      )}
    >
      <p className="text-center text-[10px] font-bold text-[#151619]">
        Our Most-Loved Mattresses
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[7px]">
        {[
          { name: "RESELIO", price: "₹12,499", bg: "bg-amber-50", tag: "Top Rated" },
          { name: "FOAMBLISS", price: "₹15,999", bg: "bg-sky-50", tag: "Cooling" },
          { name: "SPINE-PRO", price: "₹18,499", bg: "bg-rose-50", tag: "Ortho" },
        ].map((item) => (
          <div key={item.name} className={cn("rounded-xl border border-black/5 p-1.5", item.bg)}>
            <span className="inline-block rounded-full bg-[#DC2626] px-1 py-0.5 text-[5px] font-semibold text-white">
              {item.tag}
            </span>
            <div className="my-1.5 h-5 rounded bg-white shadow-xs" />
            <div className="font-bold text-[#151619]">{item.name}</div>
            <div className="text-[6px] text-[#50576b]">{item.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
