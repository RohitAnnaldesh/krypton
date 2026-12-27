import type { Metadata } from "next";
import { ArrowRight, X } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KryptonLogo } from "@/components/brand/KryptonLogo";
import { BookCallTriggerButton } from "@/components/contact/ContactForm";
import { BrandColorPalette } from "./BrandInteractive";

export const metadata: Metadata = createPageMetadata({
  title: "Brand Assets & Guidelines",
  description:
    "Official KRYPTON brand guidelines — logo variations (Glyph, Inline, Stacked), misuse rules, interactive color palette (#0067F4, #001A49, #000000, #FFFFFF), and Plus Jakarta Sans & Inter typography.",
  path: "/brand",
  keywords: [
    "KRYPTON Brand Kit",
    "KRYPTON Logo Guidelines",
    "Brand Identity System",
    "Design System Typography",
  ],
});

const THINGS_TO_AVOID = [
  {
    title: "Don't Add Effects",
    caption: "Never apply heavy drop shadows, neon glows, or gradient strokes to the mark.",
    demoClass:
      "drop-shadow-[0_0_16px_rgba(0,103,244,0.85)] blur-[0.4px] contrast-150",
  },
  {
    title: "Don't Stretch",
    caption: "Always preserve the original 1:1 proportions when scaling the logo.",
    demoClass: "scale-x-[1.55] scale-y-[0.72]",
  },
  {
    title: "Don't Flip",
    caption: "Never mirror or invert the geometric K prism horizontally or vertically.",
    demoClass: "-scale-y-100 -scale-x-100",
  },
  {
    title: "Don't Rotate",
    caption: "Keep the brand lockup anchored upright on the horizontal baseline.",
    demoClass: "rotate-[28deg]",
  },
];

const TYPE_WEIGHTS = [
  { weight: "400", label: "Regular", className: "font-normal" },
  { weight: "500", label: "Medium", className: "font-medium" },
  { weight: "600", label: "Semibold", className: "font-semibold" },
  { weight: "700", label: "Bold", className: "font-bold" },
];

export default function BrandPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#111827]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Brand Assets", item: "/brand" },
        ]}
      />
      <Navbar />

      <main className="overflow-x-clip">
        {/* Hero with subtle architectural blueprint watermark */}
        <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
          {/* Faint tilted background blueprint watermark matching subpage_brand.png */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 flex justify-center overflow-hidden opacity-[0.06] select-none"
          >
            <div className="-rotate-3 scale-110">
              <KryptonLogo variant="watermark" tone="mono-dark" />
            </div>
          </div>

          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <h1 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.035em] text-[#111827] sm:text-[52px]">
              KRYPTON Brand Assets
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#323745] sm:text-[17px]">
              Everything you need to show off the KRYPTON brand the right way —
              logos, colors, and typography, all in one place.
            </p>
          </div>
        </section>

        {/* Architectural Dashed Blueprint Container */}
        <div className="px-5">
          <div className="mx-auto max-w-[1100px] dashed-x-custom">
            {/* Logo Philosophy Block (matching subpage_brand.png) */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10 md:py-20">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
                <div className="md:col-span-4 md:text-right">
                  <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#111827] sm:text-[26px]">
                    <strong className="font-bold">The KRYPTON logo</strong> is
                    the embodiment of precision engineering and innovation
                  </p>
                </div>

                <div className="flex justify-center md:col-span-4">
                  <div className="flex h-36 w-36 items-center justify-center rounded-[32px] bg-white card-shadow sm:h-40 sm:w-40">
                    <div className="scale-[1.75]">
                      <KryptonLogo variant="glyph" size="xl" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-[15px] leading-relaxed text-[#323745] md:col-span-4">
                  <p>
                    The orbital outer ring and precision geometric &ldquo;K&rdquo;
                    prism express the balance of solid engineering fundamentals
                    and rapid creative momentum.
                  </p>
                  <p>
                    At the core, the directional notch signals forward velocity
                    — uniting clarity, reliability, and unmistakable technical
                    craft.
                  </p>
                </div>
              </div>
            </section>

            {/* Logo Variations: Glyph, Inline, Stacked */}
            <section className="px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  Logo Variations
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  Choose the lockup that best fits your canvas while keeping
                  generous breathing room around the emblem.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Glyph */}
                <div className="flex flex-col rounded-[34px] bg-white p-2 card-shadow">
                  <div className="flex h-48 items-center justify-center rounded-[26px] bg-[#f5f5f5]">
                    <div className="scale-125">
                      <KryptonLogo variant="glyph" size="xl" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111827]">
                        Glyph
                      </h3>
                      <p className="text-xs text-[#50576b]">
                        App icons, favicons &amp; compact avatars
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eaf2ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#0067F4]">
                      1:1
                    </span>
                  </div>
                </div>

                {/* Inline */}
                <div className="flex flex-col rounded-[34px] bg-white p-2 card-shadow">
                  <div className="flex h-48 items-center justify-center rounded-[26px] bg-[#151619]">
                    <KryptonLogo variant="inline" size="lg" dark />
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111827]">
                        Inline
                      </h3>
                      <p className="text-xs text-[#50576b]">
                        Navbars, headers &amp; horizontal decks
                      </p>
                    </div>
                    <span className="rounded-full bg-[#f0f0f0] px-3 py-1 font-mono text-[11px] font-semibold text-[#323745]">
                      Primary
                    </span>
                  </div>
                </div>

                {/* Stacked */}
                <div className="flex flex-col rounded-[34px] bg-white p-2 card-shadow">
                  <div className="flex h-48 items-center justify-center rounded-[26px] bg-[#0067F4]">
                    <KryptonLogo variant="stacked" size="md" dark />
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111827]">
                        Stacked
                      </h3>
                      <p className="text-xs text-[#50576b]">
                        Square covers, badges &amp; print assets
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eaf2ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#0067F4]">
                      Vertical
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Things To Avoid: 4-Card Grid */}
            <section className="dashed-y-custom bg-[#f0f0f0]/65 px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  Things To Avoid
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  To keep the KRYPTON identity sharp and recognizable, please
                  avoid distorting or altering the brand mark.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {THINGS_TO_AVOID.map((rule) => (
                  <div
                    key={rule.title}
                    className="flex flex-col rounded-[30px] bg-white p-2 card-shadow"
                  >
                    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-[22px] bg-[#fef2f2]/70 ring-1 ring-red-200/60">
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white shadow-sm"
                      >
                        <X className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <div className={rule.demoClass}>
                        <KryptonLogo variant="inline" size="md" />
                      </div>
                    </div>
                    <div className="px-3 pb-3 pt-4">
                      <h3 className="font-display text-[16px] font-semibold text-[#111827]">
                        {rule.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-snug text-[#50576b]">
                        {rule.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Click-to-Copy Color Palette */}
            <section className="px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  Color Palette
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  Click any swatch to copy its exact HEX value to your clipboard.
                </p>
              </div>

              <div className="mt-10">
                <BrandColorPalette />
              </div>
            </section>

            {/* Typography Specimen: Plus Jakarta Sans & Inter */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-black sm:text-[36px]">
                  Typography
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#50576b]">
                  Two geometric sans-serif families engineered for authoritative
                  headings and crystal-clear interface copy.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Plus Jakarta Sans */}
                <div className="rounded-[34px] bg-white p-7 card-shadow sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-semibold text-[#0067F4]">
                      Display &amp; Headings
                    </span>
                    <span className="font-mono text-xs text-[#6b7280]">
                      --font-display
                    </span>
                  </div>

                  <p className="mt-5 font-display text-6xl font-bold tracking-[-0.04em] text-[#111827] sm:text-7xl">
                    Aa
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111827]">
                    Plus Jakarta Sans
                  </h3>
                  <p className="mt-1 font-display text-sm tracking-wide text-[#50576b]">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz ·
                    0123456789
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-black/[0.06] pt-5">
                    {TYPE_WEIGHTS.map((w) => (
                      <div
                        key={`pjs-${w.weight}`}
                        className="rounded-2xl bg-[#f5f5f5] px-4 py-3"
                      >
                        <p
                          className={`font-display text-base text-[#111827] ${w.className}`}
                        >
                          {w.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#6b7280]">
                          Weight {w.weight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inter */}
                <div className="rounded-[34px] bg-white p-7 card-shadow sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#f0f0f0] px-3 py-1 text-xs font-semibold text-[#323745]">
                      Body &amp; Interface UI
                    </span>
                    <span className="font-mono text-xs text-[#6b7280]">
                      --font-sans
                    </span>
                  </div>

                  <p className="mt-5 font-sans text-6xl font-bold tracking-[-0.03em] text-[#111827] sm:text-7xl">
                    Aa
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#111827]">
                    Inter
                  </h3>
                  <p className="mt-1 font-sans text-sm tracking-wide text-[#50576b]">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz ·
                    0123456789
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-black/[0.06] pt-5">
                    {TYPE_WEIGHTS.map((w) => (
                      <div
                        key={`inter-${w.weight}`}
                        className="rounded-2xl bg-[#f5f5f5] px-4 py-3"
                      >
                        <p
                          className={`font-sans text-base text-[#111827] ${w.className}`}
                        >
                          {w.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#6b7280]">
                          Weight {w.weight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom Brand CTA */}
            <section className="px-6 py-16 sm:px-10">
              <div className="rounded-[36px] bg-[#161616] px-6 py-12 text-center text-white cta-shadow sm:px-12 sm:py-16">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60a5fa]">
                  KRYPTON Brand Studio
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Loved our brand identity?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-white/70">
                  Let&apos;s craft a distinctive logo system, design tokens, and
                  digital flagship that makes your company unmistakable.
                </p>
                <div className="mt-7 flex justify-center">
                  <BookCallTriggerButton
                    source="brand-page-cta"
                    service="Logo Designing"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#111827] shadow-lg transition-transform duration-200 hover:scale-[1.03] hover:bg-[#f0f0f0]"
                  >
                    <span>Build My Brand</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </BookCallTriggerButton>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
