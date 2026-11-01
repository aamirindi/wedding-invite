'use client';

import React from 'react';
import { motion } from 'framer-motion';

type GoldDividerVariant = 'simple' | 'ornate' | 'diamond';

interface GoldDividerProps {
  className?: string;
  /** Visual style of the divider. Default: `'simple'` */
  variant?: GoldDividerVariant;
}

/* ------------------------------------------------------------------ */
/*  Shared animation                                                  */
/* ------------------------------------------------------------------ */

const lineTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

/* ------------------------------------------------------------------ */
/*  Variant renderers                                                 */
/* ------------------------------------------------------------------ */

/** Thin horizontal gold line with gradient fade on both ends. */
function SimpleDivider() {
  return (
    <motion.div
      className="h-px w-full"
      style={{
        background:
          'linear-gradient(to right, transparent, rgba(199,161,106,0.6), transparent)',
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={lineTransition}
    />
  );
}

/** Line with a small decorative SVG flourish in the centre. */
function OrnateDivider() {
  return (
    <div className="flex w-full items-center gap-3">
      {/* Left line */}
      <motion.div
        className="h-px flex-1 origin-right"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(199,161,106,0.6))',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={lineTransition}
      />

      {/* Centre flourish */}
      <motion.svg
        width="28"
        height="14"
        viewBox="0 0 28 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ ...lineTransition, delay: 0.3 }}
        aria-hidden
      >
        {/* Decorative scroll / flourish paths */}
        <path
          d="M14 2C10 2 8 7 2 7"
          stroke="rgba(199,161,106,0.7)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 2C18 2 20 7 26 7"
          stroke="rgba(199,161,106,0.7)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 12C10 12 8 7 2 7"
          stroke="rgba(199,161,106,0.7)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 12C18 12 20 7 26 7"
          stroke="rgba(199,161,106,0.7)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="14" cy="7" r="1.5" fill="rgba(199,161,106,0.8)" />
      </motion.svg>

      {/* Right line */}
      <motion.div
        className="h-px flex-1 origin-left"
        style={{
          background:
            'linear-gradient(to left, transparent, rgba(199,161,106,0.6))',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={lineTransition}
      />
    </div>
  );
}

/** Line with a small diamond shape in the centre. */
function DiamondDivider() {
  return (
    <div className="flex w-full items-center gap-3">
      {/* Left line */}
      <motion.div
        className="h-px flex-1"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(199,161,106,0.6))',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={lineTransition}
      />

      {/* Centre diamond */}
      <motion.div
        className="shrink-0"
        initial={{ opacity: 0, rotate: 0, scale: 0 }}
        whileInView={{ opacity: 1, rotate: 45, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ ...lineTransition, delay: 0.25 }}
        aria-hidden
      >
        <div
          className="h-2 w-2 border"
          style={{ borderColor: 'rgba(199,161,106,0.7)' }}
        />
      </motion.div>

      {/* Right line */}
      <motion.div
        className="h-px flex-1"
        style={{
          background:
            'linear-gradient(to left, transparent, rgba(199,161,106,0.6))',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={lineTransition}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main export                                                       */
/* ------------------------------------------------------------------ */

/**
 * A decorative gold divider with three visual variants.
 *
 * Each variant animates into view when scrolled to (via Framer Motion's
 * `whileInView`) and respects `prefers-reduced-motion` through the
 * global CSS reset already in `globals.css`.
 */
export default function GoldDivider({
  className,
  variant = 'simple',
}: GoldDividerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-xs py-4 ${className ?? ''}`}
      role="separator"
      aria-hidden
    >
      {variant === 'simple' && <SimpleDivider />}
      {variant === 'ornate' && <OrnateDivider />}
      {variant === 'diamond' && <DiamondDivider />}
    </div>
  );
}
