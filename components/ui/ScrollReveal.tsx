'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';

/** Supported reveal animation presets. */
export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade-in'
  | 'fade-left'
  | 'fade-right'
  | 'scale'
  | 'none';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Animation preset. Default: `'fade-up'` */
  variant?: ScrollRevealVariant;
  /** Delay in seconds before the animation starts. Default: `0` */
  delay?: number;
  /** Duration of the animation in seconds. Default: `0.8` */
  duration?: number;
  /** Only animate on the first scroll-into-view. Default: `true` */
  once?: boolean;
  /** Fraction of the element that must be visible to trigger (0–1). Default: `0.15` */
  threshold?: number;
}

/* ------------------------------------------------------------------ */
/*  Animation definitions                                             */
/* ------------------------------------------------------------------ */

const ELEGANT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const variantMap: Record<ScrollRevealVariant, Variants> = {
  'fade-up': {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-in': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  'fade-left': {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  },
  'fade-right': {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
  none: {
    hidden: {},
    visible: {},
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

/**
 * Wraps children in a `motion.div` that animates when scrolled into the
 * viewport. Uses Framer Motion's built-in `whileInView` for a clean,
 * performant implementation.
 */
export default function ScrollReveal({
  children,
  className,
  variant = 'fade-up',
  delay = 0,
  duration = 0.8,
  once = true,
  threshold = 0.15,
}: ScrollRevealProps) {
  const motionVariants = variantMap[variant];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={motionVariants}
      transition={{
        duration,
        delay,
        ease: ELEGANT_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
