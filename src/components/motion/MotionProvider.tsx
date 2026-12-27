"use client";

import * as React from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/**
 * Root motion provider using `LazyMotion` with `domAnimation` features (~50% smaller
 * mobile runtime footprint) and `MotionConfig reducedMotion="user"`.
 *
 * Convention for all sections & subpages:
 * Prefer `import { m } from "motion/react"` so animations tree-shake onto the
 * shared `domAnimation` feature set. `strict` is intentionally omitted so any
 * incremental or legacy `motion.*` primitives continue working without runtime errors.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
