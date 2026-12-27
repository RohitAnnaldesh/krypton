"use client";

import * as React from "react";
import { m, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SNAPPY_EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Optional entrance delay in seconds */
  delay?: number;
  /** Vertical starting offset in px (default 40) */
  y?: number;
  /** Entrance duration in seconds (default 0.5) */
  duration?: number;
  /** Viewport intersection threshold (default 0.08) */
  amount?: number;
}

/**
 * Mobile-friendly scroll reveal primitive using `m.div` (`LazyMotion` compatible).
 * Animates `opacity: 0, y: 40 -> opacity: 1, y: 0` once when entering the viewport.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  duration = 0.5,
  amount = 0.08,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: SNAPPY_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface CardLiftProps {
  children: React.ReactNode;
  /** Classes applied to the lifted card container */
  className?: string;
  /** Optional classes applied to the outer entrance wrapper */
  wrapperClassName?: string;
  /** Optional entrance stagger delay in seconds */
  delay?: number;
  /** Initial vertical offset in px (default 40) */
  y?: number;
  /** Entrance duration in seconds (default 0.5) */
  duration?: number;
}

/**
 * Shared `.Card` entrance + hover-lift wrapper matching CodeDale's signature feel:
 * Once `whileInView` finishes, enables GPU-composited `group-hover:-translate-y-4`
 * and soft ambient elevation `group-hover:shadow-[0px_22px_33px_0px_rgba(0,0,0,0.03)]`.
 *
 * Separating the `m.div` entrance from the inner lift surface prevents Framer Motion's
 * inline `transform` from conflicting with Tailwind's hover translate.
 */
export function CardLift({
  children,
  className,
  wrapperClassName,
  delay = 0,
  y = 40,
  duration = 0.5,
}: CardLiftProps) {
  const prefersReduced = useReducedMotion();
  const [entered, setEntered] = React.useState(false);

  if (prefersReduced) {
    return (
      <div className={cn("group", wrapperClassName)}>
        <div className={className}>{children}</div>
      </div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration,
        delay,
        ease: SNAPPY_EASE,
      }}
      onAnimationComplete={() => setEntered(true)}
      className={cn("group", wrapperClassName)}
    >
      <div
        className={cn(
          "transition-all duration-300 ease-in-out [transform:translateZ(0)]",
          entered &&
            "group-hover:-translate-y-4 group-hover:shadow-[0px_22px_33px_0px_rgba(0,0,0,0.03)]",
          className
        )}
      >
        {children}
      </div>
    </m.div>
  );
}

/* --------------------------------------------------------------------------
   Backward-compatible motion primitives (all migrated to `m.div`)
   -------------------------------------------------------------------------- */

export interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <m.div
        initial={{ y: "100%", opacity: 0.01 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5, delay, ease: SNAPPY_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
}

export interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className, delay = 0 }: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn("overflow-hidden", className)}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <m.div
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, delay, ease: SNAPPY_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
}

export interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.04,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface StaggerItemProps {
  children?: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({ children, className, y = 24 }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.45,
            ease: SNAPPY_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface SubtleParallaxProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export function SubtleParallax({
  children,
  className,
  offset = 24,
}: SubtleParallaxProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <m.div style={{ y }} className="will-change-transform">
        {children}
      </m.div>
    </div>
  );
}
