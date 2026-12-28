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
    "Official KRYPTON brand guidelines — faceted crystalline K mark + wide-tracked K R Y P T O N lockups (Glyph, Inline, Stacked, Dark Mode), misuse rules, color palette (#FFFFFF, #EAF3FF, #14C8FF, #1665F5, #071630), and Plus Jakarta Sans & Inter typography.",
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
    caption: "Never apply heavy drop shadows, neon glows, or gradient strokes to the faceted K.",
    demoClass:
      "drop-shadow-[0_0_16px_rgba(22,101,245,0.85)] blur-[0.4px] contrast-150",
  },
  {
    title: "Don't Stretch",
    caption: "Always preserve the original geometric proportions when scaling the mark or lockup.",
    demoClass: "scale-x-[1.45] scale-y-[0.72]",
  },
  {
    title: "Don't Flip",
    caption: "Never mirror or invert the crystalline K facets horizontally or vertically.",
    demoClass: "-scale-y-100 -scale-x-100",
  },
  {
    title: "Don't Rotate",
    caption: "Keep the faceted K and tracked wordmark anchored upright on the baseline.",
    demoClass: "rotate-[24deg]",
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
    <div className="min-h-screen bg-[#ffffff] text-[#071630]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Brand Assets", item: "/brand" },
        ]}
      />
      <Navbar />

      <main className="overflow-x-clip">
        {/* Hero with subtle architectural blueprint watermark */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#f4f9ff] via-[#ffffff] to-[#ffffff] pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] dot-grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
          />

          {/* Faint tilted background blueprint watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden opacity-[0.06] select-none"
          >
            <div className="-rotate-3 scale-110">
              <KryptonLogo variant="watermark" />
            </div>
          </div>

          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <span className="inline-flex items-center rounded-full border border-[#cfe3ff] bg-[#eaf3ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1665f5]">
              Official Brand Identity
            </span>
            <h1 className="mt-4 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.035em] text-[#071630] sm:text-[52px]">
              KRYPTON Brand Assets
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#42597a] sm:text-[17px]">
              Everything you need to present the faceted-K KRYPTON identity with
              precision — crystalline emblem lockups, blue-spectrum tokens, and
              editorial typography.
            </p>
          </div>
        </section>

        {/* Architectural Dashed Blueprint Container */}
        <div className="px-5">
          <div className="mx-auto max-w-[1100px] dashed-x-custom">
            {/* Logo Philosophy Block */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10 md:py-20">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
                <div className="md:col-span-4 md:text-right">
                  <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#071630] sm:text-[26px]">
                    <strong className="font-bold">The faceted K</strong> is the
                    embodiment of precision engineering, clarity, and upward
                    velocity
                  </p>
                </div>

                <div className="flex justify-center md:col-span-4">
                  <div className="flex h-40 w-40 items-center justify-center rounded-[32px] border border-[#d6e6fa] bg-white card-shadow sm:h-44 sm:w-44">
                    <div className="scale-[1.7]">
                      <KryptonLogo variant="glyph" size="xl" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-[15px] leading-relaxed text-[#42597a] md:col-span-4">
                  <p>
                    Carved from sharp crystalline blue facets — sweeping from
                    luminous sky-cyan (<code className="font-mono text-xs text-[#1665f5]">#14C8FF</code>)
                    into electric royal blue (<code className="font-mono text-xs text-[#1665f5]">#1665F5</code>) —
                    the geometric &ldquo;K&rdquo; balances architectural discipline
                    with forward momentum.
                  </p>
                  <p>
                    Paired with the wide-tracked{" "}
                    <span className="font-display font-semibold tracking-[0.18em] text-[#071630]">
                      K R Y P T O N
                    </span>{" "}
                    display lockup, the diagonal negative-space notch anchors a
                    modern, unmistakable flagship mark.
                  </p>
                </div>
              </div>
            </section>

            {/* Logo Variations: Glyph, Inline, Stacked, Dark Mode */}
            <section className="px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  Logo Variations
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  Validated across Pure White and Deep Midnight Navy (
                  <code className="font-mono text-xs text-[#1665f5]">#071630</code>
                  ) showcase tiles with generous breathing room around the emblem.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Glyph — Pure White Tile */}
                <div className="flex flex-col rounded-[34px] border border-[#d6e6fa] bg-white p-2 card-shadow">
                  <div className="flex h-52 items-center justify-center rounded-[26px] border border-[#eaf3ff] bg-[#ffffff]">
                    <div className="scale-125">
                      <KryptonLogo variant="glyph" size="xl" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#071630]">
                        Glyph
                      </h3>
                      <p className="text-xs text-[#42597a]">
                        App icons, favicons &amp; compact avatars
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eaf3ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#1665f5]">
                      1:1 · Pure White
                    </span>
                  </div>
                </div>

                {/* Inline — Pure White / Soft Sky Tile */}
                <div className="flex flex-col rounded-[34px] border border-[#d6e6fa] bg-white p-2 card-shadow">
                  <div className="flex h-52 items-center justify-center rounded-[26px] border border-[#eaf3ff] bg-gradient-to-b from-[#f4f9ff] to-[#ffffff] px-4">
                    <KryptonLogo variant="inline" size="lg" />
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#071630]">
                        Inline
                      </h3>
                      <p className="text-xs text-[#42597a]">
                        Navbars, headers &amp; wide-tracked lockups
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eaf3ff] px-3 py-1 font-mono text-[11px] font-semibold text-[#1665f5]">
                      Primary
                    </span>
                  </div>
                </div>

                {/* Stacked — Deep Midnight Navy Tile */}
                <div className="flex flex-col rounded-[34px] border border-[#d6e6fa] bg-white p-2 card-shadow">
                  <div className="flex h-52 items-center justify-center rounded-[26px] bg-[#071630] px-4">
                    <KryptonLogo variant="stacked" size="md" dark />
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#071630]">
                        Stacked
                      </h3>
                      <p className="text-xs text-[#42597a]">
                        Square covers, badges &amp; presentation decks
                      </p>
                    </div>
                    <span className="rounded-full bg-[#071630] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                      Vertical
                    </span>
                  </div>
                </div>

                {/* Dark Mode — Deep Midnight Navy Inline Tile */}
                <div className="flex flex-col rounded-[34px] border border-[#d6e6fa] bg-white p-2 card-shadow">
                  <div className="flex h-52 items-center justify-center rounded-[26px] navy-gradient-surface px-4">
                    <KryptonLogo variant="inline" size="lg" dark />
                  </div>
                  <div className="flex items-center justify-between px-4 pb-3 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#071630]">
                        Dark Mode
                      </h3>
                      <p className="text-xs text-[#42597a]">
                        Deep Midnight Navy (#071630) flagship banners
                      </p>
                    </div>
                    <span className="rounded-full bg-[#071630] px-3 py-1 font-mono text-[11px] font-semibold text-[#38bdf8]">
                      #071630
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Things To Avoid: 4-Card Grid */}
            <section className="dashed-y-custom bg-[#f4f9ff]/80 px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  Things To Avoid
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  To keep the KRYPTON identity sharp and recognizable, please
                  avoid distorting or altering the faceted mark.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {THINGS_TO_AVOID.map((rule) => (
                  <div
                    key={rule.title}
                    className="flex flex-col rounded-[30px] border border-[#d6e6fa] bg-white p-2 card-shadow"
                  >
                    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-[22px] bg-[#fef2f2]/80 ring-1 ring-red-200/70">
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white shadow-sm"
                      >
                        <X className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <div className={rule.demoClass}>
                        <KryptonLogo variant="inline" size="sm" />
                      </div>
                    </div>
                    <div className="px-3 pb-3 pt-4">
                      <h3 className="font-display text-[16px] font-semibold text-[#071630]">
                        {rule.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-snug text-[#42597a]">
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
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  Official Color Palette
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  Built on Pure White, Light Sky Blue, Royal Brand Blue, and Deep
                  Midnight Navy. Click any swatch to copy its HEX value.
                </p>
              </div>

              <div className="mt-10">
                <BrandColorPalette />
              </div>
            </section>

            {/* Typography Specimen: Plus Jakarta Sans & Inter */}
            <section className="dashed-y-custom px-6 py-16 sm:px-10">
              <div className="text-center">
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-[#071630] sm:text-[36px]">
                  Typography
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#42597a]">
                  Two geometric sans-serif families engineered for authoritative
                  headings and crystal-clear interface copy.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Plus Jakarta Sans */}
                <div className="rounded-[34px] border border-[#d6e6fa] bg-white p-7 card-shadow sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold text-[#1665f5]">
                      Display &amp; Headings
                    </span>
                    <span className="font-mono text-xs text-[#647b9c]">
                      --font-display
                    </span>
                  </div>

                  <p className="mt-5 font-display text-6xl font-bold tracking-[-0.04em] text-[#071630] sm:text-7xl">
                    Aa
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#071630]">
                    Plus Jakarta Sans
                  </h3>
                  <p className="mt-1 font-display text-sm tracking-wide text-[#42597a]">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz ·
                    0123456789
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#eaf3ff] pt-5">
                    {TYPE_WEIGHTS.map((w) => (
                      <div
                        key={`pjs-${w.weight}`}
                        className="rounded-2xl border border-[#d6e6fa]/80 bg-[#f4f9ff] px-4 py-3"
                      >
                        <p
                          className={`font-display text-base text-[#071630] ${w.className}`}
                        >
                          {w.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#647b9c]">
                          Weight {w.weight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inter */}
                <div className="rounded-[34px] border border-[#d6e6fa] bg-white p-7 card-shadow sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#cfe3ff] bg-[#f4f9ff] px-3 py-1 text-xs font-semibold text-[#071630]">
                      Body &amp; Interface UI
                    </span>
                    <span className="font-mono text-xs text-[#647b9c]">
                      --font-sans
                    </span>
                  </div>

                  <p className="mt-5 font-sans text-6xl font-bold tracking-[-0.03em] text-[#071630] sm:text-7xl">
                    Aa
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#071630]">
                    Inter
                  </h3>
                  <p className="mt-1 font-sans text-sm tracking-wide text-[#42597a]">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz ·
                    0123456789
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#eaf3ff] pt-5">
                    {TYPE_WEIGHTS.map((w) => (
                      <div
                        key={`inter-${w.weight}`}
                        className="rounded-2xl border border-[#d6e6fa]/80 bg-[#f4f9ff] px-4 py-3"
                      >
                        <p
                          className={`font-sans text-base text-[#071630] ${w.className}`}
                        >
                          {w.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#647b9c]">
                          Weight {w.weight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom Deep Midnight Navy CTA */}
            <section className="px-6 py-16 sm:px-10">
              <div className="rounded-[36px] bg-[#071630] navy-gradient-surface px-6 py-12 text-center text-white cta-shadow sm:px-12 sm:py-16">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14c8ff]">
                  KRYPTON Brand Studio
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Loved our brand identity?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#cfe3ff]/85">
                  Let&apos;s craft a distinctive logo system, design tokens, and
                  digital flagship that makes your company unmistakable.
                </p>
                <div className="mt-7 flex justify-center">
                  <BookCallTriggerButton
                    source="brand-page-cta"
                    service="Logo Designing"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#071630] shadow-lg transition-transform duration-200 hover:scale-[1.03] hover:bg-[#eaf3ff]"
                  >
                    <span>Build My Brand</span>
                    <ArrowRight className="h-4 w-4 text-[#1665f5]" aria-hidden="true" />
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
