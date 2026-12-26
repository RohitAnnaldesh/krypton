/**
 * KRYPTON Motion System — "Balanced" Philosophy
 *
 * Principles:
 * - Architectural deceleration with zero cartoonish bounce.
 * - Transform and opacity only (GPU-composited, zero layout thrash).
 * - Automatic compliance with `prefers-reduced-motion` via MotionConfig + media queries.
 * - Mobile keeps motion minimal to preserve scroll fluidity and reading focus.
 */

export const MOTION_EASE = {
  /** Primary editorial entrance curve — poised, swift start, silk-smooth settle */
  editorial: [0.22, 1, 0.36, 1] as const,
  /** Crisp UI interaction curve — responsive hover, focus, dropdown, button feedback */
  ui: [0.2, 0, 0, 1] as const,
  /** Subtle image unmask and scroll-coupled motion */
  reveal: [0.16, 1, 0.3, 1] as const,
};

export const MOTION_DURATION = {
  micro: 0.18,
  ui: 0.24,
  medium: 0.45,
  section: 0.6,
  image: 0.75,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
} as const;

export const MOTION_STAGGER = {
  tight: 0.05,
  default: 0.08,
  editorial: 0.11,
} as const;
