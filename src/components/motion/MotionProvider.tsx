"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

/**
 * Root motion configuration enforcing `prefers-reduced-motion` system-wide.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
