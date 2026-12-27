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
}

const BRAND_COLORS: BrandColorSwatch[] = [
  {
    name: "Blue",
    hex: "#0067F4",
    rgb: "RGB(0, 103, 244)",
    usage: "Primary brand mark, focus states, links & signature highlights",
    textDark: false,
  },
  {
    name: "White",
    hex: "#FFFFFF",
    rgb: "RGB(255, 255, 255)",
    usage: "Elevated cards, floating pills & clean UI surfaces",
    textDark: true,
    bordered: true,
  },
  {
    name: "Dark Blue",
    hex: "#001A49",
    rgb: "RGB(0, 26, 73)",
    usage: "Deep contrast panels, technical accents & editorial headers",
    textDark: false,
  },
  {
    name: "Black",
    hex: "#000000",
    rgb: "RGB(0, 0, 0)",
    usage: "Primary headings, dark pill CTAs & high-contrast typography",
    textDark: false,
  },
];

export function BrandColorPalette() {
  const { toast } = useToast();
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

  const handleCopy = async (swatch: BrandColorSwatch) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
    } catch {
      // Fallback when clipboard permission is unavailable
    }
    setCopiedHex(swatch.hex);
    toast.success(`Copied ${swatch.hex}`, `${swatch.name} color token copied to clipboard.`);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === swatch.hex ? null : prev));
    }, 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {BRAND_COLORS.map((swatch) => {
        const isCopied = copiedHex === swatch.hex;
        return (
          <button
            key={swatch.hex}
            type="button"
            onClick={() => handleCopy(swatch)}
            aria-label={`Copy ${swatch.name} hex color ${swatch.hex}`}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-[28px] bg-white p-2 text-left card-shadow transition-transform duration-200 hover:-translate-y-1.5"
          >
            <div
              style={{ backgroundColor: swatch.hex }}
              className={`relative flex h-36 w-full flex-col justify-between rounded-[22px] p-4 ${
                swatch.bordered ? "border border-black/10" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-display text-lg font-semibold ${
                    swatch.textDark ? "text-[#111827]" : "text-white"
                  }`}
                >
                  {swatch.name}
                </span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    swatch.textDark
                      ? "bg-black/5 text-[#111827] group-hover:bg-black/10"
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

              <div className="flex items-end justify-between">
                <span
                  className={`font-mono text-sm font-semibold tracking-wide ${
                    swatch.textDark ? "text-[#111827]" : "text-white"
                  }`}
                >
                  {swatch.hex}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    swatch.textDark
                      ? "bg-black/[0.06] text-[#323745]"
                      : "bg-white/15 text-white/90"
                  }`}
                >
                  {isCopied ? "Copied!" : "Click to copy"}
                </span>
              </div>
            </div>

            <div className="px-2.5 pb-2 pt-3">
              <p className="font-mono text-[11px] text-[#6b7280]">{swatch.rgb}</p>
              <p className="mt-1 text-[13px] leading-snug text-[#50576b]">
                {swatch.usage}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
