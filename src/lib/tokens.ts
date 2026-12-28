/**
 * KRYPTON Design System — Single Source of Truth Token Manifest
 * Visual Direction: Light / Minimal Luxury
 * Element Reference: Krypton (Kr · Atomic Number 36)
 */

export const KRYPTON_TOKENS = {
  brand: {
    name: "KRYPTON",
    symbol: "Kr",
    atomicNumber: 36,
    tagline: "BUILDING BEYOND LIMITS.",
    direction: "Light / Minimal Luxury",
    motionPhilosophy: "Balanced",
  },

  colors: {
    surfaces: [
      {
        name: "Canvas (Primary)",
        token: "--color-canvas",
        hex: "#F8F8F5",
        usage: "Primary editorial page background — warm alabaster off-white.",
      },
      {
        name: "Pure White",
        token: "--color-surface",
        hex: "#FFFFFF",
        usage: "Elevated content panels, interactive forms, clean showcase frames.",
      },
      {
        name: "Soft Linen",
        token: "--color-surface-subtle",
        hex: "#F2F2EE",
        usage: "Subtle structural contrast bands and hover states.",
      },
      {
        name: "Warm Stone",
        token: "--color-surface-muted",
        hex: "#EAEAE7",
        usage: "Recessed surfaces, neutral pills, architectural dividers.",
      },
      {
        name: "Deep Navy (Contrast)",
        token: "--color-navy",
        hex: "#111522",
        usage: "Selective high-contrast sections, primary dark CTAs, footer canvas.",
      },
      {
        name: "Elevated Navy",
        token: "--color-navy-elevated",
        hex: "#181E30",
        usage: "Cards and structured panels placed inside Deep Navy sections.",
      },
    ],
    text: [
      {
        name: "Deep Midnight Navy",
        token: "--color-ink-primary",
        hex: "#071630",
        usage: "Primary headings, display typography, high-emphasis copy.",
      },
      {
        name: "Graphite",
        token: "--color-ink-secondary",
        hex: "#5E5E5B",
        usage: "Body paragraphs, descriptions, supporting statements.",
      },
      {
        name: "Muted Slate",
        token: "--color-ink-muted",
        hex: "#7A7A75",
        usage: "Metadata, indices, captions, eyebrows (WCAG AA on light).",
      },
      {
        name: "Subtle Grey",
        token: "--color-ink-subtle",
        hex: "#999999",
        usage: "Input placeholders, inactive cues, fine structural markers.",
      },
    ],
    accents: [
      {
        name: "Electric Violet",
        token: "--color-accent",
        hex: "#7655E8",
        usage: "Primary CTA, active indicators, brand signature point, focus rings.",
      },
      {
        name: "Electric Violet Hover",
        token: "--color-accent-hover",
        hex: "#6443D8",
        usage: "Hover state for primary brand buttons and links.",
      },
      {
        name: "Violet Tint",
        token: "--color-accent-soft",
        hex: "#F1EDFD",
        usage: "Subtle highlight pills, active nav backgrounds, focus washes.",
      },
      {
        name: "Soft Spectral Blue",
        token: "--color-accent-blue",
        hex: "#7B9DFF",
        usage: "Secondary highlight on dark navy surfaces and subtle spectral accents.",
      },
    ],
    borders: [
      {
        name: "Border Hairline",
        token: "--color-border",
        hex: "#E4E4E0",
        usage: "Standard architectural hairlines, input outlines, grid rules.",
      },
      {
        name: "Border Subtle",
        token: "--color-border-subtle",
        hex: "#ECECE8",
        usage: "Low-contrast interior dividers and subtle table lines.",
      },
      {
        name: "Border Strong",
        token: "--color-border-strong",
        hex: "#CECEC8",
        usage: "Interactive hover outlines and emphasized structural borders.",
      },
    ],
    semantic: [
      {
        name: "Success",
        token: "--color-success",
        hex: "#16794B",
        bg: "#ECFDF3",
        usage: "Form submission confirmation, availability indicators.",
      },
      {
        name: "Error",
        token: "--color-error",
        hex: "#C92A2A",
        bg: "#FEF2F2",
        usage: "Validation errors, destructive action feedback.",
      },
      {
        name: "Warning",
        token: "--color-warning",
        hex: "#B45309",
        bg: "#FFFBEB",
        usage: "Cautionary notices and operational status alerts.",
      },
    ],
  },

  typography: [
    {
      role: "Hero Display",
      className: "type-hero",
      family: "Space Grotesk",
      size: "clamp(2.5rem, 5.2vw, 4.75rem)",
      weight: "500",
      lineHeight: "1.04",
      tracking: "-0.035em",
      sample: "Digital systems engineered beyond convention.",
    },
    {
      role: "Section Heading",
      className: "type-section",
      family: "Space Grotesk",
      size: "clamp(1.875rem, 3.3vw, 3.125rem)",
      weight: "500",
      lineHeight: "1.10",
      tracking: "-0.03em",
      sample: "Web architecture built for measurable commercial lift.",
    },
    {
      role: "Subheading",
      className: "type-sub",
      family: "Space Grotesk",
      size: "clamp(1.25rem, 1.8vw, 1.625rem)",
      weight: "500",
      lineHeight: "1.28",
      tracking: "-0.02em",
      sample: "Structured around precision, performance, and clarity.",
    },
    {
      role: "Body Large (Lead)",
      className: "type-body-lg",
      family: "Inter",
      size: "1.125rem (18px)",
      weight: "400",
      lineHeight: "1.65",
      tracking: "-0.01em",
      sample:
        "KRYPTON partners with ambitious teams to design and engineer flagship websites, web applications, and intelligent automation.",
    },
    {
      role: "Body Base",
      className: "type-body",
      family: "Inter",
      size: "1rem (16px)",
      weight: "400",
      lineHeight: "1.65",
      tracking: "0em",
      sample:
        "Every layout, typographic proportion, and micro-interaction serves comprehension and conversion without decorative noise.",
    },
    {
      role: "Small Description",
      className: "type-body-sm",
      family: "Inter",
      size: "0.875rem (14px)",
      weight: "400",
      lineHeight: "1.60",
      tracking: "0em",
      sample:
        "Supporting capability details, form hints, and structured secondary descriptions.",
    },
    {
      role: "Eyebrow / Label",
      className: "type-eyebrow",
      family: "Inter",
      size: "0.75rem (12px)",
      weight: "500",
      lineHeight: "1.20",
      tracking: "0.12em",
      sample: "01 / PRIMARY CAPABILITY",
    },
    {
      role: "Technical Metadata",
      className: "type-meta",
      family: "JetBrains Mono",
      size: "0.75rem (12px)",
      weight: "400",
      lineHeight: "1.40",
      tracking: "0.02em",
      sample: "KR-36 · SPEC v2.0 · 1440PX GRID",
    },
  ],

  spacing: {
    containers: [
      { name: "Narrow (Editorial / FAQ)", value: "960px", token: "--container-narrow" },
      { name: "Default (Primary Grid)", value: "1320px", token: "--container-default" },
      { name: "Wide (Visual Showcases)", value: "1440px", token: "--container-wide" },
    ],
    scale: [
      { step: "2xs", px: "4px", rem: "0.25rem", usage: "Micro icon-label gap" },
      { step: "xs", px: "8px", rem: "0.5rem", usage: "Tight control spacing, inline badges" },
      { step: "sm", px: "16px", rem: "1rem", usage: "Standard element stack, mobile grid gap" },
      { step: "md", px: "24px", rem: "1.5rem", usage: "Card internal padding, desktop grid gutter" },
      { step: "lg", px: "32px", rem: "2rem", usage: "Panel padding, split-column separation" },
      { step: "xl", px: "48px", rem: "3rem", usage: "Header-to-content rhythm, major blocks" },
      { step: "2xl", px: "64px", rem: "4rem", usage: "Mobile section vertical padding" },
      { step: "3xl", px: "96px", rem: "6rem", usage: "Tablet section vertical padding" },
      { step: "4xl", px: "128px", rem: "8rem", usage: "Desktop section vertical padding" },
    ],
  },

  breakpoints: [
    { tier: "Mobile", range: "< 640px", columns: "4 cols", gutter: "20px", paddingY: "64px" },
    { tier: "Tablet", range: "640px – 1023px", columns: "8 cols", gutter: "32px", paddingY: "96px" },
    { tier: "Laptop", range: "1024px – 1279px", columns: "12 cols", gutter: "40px", paddingY: "112px" },
    { tier: "Standard Desktop", range: "1280px – 1535px", columns: "12 cols", gutter: "48px", paddingY: "128px" },
    { tier: "Large Desktop", range: "≥ 1536px", columns: "12 cols (max 1320/1440)", gutter: "48px", paddingY: "144px" },
  ],
} as const;
