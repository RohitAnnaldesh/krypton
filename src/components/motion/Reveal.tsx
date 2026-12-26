"use client";

import * as React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Balanced section & element reveal — subtle vertical travel with poised deceleration.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = MOTION_DURATION.section,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: MOTION_EASE.editorial,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Editorial masked text rise for headlines and callouts.
 */
export function TextReveal({
  children,
  className,
  delay = 0,
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "100%", opacity: 0.01 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{
          duration: MOTION_DURATION.section,
          delay,
          ease: MOTION_EASE.editorial,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Architectural media reveal — gentle scale settle with subtle opacity fade.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn("overflow-hidden", className)}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{
          duration: MOTION_DURATION.image,
          delay,
          ease: MOTION_EASE.reveal,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

/**
 * Coordinated container for sequential child entrance.
 */
export function StaggerGroup({
  children,
  className,
  stagger = MOTION_STAGGER.default,
  delayChildren = 0.04,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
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
    </motion.div>
  );
}

interface StaggerItemProps {
  children?: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className,
  y = 14,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATION.medium,
            ease: MOTION_EASE.editorial,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SubtleParallaxProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Restrained scroll-linked parallax for large editorial frames.
 * Automatically disabled under prefers-reduced-motion.
 */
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
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
