"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/context/ToastContext";

export interface BrandColorSwatch {
  name: string;
  hex: string;
  rgb: string;
  usage: string;
  textDark: boolean;
  bordered?: boolean;
  accentHighlight?: {
    name: string;
    hex: string;
  };
}

const BRAND_COLORS: BrandColorSwatch[] = [
  {
    name: "Pure White",
    hex: "#FFFFFF",
    rgb: "RGB(255, 255, 255)",
    usage: "Primary gallery canvas, elevated cards & crisp negative space",
    textDark: true,
    bordered: true,
  },
  {
    name: "Light Sky Blue",
    hex: "#EAF3FF",
    rgb: "RGB(234, 243, 255)",
    usage: "Ice-blue surfaces, icon wells, soft sky bands & cyan facet highlights",
    textDark: true,
    bordered: true,
    accentHighlight: {
      name: "Cyan Highlight",
      hex: "#14C8FF",
    },
  },
  {
    name: "Royal Brand Blue",
    hex: "#1665F5",
    rgb: "RGB(22, 101, 245)",
    usage: "Primary faceted-K emblem, active links, focus rings & core accents",
    textDark: false,
  },
  {
    name: "Deep Midnight Navy",
    hex: "#071630",
    rgb: "RGB(7, 22, 48)",
    usage: "Authoritative headings, dark showcase panels & high-contrast CTAs",
    textDark: false,
  },
];

export function BrandColorPalette() {
  const { toast } = useToast();
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

  const handleCopy = async (hex: string, label: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Fallback when clipboard permission is unavailable
    }
    setCopiedHex(hex);
    toast.success(`Copied ${hex}`, `${label} color token copied to clipboard.`);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {BRAND_COLORS.map((swatch) => {
        const isCopied = copiedHex === swatch.hex;
        const isAccentCopied =
          swatch.accentHighlight && copiedHex === swatch.accentHighlight.hex;

        return (
          <div
            key={swatch.hex}
            className="group flex flex-col overflow-hidden rounded-[28px] border border-[#d6e6fa] bg-white p-2 card-shadow transition-transform duration-200 hover:-translate-y-1.5"
          >
            <button
              type="button"
              onClick={() => handleCopy(swatch.hex, swatch.name)}
              aria-label={`Copy ${swatch.name} hex color ${swatch.hex}`}
              style={{ backgroundColor: swatch.hex }}
              className={`relative flex h-36 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-4 text-left ${
                swatch.bordered ? "border border-[#cfe3ff]" : ""
              }`}
            >
              {swatch.accentHighlight && (
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: swatch.accentHighlight.hex }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5"
                />
              )}

              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-display text-[17px] font-semibold leading-tight ${
                    swatch.textDark ? "text-[#071630]" : "text-white"
                  }`}
                >
                  {swatch.name}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    swatch.textDark
                      ? "bg-[#071630]/6 text-[#071630] group-hover:bg-[#071630]/12"
                      : "bg-white/15 text-white group-hover:bg-white/25"
                  }`}
                >
                  {isCopied ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </div>

              <div className="flex w-full items-end justify-between">
                <span
                  className={`font-mono text-sm font-semibold tracking-wide ${
                    swatch.textDark ? "text-[#071630]" : "text-white"
                  }`}
                >
                  {swatch.hex}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    swatch.textDark
                      ? "bg-white/85 text-[#071630] ring-1 ring-[#cfe3ff]"
                      : "bg-white/15 text-white/95"
                  }`}
                >
                  {isCopied ? "Copied!" : "Click to copy"}
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col justify-between px-2.5 pb-2 pt-3">
              <div>
                <p className="font-mono text-[11px] text-[#647b9c]">{swatch.rgb}</p>
                <p className="mt-1 text-[13px] leading-snug text-[#42597a]">
                  {swatch.usage}
                </p>
              </div>

              {swatch.accentHighlight && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      swatch.accentHighlight!.hex,
                      swatch.accentHighlight!.name
                    )
                  }
                  aria-label={`Copy ${swatch.accentHighlight.name} hex color ${swatch.accentHighlight.hex}`}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#bae6fd] bg-[#f4f9ff] px-3 py-2 text-left transition-colors hover:border-[#14C8FF] hover:bg-[#eaf3ff]"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-[#071630]/10"
                      style={{ backgroundColor: swatch.accentHighlight.hex }}
                      aria-hidden="true"
                    />
                    <span className="text-[11.5px] font-semibold text-[#071630]">
                      {swatch.accentHighlight.name}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1665f5]">
                    {isAccentCopied ? "Copied!" : swatch.accentHighlight.hex}
                    {isAccentCopied ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    )}
                  </span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
