import * as React from "react";
import { cn } from "@/lib/utils";

export interface BenefitIconProps {
  index: number;
  className?: string;
}

export function BenefitIcon({ index, className }: BenefitIconProps) {
  return (
    <div
      className={cn(
        "group relative inline-flex h-24 w-24 items-center justify-center select-none",
        className
      )}
      aria-hidden="true"
    >
      {index === 0 && <GlobeImpactSvg />}
      {index === 1 && <RocketTeamSvg />}
      {index === 2 && <PricingBagClockSvg />}
      {index === 3 && <ExpertReviewsSvg />}
      {index === 4 && <PuzzleCollabSvg />}
      {index === 5 && <TargetArrowsSvg />}
    </div>
  );
}

function GlobeImpactSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Globe fill & meridian lines */}
      <circle cx="48" cy="52" r="22" fill="#0067F4" />
      <circle cx="48" cy="52" r="22" stroke="#151619" strokeWidth="2.2" />
      <ellipse cx="48" cy="52" rx="10" ry="22" stroke="#151619" strokeWidth="2" />
      <path d="M27 45 H69" stroke="#151619" strokeWidth="1.8" />
      <path d="M27 59 H69" stroke="#151619" strokeWidth="1.8" />
      <line x1="48" y1="30" x2="48" y2="74" stroke="#151619" strokeWidth="1.8" />

      {/* Top-left chat bubble */}
      <g className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-0.5">
        <rect
          x="16"
          y="22"
          width="24"
          height="16"
          rx="5"
          fill="#FFFFFF"
          stroke="#151619"
          strokeWidth="2"
        />
        <path d="M26 38 L22 43 L31 38" fill="#FFFFFF" stroke="#151619" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="23" cy="30" r="1.5" fill="#151619" />
        <circle cx="28" cy="30" r="1.5" fill="#151619" />
        <circle cx="33" cy="30" r="1.5" fill="#151619" />
      </g>

      {/* Top-right flag */}
      <g className="transition-transform duration-300 group-hover:-translate-y-1">
        <line x1="60" y1="33" x2="60" y2="14" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M60 15 H74 L70 20 L74 25 H60 Z" fill="#0067F4" stroke="#151619" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* Bottom-right dollar coin */}
      <g className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <circle cx="67" cy="69" r="9.5" fill="#FFFFFF" stroke="#151619" strokeWidth="2.2" />
        <text
          x="67"
          y="73"
          textAnchor="middle"
          fill="#151619"
          fontSize="11"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          $
        </text>
      </g>
    </svg>
  );
}

function RocketTeamSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Accent sparkles */}
      <circle cx="24" cy="24" r="2" fill="#0067F4" />
      <circle cx="72" cy="26" r="2" fill="#151619" />
      <path d="M68 15 L69.5 18.5 L73 20 L69.5 21.5 L68 25 L66.5 21.5 L63 20 L66.5 18.5 Z" fill="#0067F4" />

      {/* Center rocket */}
      <g className="transition-transform duration-300 group-hover:-translate-y-1.5">
        <path
          d="M48 14 C55 22, 57 34, 54 46 H42 C39 34, 41 22, 48 14 Z"
          fill="#FFFFFF"
          stroke="#151619"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M42 36 L36 44 L42 44 Z" fill="#0067F4" stroke="#151619" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M54 36 L60 44 L54 44 Z" fill="#0067F4" stroke="#151619" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="48" cy="30" r="4" fill="#0067F4" stroke="#151619" strokeWidth="1.8" />
        <path d="M45 47 L48 54 L51 47" stroke="#0067F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Left teammate */}
      <circle cx="31" cy="46" r="4.5" fill="#FFFFFF" stroke="#151619" strokeWidth="2" />
      <path
        d="M25 60 C25 54, 37 54, 37 60 V72 H25 V60 Z"
        fill="#0067F4"
        stroke="#151619"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="28" y1="72" x2="28" y2="82" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="34" y1="72" x2="34" y2="82" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M37 57 L43 52" stroke="#151619" strokeWidth="2" strokeLinecap="round" />

      {/* Right teammate */}
      <circle cx="65" cy="46" r="4.5" fill="#FFFFFF" stroke="#151619" strokeWidth="2" />
      <path
        d="M59 60 C59 54, 71 54, 71 60 V72 H59 V60 Z"
        fill="#0067F4"
        stroke="#151619"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="62" y1="72" x2="62" y2="82" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="68" y1="72" x2="68" y2="82" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M59 57 L53 52" stroke="#151619" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PricingBagClockSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Clock top-left */}
      <g className="transition-transform duration-300 group-hover:-rotate-6" style={{ transformOrigin: "34px 40px" }}>
        <circle cx="34" cy="40" r="16" fill="#FFFFFF" stroke="#151619" strokeWidth="2.2" />
        <circle cx="34" cy="40" r="12" stroke="#151619" strokeWidth="1" strokeDasharray="2 3" />
        <path d="M34 32 V40 L40 43" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Money Bag */}
      <g className="transition-transform duration-300 group-hover:-translate-y-1">
        <path
          d="M45 27 L41 20 H59 L55 27"
          fill="#0067F4"
          stroke="#151619"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M44 30 C35 37, 32 52, 34 65 C35 72, 42 75, 50 75 C58 75, 65 72, 66 65 C68 52, 65 37, 56 30 Z"
          fill="#0067F4"
          stroke="#151619"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="43" y1="30" x2="57" y2="30" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="50" cy="54" r="9" fill="#151619" />
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          $
        </text>
      </g>
    </svg>
  );
}

function ExpertReviewsSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Expert bust */}
      <circle cx="42" cy="48" r="9.5" fill="#FFFFFF" stroke="#151619" strokeWidth="2.2" />
      <path d="M34 45 C36 38, 49 38, 51 45" fill="#151619" />
      <path
        d="M27 72 C27 62, 57 62, 57 72 V76 H27 V72 Z"
        fill="#151619"
        stroke="#151619"
        strokeWidth="2"
      />
      <path d="M38 63 L42 71 L46 63" fill="#0067F4" />

      {/* Top 5-star review badge */}
      <g className="transition-transform duration-300 group-hover:-translate-y-1">
        <rect x="28" y="18" width="38" height="15" rx="4" fill="#FFFFFF" stroke="#151619" strokeWidth="2" />
        <path d="M35 25.5 H59" stroke="#0067F4" strokeWidth="4" strokeDasharray="3 2.5" strokeLinecap="round" />
      </g>

      {/* Bottom-right 5-star badge */}
      <g className="transition-transform duration-300 group-hover:translate-x-1">
        <rect x="44" y="54" width="36" height="14" rx="4" fill="#FFFFFF" stroke="#151619" strokeWidth="2" />
        <path d="M50 61 H74" stroke="#0067F4" strokeWidth="4" strokeDasharray="3 2.5" strokeLinecap="round" />
      </g>

      {/* Thumbs up chip */}
      <g className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <circle cx="71" cy="41" r="7.5" fill="#FFFFFF" stroke="#151619" strokeWidth="2" />
        <path d="M68 42 H73.5 V38.5 C73.5 37.5, 72 37.5, 71.5 39 L70 40.5 H68 Z" fill="#0067F4" />
      </g>
    </svg>
  );
}

function PuzzleCollabSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Top-left piece */}
      <path
        d="M22 22 H44 V30 C48 30, 48 36, 44 36 V46 H35 C35 42, 29 42, 29 46 H22 V22 Z"
        fill="#FFFFFF"
        stroke="#151619"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Top-right dark piece */}
      <path
        d="M52 22 H72 V46 H63 C63 42, 57 42, 57 46 H48 V36 C52 36, 52 30, 48 30 V22 H52 Z"
        fill="#151619"
        stroke="#151619"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Bottom-left piece */}
      <path
        d="M22 50 H29 C29 46, 35 46, 35 50 H44 V72 H22 V50 Z"
        fill="#FFFFFF"
        stroke="#151619"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Bottom-right vibrant blue piece snapping in */}
      <g className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1">
        <path
          d="M52 50 H59 C59 46, 65 46, 65 50 H74 V74 H50 V65 C46 65, 46 59, 50 59 V50 Z"
          fill="#0067F4"
          stroke="#0067F4"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function TargetArrowsSvg() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 overflow-visible" fill="none">
      {/* Bullseye */}
      <circle cx="44" cy="54" r="24" fill="#FFFFFF" stroke="#151619" strokeWidth="2.2" />
      <circle cx="44" cy="54" r="17" fill="#0067F4" />
      <circle cx="44" cy="54" r="10.5" fill="#FFFFFF" />
      <circle cx="44" cy="54" r="4.5" fill="#0067F4" />

      {/* Three arrows hitting bullseye */}
      <g className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:translate-y-1">
        <line x1="44" y1="54" x2="68" y2="28" stroke="#151619" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M64 27 L71 25 L69 32" stroke="#151619" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <line x1="44" y1="54" x2="54" y2="21" stroke="#151619" strokeWidth="2" strokeLinecap="round" />
        <path d="M51 22 L56 18 L57 24" stroke="#151619" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <line x1="44" y1="54" x2="77" y2="41" stroke="#151619" strokeWidth="2" strokeLinecap="round" />
        <path d="M73 38 L79 40 L75 45" stroke="#151619" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
