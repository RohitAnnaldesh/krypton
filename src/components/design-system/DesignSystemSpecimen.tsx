"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Menu,
  Play,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { KRYPTON_TOKENS } from "@/lib/tokens";
import {
  Button,
  Checkbox,
  Container,
  CtaBlock,
  Divider,
  Eyebrow,
  FooterLinkGroup,
  FooterMetaBar,
  FormField,
  IconButton,
  ImageFrame,
  Input,
  KryptonLogo,
  NavDropdownTrigger,
  NavLink,
  PortfolioFrame,
  Section,
  SectionHeading,
  Select,
  ServiceFeatureBlock,
  ServiceIndexRow,
  StatusIndicator,
  TestimonialPanel,
  Textarea,
  TextLink,
} from "@/components/ui";
import {
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from "@/components/motion/Reveal";

function SwatchCard({
  name,
  hex,
  token,
  usage,
  darkText = false,
}: {
  name: string;
  hex: string;
  token: string;
  usage: string;
  darkText?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <div className="flex flex-col border border-border bg-surface">
      <button
        type="button"
        onClick={handleCopy}
        className="group relative flex h-28 w-full flex-col justify-between p-4 text-left cursor-pointer border-b border-border transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        style={{ backgroundColor: hex }}
        aria-label={`Copy ${name} hex value ${hex}`}
      >
        <span
          className={`type-meta text-[11px] ${
            darkText ? "text-ink-primary/80" : "text-white/85"
          }`}
        >
          {hex}
        </span>
        <span
          className={`inline-flex items-center gap-1 self-end rounded-[2px] px-2 py-0.5 type-meta text-[10.5px] opacity-0 transition-opacity duration-150 group-hover:opacity-100 ${
            darkText
              ? "bg-ink-primary/10 text-ink-primary"
              : "bg-white/15 text-white"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[14px] font-medium text-ink-primary">{name}</p>
          <p className="type-meta mt-0.5 text-[11px] text-ink-muted">{token}</p>
        </div>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-secondary">
          {usage}
        </p>
      </div>
    </div>
  );
}

/**
 * Temporary Phase 2 Design System Specimen.
 * Demonstrates brand identity, color tokens, typography scale, logo treatments,
 * spacing rules, interactive components, and balanced motion principles.
 * Will be replaced by the official homepage starting in Phase 3.
 */
export function DesignSystemSpecimen() {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);
  const [agreed, setAgreed] = React.useState(true);

  const triggerLoading = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1200);
  };

  return (
    <div className="min-h-dvh bg-canvas text-ink-primary">
      {/* Specimen Index Bar (Temporary Utility Header — NOT the Phase 3 Navigation) */}
      <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md">
        <Container size="wide" className="flex h-16 items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <KryptonLogo size="sm" showCoordinate />
            <span className="hidden h-4 w-px bg-border-strong sm:block" aria-hidden="true" />
            <span className="hidden type-meta text-ink-muted sm:inline">
              PHASE 2 · DESIGN SYSTEM SPECIMEN
            </span>
          </div>

          <nav aria-label="Specimen sections" className="hidden items-center gap-6 lg:flex">
            <a href="#identity" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Identity
            </a>
            <a href="#colors" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Color
            </a>
            <a href="#typography" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Typography
            </a>
            <a href="#spacing" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Layout
            </a>
            <a href="#controls" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Controls
            </a>
            <a href="#components" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Primitives
            </a>
            <a href="#motion" className="type-nav text-ink-secondary hover:text-ink-primary transition-colors">
              Motion
            </a>
          </nav>

          <StatusIndicator label="SPEC v2.0 · LIGHT LUXURY" status="accent" />
        </Container>
      </header>

      <main>
        {/* Specimen Header / Brand Direction */}
        <Section surface="canvas" spacing="compact" borderedBottom className="kr-hairline-grid">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Eyebrow index="00" marker="rule" className="mb-5">
                  Brand Identity &amp; Design System Foundation
                </Eyebrow>
                <h1 className="type-hero text-ink-primary">
                  KRYPTON Visual Language.
                </h1>
                <p className="type-body-lg mt-6 max-w-[58ch] text-ink-secondary">
                  Temporary Phase 2 specimen validating KRYPTON&apos;s Light / Minimal Luxury
                  design system, architectural typography, restrained Electric Violet accents,
                  reusable UI primitives, and balanced motion choreography before Phase 3 assembly.
                </p>
              </div>

              <div className="border-t border-border pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <dl className="grid grid-cols-2 gap-y-5 gap-x-6">
                  <div>
                    <dt className="type-meta text-ink-muted">ELEMENT</dt>
                    <dd className="mt-1 font-display text-[17px] font-medium">Kr · 36</dd>
                  </div>
                  <div>
                    <dt className="type-meta text-ink-muted">DIRECTION</dt>
                    <dd className="mt-1 font-display text-[17px] font-medium">Minimal Luxury</dd>
                  </div>
                  <div>
                    <dt className="type-meta text-ink-muted">TYPEFACES</dt>
                    <dd className="mt-1 text-[14px] text-ink-secondary">Space Grotesk / Inter</dd>
                  </div>
                  <div>
                    <dt className="type-meta text-ink-muted">MOTION</dt>
                    <dd className="mt-1 text-[14px] text-ink-secondary">Balanced / Reduced-Safe</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Container>
        </Section>

        {/* 01 — Brand Mark & Logo System */}
        <Section id="identity" surface="white" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="01"
              eyebrow="Brand Mark"
              title="Architectural K Monogram & Wordmark"
              description="Inspired by Krypton's noble clarity and spectral emission line — engineered on a 32×32 geometric grid with a cantilevered prism notch and a single precision violet node."
              align="split"
              className="mb-12"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Primary Light Surface */}
              <div className="flex flex-col justify-between border border-border bg-canvas p-8 sm:p-10 min-h-[220px]">
                <div className="flex items-center justify-between">
                  <span className="type-meta text-ink-muted">PRIMARY · LIGHT CANVAS (#F8F8F5)</span>
                  <span className="type-meta text-accent">FULL LOCKUP</span>
                </div>
                <div className="my-8 flex items-center">
                  <KryptonLogo variant="full" tone="dark" size="xl" showCoordinate />
                </div>
                <p className="type-body-sm text-ink-secondary">
                  Primary brand signature for navigation, editorial headers, and light documents.
                </p>
              </div>

              {/* Selective Dark Navy Surface */}
              <div className="relative flex flex-col justify-between overflow-hidden border border-white/10 bg-navy p-8 sm:p-10 min-h-[220px]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-60" />
                <div className="relative flex items-center justify-between">
                  <span className="type-meta text-ink-inverse-muted">INVERSE · DEEP NAVY (#111522)</span>
                  <span className="type-meta text-accent-blue">CONTRAST LOCKUP</span>
                </div>
                <div className="relative my-8 flex items-center">
                  <KryptonLogo variant="full" tone="light" size="xl" showCoordinate />
                </div>
                <p className="relative type-body-sm text-ink-inverse-secondary">
                  High-contrast inverse mark for selective navy showcase bands and footer lockups.
                </p>
              </div>
            </div>

            {/* Sub-variants Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col justify-between border border-border bg-surface p-6">
                <span className="type-meta text-ink-muted">MONOCHROME DARK</span>
                <div className="my-6">
                  <KryptonLogo variant="full" tone="mono-dark" size="lg" />
                </div>
                <span className="type-body-sm text-ink-muted">Single-ink print &amp; understated contexts</span>
              </div>

              <div className="flex flex-col justify-between border border-border bg-surface p-6">
                <span className="type-meta text-ink-muted">TYPOGRAPHIC WORDMARK</span>
                <div className="my-6">
                  <KryptonLogo variant="wordmark" tone="dark" size="lg" />
                </div>
                <span className="type-body-sm text-ink-muted">Editorial mastheads &amp; legal signatures</span>
              </div>

              <div className="flex flex-col justify-between border border-border bg-surface p-6">
                <span className="type-meta text-ink-muted">FAVICON &amp; AVATAR SCALES</span>
                <div className="my-6 flex items-center gap-4">
                  <KryptonLogo variant="mark" tone="dark" size="xl" />
                  <KryptonLogo variant="mark" tone="dark" size="lg" />
                  <KryptonLogo variant="mark" tone="dark" size="md" />
                  <KryptonLogo variant="mark" tone="dark" size="sm" />
                </div>
                <span className="type-body-sm text-ink-muted">48px → 24px optical clarity &amp; SVG favicon</span>
              </div>
            </div>
          </Container>
        </Section>

        {/* 02 — Color System */}
        <Section id="colors" surface="canvas" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="02"
              eyebrow="Color Architecture"
              title="Warm Light Luxury with Spectral Discipline"
              description="Warm alabaster surfaces carry 85%+ of the experience. Electric Violet (#7655E8) is strictly reserved for primary actions, active signals, and precision focus states."
              align="split"
              className="mb-12"
            />

            {/* Surfaces */}
            <div className="mb-10">
              <h3 className="type-eyebrow mb-4 text-ink-muted">Surfaces &amp; Contrast Canvases</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {KRYPTON_TOKENS.colors.surfaces.map((c) => (
                  <SwatchCard
                    key={c.token}
                    name={c.name}
                    hex={c.hex}
                    token={c.token}
                    usage={c.usage}
                    darkText={!c.hex.startsWith("#1")}
                  />
                ))}
              </div>
            </div>

            {/* Ink & Text */}
            <div className="mb-10">
              <h3 className="type-eyebrow mb-4 text-ink-muted">Typography Ink Hierarchy</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {KRYPTON_TOKENS.colors.text.map((c) => (
                  <SwatchCard
                    key={c.token}
                    name={c.name}
                    hex={c.hex}
                    token={c.token}
                    usage={c.usage}
                    darkText={c.hex === "#999999"}
                  />
                ))}
              </div>
            </div>

            {/* Accents & Borders */}
            <div className="mb-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="type-eyebrow mb-4 text-ink-muted">Brand Accents (Restrained Usage &lt; 8%)</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {KRYPTON_TOKENS.colors.accents.map((c) => (
                    <SwatchCard
                      key={c.token}
                      name={c.name}
                      hex={c.hex}
                      token={c.token}
                      usage={c.usage}
                      darkText={c.hex === "#F1EDFD"}
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="type-eyebrow mb-4 text-ink-muted">Borders &amp; Semantic States</h3>
                <div className="space-y-3 border border-border bg-surface p-5">
                  {KRYPTON_TOKENS.colors.borders.map((b) => (
                    <div key={b.token} className="flex items-center justify-between gap-4 border-b border-border-subtle pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-6 w-6 shrink-0 border border-border-strong"
                          style={{ backgroundColor: b.hex }}
                        />
                        <div>
                          <p className="text-[13.5px] font-medium text-ink-primary">{b.name}</p>
                          <p className="type-meta text-[11px] text-ink-muted">{b.token}</p>
                        </div>
                      </div>
                      <span className="type-meta text-ink-secondary">{b.hex}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {KRYPTON_TOKENS.colors.semantic.map((s) => (
                    <div
                      key={s.token}
                      className="rounded-[2px] border p-3.5"
                      style={{ backgroundColor: s.bg, borderColor: `${s.hex}35` }}
                    >
                      <span className="block h-2 w-2 rounded-full" style={{ backgroundColor: s.hex }} />
                      <p className="mt-2.5 text-[13px] font-medium" style={{ color: s.hex }}>
                        {s.name}
                      </p>
                      <p className="type-meta mt-0.5 text-[11px] text-ink-secondary">{s.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 03 — Typography System */}
        <Section id="typography" surface="white" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="03"
              eyebrow="Typography"
              title="Editorial Authority Meets Engineering Clarity"
              description="Space Grotesk commands display headlines with tight negative tracking. Inter anchors body prose and UI controls. JetBrains Mono provides understated technical indices."
              align="split"
              className="mb-12"
            />

            <div className="border-t border-border">
              {KRYPTON_TOKENS.typography.map((t) => (
                <div
                  key={t.role}
                  className="grid grid-cols-1 gap-5 border-b border-border py-7 lg:grid-cols-12 lg:items-baseline"
                >
                  <div className="lg:col-span-4">
                    <p className="text-[14px] font-medium text-ink-primary">{t.role}</p>
                    <p className="type-meta mt-1 text-ink-muted">
                      {t.family} · wt {t.weight} · lh {t.lineHeight} · ls {t.tracking}
                    </p>
                    <p className="type-meta mt-0.5 text-[11px] text-accent">{t.size}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className={`${t.className} text-ink-primary`}>{t.sample}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* 04 — Spacing, Grid & Responsive System */}
        <Section id="spacing" surface="canvas" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="04"
              eyebrow="Layout & Rhythm"
              title="Disciplined Spacing & Responsive Architecture"
              description="Built on a 4px base unit with 12-column desktop grids (1320px default, 1440px wide, 960px narrow) and intentional breakpoint adaptations."
              align="split"
              className="mb-12"
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Spacing Scale */}
              <div className="border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
                <h3 className="type-eyebrow mb-6 text-ink-muted">Spacing Scale Tokens</h3>
                <div className="space-y-3.5">
                  {KRYPTON_TOKENS.spacing.scale.map((item) => (
                    <div
                      key={item.step}
                      className="grid grid-cols-12 items-center gap-3 border-b border-border-subtle pb-3 last:border-0 last:pb-0"
                    >
                      <span className="col-span-2 type-meta font-medium text-accent">
                        {item.step}
                      </span>
                      <span className="col-span-2 type-meta text-ink-primary">
                        {item.px}
                      </span>
                      <div className="col-span-3">
                        <div
                          className="h-2.5 bg-navy/85"
                          style={{ width: `min(100%, ${item.px})` }}
                        />
                      </div>
                      <span className="col-span-5 text-[12.5px] text-ink-secondary">
                        {item.usage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsive Tiers */}
              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className="border border-border bg-surface p-6 sm:p-8">
                  <h3 className="type-eyebrow mb-5 text-ink-muted">Responsive Tiers</h3>
                  <div className="space-y-4">
                    {KRYPTON_TOKENS.breakpoints.map((bp) => (
                      <div
                        key={bp.tier}
                        className="flex items-start justify-between gap-4 border-b border-border-subtle pb-3 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="text-[14px] font-medium text-ink-primary">{bp.tier}</p>
                          <p className="type-meta text-[11px] text-ink-muted">{bp.range}</p>
                        </div>
                        <div className="text-right">
                          <p className="type-meta text-ink-primary">{bp.columns}</p>
                          <p className="type-meta text-[11px] text-ink-muted">
                            gutter {bp.gutter} · py {bp.paddingY}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-border bg-surface-subtle p-6">
                  <h3 className="type-eyebrow mb-3 text-ink-muted">Corner Radius Discipline</h3>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-[2px] border border-border-strong bg-surface p-3">
                      <p className="type-meta text-ink-primary">2px</p>
                      <p className="mt-1 text-[11.5px] text-ink-muted">Frames &amp; Tags</p>
                    </div>
                    <div className="rounded-[4px] border border-border-strong bg-surface p-3">
                      <p className="type-meta text-ink-primary">4px</p>
                      <p className="mt-1 text-[11.5px] text-ink-muted">Buttons &amp; Inputs</p>
                    </div>
                    <div className="rounded-none border border-border-strong bg-surface p-3">
                      <p className="type-meta text-ink-primary">0px</p>
                      <p className="mt-1 text-[11.5px] text-ink-muted">Editorial Grids</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 05 — Interactive Controls & Form System */}
        <Section id="controls" surface="white" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="05"
              eyebrow="Interactive Controls"
              title="Buttons, Links & Form Elements"
              description="Crisp 4px architectural radii, unmistakable focus rings, tactile hover feedback, and accessible validation states across both light and navy surfaces."
              align="split"
              className="mb-12"
            />

            {/* Buttons on Light Surface */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="border border-border bg-canvas p-7 sm:p-9 lg:col-span-7">
                <p className="type-eyebrow mb-6 text-ink-muted">Light Surface Actions</p>

                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Start a Project
                  </Button>
                  <Button variant="dark" size="lg">
                    Book Consultation
                  </Button>
                  <Button variant="secondary" size="lg">
                    Explore Services
                  </Button>
                  <Button variant="ghost" size="md">
                    View Specs
                  </Button>
                </div>

                <Divider className="my-7" />

                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="sm">
                    Small Action
                  </Button>
                  <Button variant="primary" size="md" loading={loadingDemo} onClick={triggerLoading}>
                    {loadingDemo ? "Submitting..." : "Test Loading State"}
                  </Button>
                  <Button variant="secondary" size="md" disabled>
                    Disabled State
                  </Button>
                  <IconButton aria-label="Open menu preview" variant="secondary">
                    <Menu className="h-4 w-4" />
                  </IconButton>
                  <IconButton aria-label="Filter options preview" variant="dark">
                    <SlidersHorizontal className="h-4 w-4" />
                  </IconButton>
                </div>

                <Divider className="my-7" />

                <div className="flex flex-wrap items-center gap-7">
                  <TextLink href="#components" tone="primary" showArrow>
                    Primary Editorial Link
                  </TextLink>
                  <TextLink href="#components" tone="accent" showArrow>
                    Accent Action Link
                  </TextLink>
                  <TextLink href="#components" tone="muted">
                    Secondary Muted Link
                  </TextLink>
                </div>
              </div>

              {/* Buttons & Nav Primitives on Deep Navy Surface */}
              <div className="flex flex-col justify-between border border-white/10 bg-navy p-7 sm:p-9 text-ink-inverse lg:col-span-5">
                <div>
                  <p className="type-eyebrow mb-6 text-ink-inverse-muted">
                    Deep Navy Surface Actions
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="md" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                      Electric Accent
                    </Button>
                    <Button variant="inverse-primary" size="md">
                      Alabaster CTA
                    </Button>
                    <Button variant="inverse-secondary" size="md">
                      Outline Action
                    </Button>
                  </div>

                  <Divider tone="dark" className="my-7" />

                  <p className="type-eyebrow mb-4 text-ink-inverse-muted">
                    Navigation Primitives
                  </p>
                  <div className="flex flex-wrap items-center gap-6">
                    <NavLink href="#identity" tone="dark" active>
                      Studio
                    </NavLink>
                    <NavDropdownTrigger
                      tone="dark"
                      open={dropdownOpen}
                      onClick={() => setDropdownOpen((v) => !v)}
                    >
                      Capabilities
                    </NavDropdownTrigger>
                    <NavLink href="#controls" tone="dark">
                      Process
                    </NavLink>
                    <IconButton aria-label="Inverse icon preview" variant="inverse" size="sm">
                      <Layers className="h-3.5 w-3.5" />
                    </IconButton>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <TextLink href="#motion" tone="inverse" showArrow>
                    Inspect Motion System
                  </TextLink>
                </div>
              </div>
            </div>

            {/* Form Controls Preview */}
            <div className="mt-8 border border-border bg-canvas p-7 sm:p-9">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <p className="type-eyebrow text-ink-muted">Form Field &amp; Validation Primitives</p>
                <span className="type-meta text-ink-muted">ACCESSIBLE LABELS · FOCUS RINGS · STATES</span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  id="ds-name"
                  label="Project Lead Name"
                  required
                  hint="Default input state with subtle hover & violet focus ring."
                >
                  <Input id="ds-name" placeholder="e.g. Jordan Ellis" />
                </FormField>

                <FormField
                  id="ds-service"
                  label="Primary Discipline"
                  required
                  hint="Accessible custom-chevron native select."
                >
                  <Select id="ds-service" defaultValue="web">
                    <option value="web">Custom Website Development</option>
                    <option value="uiux">UI/UX Design</option>
                    <option value="ecom">E-commerce Development</option>
                    <option value="webapp">Web Applications</option>
                    <option value="ai">AI Solutions &amp; Automation</option>
                  </Select>
                </FormField>

                <FormField
                  id="ds-email-err"
                  label="Work Email (Error State)"
                  required
                  error="Please enter a valid business email address."
                >
                  <Input
                    id="ds-email-err"
                    state="error"
                    defaultValue="invalid-email@"
                  />
                </FormField>

                <FormField
                  id="ds-scope"
                  label="Project Scope Summary"
                  success="Clear technical brief format verified."
                  className="md:col-span-2"
                >
                  <Textarea
                    id="ds-scope"
                    state="success"
                    defaultValue="Redesigning our flagship marketing platform with a custom Next.js architecture and CRM workflow automation."
                  />
                </FormField>

                <div className="flex flex-col justify-between gap-4 pt-1">
                  <Checkbox
                    id="ds-consent"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    label="Request NDA prior to technical discovery"
                    description="Interactive checkbox primitive with keyboard focus ring."
                  />
                  <Checkbox
                    id="ds-disabled"
                    disabled
                    label="Disabled option preview"
                    description="Demonstrates reduced opacity and non-interactive state."
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 06 — Reusable Component Primitives */}
        <Section id="components" surface="canvas" spacing="default" borderedBottom>
          <Container>
            <SectionHeading
              index="06"
              eyebrow="Component Architecture"
              title="Distinct Editorial Primitives — Not Repetitive Cards"
              description="Each content pattern uses an intentional structural composition: anchor feature blocks, hairline capability rows, architectural media frames, and restrained dark conversion bands."
              align="split"
              className="mb-12"
            />

            {/* Service Presentation Primitives */}
            <div className="mb-14">
              <p className="type-eyebrow mb-4 text-ink-muted">
                Service Hierarchy Primitives (Primary Feature Block + Complementary Index Rows)
              </p>

              <ServiceFeatureBlock
                index="01"
                tierLabel="PRIMARY CAPABILITY SPECIMEN"
                title="Custom Website Development"
                description="Architectural front-end engineering and editorial brand execution built for speed, longevity, and conversion clarity. Designed as the primary visual anchor of KRYPTON's service hierarchy."
                capabilities={[
                  "Custom Next.js & TypeScript architecture",
                  "Editorial design systems & responsive precision",
                  "Core Web Vitals & technical SEO foundation",
                  "Clean CMS and integration readiness",
                ]}
                action={
                  <TextLink href="#controls" tone="accent" showArrow>
                    Specimen Action Link
                  </TextLink>
                }
              />

              <div className="mt-6 border-b border-border">
                <ServiceIndexRow
                  index="02"
                  title="UI/UX Design Systems"
                  summary="Complementary row primitive demonstrating hairline-separated secondary capabilities without repetitive boxed card clutter."
                  tags={["Design Systems", "Prototyping", "UX Architecture"]}
                />
                <ServiceIndexRow
                  index="03"
                  title="AI-Powered Solutions & Automation"
                  summary="Structured horizontal scan pattern balancing index clarity, capability narrative, and subtle hover affordance."
                  tags={["Workflow Automation", "CRM Pipelines", "AI Assistants"]}
                />
              </div>
            </div>

            {/* Portfolio & Image Frame Primitives */}
            <div className="mb-14">
              <p className="type-eyebrow mb-4 text-ink-muted">
                Portfolio Preview &amp; Image Container Primitives
              </p>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <PortfolioFrame
                  index="SPECIMEN 01"
                  title="Editorial Portfolio Showcase Frame"
                  category="WEB ARCHITECTURE · TEMPLATE SLOT"
                  year="2026"
                  summary="Demonstrates 16:10 architectural framing, restrained 1.03 hover scale, crisp hairline border, and typographic metadata rail."
                  className="lg:col-span-7"
                  visual={
                    <div className="relative flex h-full w-full flex-col justify-between bg-navy p-8 text-ink-inverse kr-hairline-grid-dark">
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 kr-spectral-glow opacity-75" />
                      <div className="relative flex items-center justify-between">
                        <span className="type-meta text-ink-inverse-muted">VIEWPORT SPECIMEN · 16:10</span>
                        <Sparkles className="h-4 w-4 text-accent-blue" />
                      </div>
                      <div className="relative max-w-md">
                        <p className="font-display text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                          Verified client showcases will populate this frame in Phase 5.
                        </p>
                      </div>
                    </div>
                  }
                />

                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <ImageFrame
                    aspect="4/3"
                    caption="ImageFrame primitive — crisp 2px radius, border hairline, aligned caption."
                    meta="RATIO 4:3"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center bg-surface-subtle kr-hairline-grid p-6 text-center">
                      <KryptonLogo variant="mark" tone="dark" size="lg" />
                      <p className="type-meta mt-4 text-ink-muted">MEDIA PLACEHOLDER CONTAINER</p>
                    </div>
                  </ImageFrame>

                  <TestimonialPanel
                    isPlaceholder
                    quote="Placeholder slot reserved strictly for genuine, verified client testimonials when available. KRYPTON never fabricates quotes or client attributions."
                    authorName="[Verified Client Name]"
                    authorRole="[Role / Title]"
                    company="[Organization]"
                  />
                </div>
              </div>
            </div>

            {/* Conversion CTA Block Primitive */}
            <div className="mb-14">
              <p className="type-eyebrow mb-4 text-ink-muted">
                Conversion CTA Block Primitive (Selective Deep Navy Contrast)
              </p>
              <CtaBlock
                index="CTA"
                eyebrow="High-Contrast Conversion Pattern"
                title="Built to convert qualified enquiries with calm authority."
                description="Selective Deep Navy (#111522) anchors final conversion moments with a controlled radial spectral wash and crisp primary actions."
                actions={
                  <>
                    <Button variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Primary CTA
                    </Button>
                    <Button variant="inverse-secondary" size="lg">
                      Secondary CTA
                    </Button>
                  </>
                }
              />
            </div>

            {/* Footer Primitives Preview */}
            <div>
              <p className="type-eyebrow mb-4 text-ink-muted">
                Footer Foundation Primitives (Column Groups &amp; Meta Bar)
              </p>
              <div className="rounded-[4px] border border-white/10 bg-navy p-8 sm:p-10 text-ink-inverse">
                <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-3">
                  <div>
                    <KryptonLogo variant="full" tone="light" size="md" showCoordinate />
                    <p className="type-body-sm mt-4 max-w-[30ch] text-ink-inverse-secondary">
                      Reusable footer primitives ready for full Phase 6 assembly.
                    </p>
                  </div>
                  <FooterLinkGroup
                    heading="Sample Group A"
                    links={[
                      { label: "Web Development", href: "#components" },
                      { label: "UI/UX Design", href: "#components" },
                      { label: "Web Applications", href: "#components" },
                    ]}
                  />
                  <FooterLinkGroup
                    heading="Sample Group B"
                    links={[
                      { label: "Design Tokens", href: "#colors" },
                      { label: "Typography Scale", href: "#typography" },
                      { label: "Motion Guidelines", href: "#motion" },
                    ]}
                  />
                </div>
                <FooterMetaBar
                  left={<span>© KRYPTON Digital Technology Studio — Phase 2 Specimen</span>}
                  right={<span className="type-meta">KR-36 · BUILDING BEYOND LIMITS.</span>}
                />
              </div>
            </div>
          </Container>
        </Section>

        {/* 07 — Balanced Motion System Demo */}
        <Section id="motion" surface="white" spacing="default">
          <Container>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-12">
              <SectionHeading
                index="07"
                eyebrow="Balanced Motion"
                title="Poised, Purposeful Choreography"
                description="Uses editorial cubic-bezier easing [0.22, 1, 0.36, 1], transform/opacity-only transitions, and full OS prefers-reduced-motion compliance."
              />
              <Button
                variant="secondary"
                size="md"
                leftIcon={<Play className="h-3.5 w-3.5" />}
                onClick={() => setMotionKey((k) => k + 1)}
              >
                Replay Motion Demo
              </Button>
            </div>

            <div key={motionKey} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Reveal className="border border-border bg-canvas p-7">
                <span className="type-meta text-accent">01 · SECTION REVEAL</span>
                <h3 className="type-card-title mt-3">18px Editorial Settle</h3>
                <p className="type-body-sm mt-2 text-ink-secondary">
                  600ms smooth deceleration with zero overshoot. Keeps reading rhythm calm and controlled.
                </p>
              </Reveal>

              <div className="border border-border bg-canvas p-7">
                <span className="type-meta text-accent">02 · MASKED TEXT REVEAL</span>
                <TextReveal delay={0.08} className="mt-3">
                  <h3 className="type-card-title">Architectural Line Rise</h3>
                </TextReveal>
                <p className="type-body-sm mt-2 text-ink-secondary">
                  Overflow-masked headline entrance reserved exclusively for hero statements and anchor headings.
                </p>
              </div>

              <div className="border border-border bg-canvas p-7">
                <span className="type-meta text-accent">03 · IMAGE &amp; STAGGER</span>
                <ImageReveal delay={0.14} className="mt-3 rounded-[2px] border border-border bg-navy p-4 text-ink-inverse">
                  <StaggerGroup className="flex items-center justify-between gap-2">
                    <StaggerItem className="h-2 flex-1 bg-accent" />
                    <StaggerItem className="h-2 flex-1 bg-accent-blue" />
                    <StaggerItem className="h-2 flex-1 bg-white/30" />
                  </StaggerGroup>
                </ImageReveal>
                <p className="type-body-sm mt-3 text-ink-secondary">
                  1.04 → 1.0 scale settle with 80ms staggered child timing for structured grids.
                </p>
              </div>
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
