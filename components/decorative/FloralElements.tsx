"use client";

import React from "react";

/* ═══════════════════════════════════════════════════════════════════
   Palette constants
   ═══════════════════════════════════════════════════════════════════ */
const GOLD = "#C7A16A";
const DUSTY_ROSE = "#D8A9A5";
const SAGE = "#9BA38A";
const WARM_BROWN = "#735447";
const BURGUNDY = "#581D2B";

/* ═══════════════════════════════════════════════════════════════════
   1. FloralCorner
   Ornate corner piece with roses, leaves, and delicate vines.
   ═══════════════════════════════════════════════════════════════════ */
type CornerVariant = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface FloralCornerProps {
  className?: string;
  flip?: boolean;
  variant?: CornerVariant;
}

function getCornerTransform(variant: CornerVariant, flip?: boolean): string {
  const transforms: Record<CornerVariant, string> = {
    "top-left": "",
    "top-right": "scaleX(-1)",
    "bottom-left": "scaleY(-1)",
    "bottom-right": "scale(-1,-1)",
  };
  const base = transforms[variant];
  if (flip) {
    return base ? `${base} scaleX(-1)` : "scaleX(-1)";
  }
  return base;
}

export function FloralCorner({
  className = "",
  flip = false,
  variant = "top-left",
}: FloralCornerProps) {
  const transform = getCornerTransform(variant, flip);

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transform || undefined }}
      aria-hidden="true"
    >
      {/* Main vine stem flowing from corner */}
      <path
        d="M10,10 C20,30 25,55 30,80 C35,105 32,130 45,150 C55,165 70,172 90,178 C110,183 135,185 160,188 C170,189 180,190 190,192"
        stroke={GOLD}
        strokeWidth="1.2"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Secondary vine curling off the main */}
      <path
        d="M22,42 C35,38 48,44 52,56 C56,68 50,78 42,84"
        stroke={GOLD}
        strokeWidth="0.9"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Tertiary delicate vine */}
      <path
        d="M34,95 C50,88 62,92 68,105 C72,114 68,125 58,130"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      {/* Small scrollwork curl near corner */}
      <path
        d="M14,18 C18,12 26,10 30,16 C34,22 28,28 22,26"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />

      {/* ── Primary Rose ── */}
      <g transform="translate(38,62)">
        {/* Outer petals */}
        <path
          d="M0,-12 C4,-14 10,-10 10,-4 C10,2 6,6 0,6 C-6,6 -10,2 -10,-4 C-10,-10 -4,-14 0,-12Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.9"
          fill={DUSTY_ROSE}
          fillOpacity="0.1"
        />
        <path
          d="M-8,-8 C-4,-16 6,-16 10,-8 C14,0 8,8 0,8 C-8,8 -14,0 -8,-8Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.8"
          fill="none"
          strokeOpacity="0.7"
        />
        {/* Mid petals */}
        <path
          d="M-2,-8 C2,-12 8,-8 8,-2 C8,3 4,6 0,6"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill="none"
          strokeOpacity="0.6"
        />
        <path
          d="M2,-8 C-2,-12 -8,-8 -8,-2 C-8,3 -4,6 0,6"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill="none"
          strokeOpacity="0.6"
        />
        {/* Inner petal spiral */}
        <path
          d="M0,-4 C3,-6 6,-3 5,0 C4,3 1,4 -1,3 C-3,2 -3,-1 -1,-2 C0,-3 2,-2 2,0"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.8"
        />
        {/* Rose center dot */}
        <circle cx="0" cy="0" r="1.2" fill={DUSTY_ROSE} fillOpacity="0.35" />
      </g>

      {/* ── Secondary smaller rose ── */}
      <g transform="translate(72,148)">
        <path
          d="M0,-8 C3,-10 7,-7 7,-3 C7,1 4,4 0,4 C-4,4 -7,1 -7,-3 C-7,-7 -3,-10 0,-8Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.8"
          fill={DUSTY_ROSE}
          fillOpacity="0.08"
        />
        <path
          d="M-5,-5 C-2,-10 5,-10 7,-5 C9,0 5,5 0,5 C-5,5 -9,0 -5,-5Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill="none"
          strokeOpacity="0.6"
        />
        <path
          d="M0,-3 C2,-5 5,-2 4,1 C3,3 0,4 -1,2 C-2,0 -1,-2 0,-3Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.7"
        />
        <circle cx="0" cy="0" r="0.9" fill={DUSTY_ROSE} fillOpacity="0.3" />
      </g>

      {/* ── Small rosebud ── */}
      <g transform="translate(130,176)">
        <path
          d="M0,-5 C2,-6 4,-4 4,-1 C4,2 2,4 0,4 C-2,4 -4,2 -4,-1 C-4,-4 -2,-6 0,-5Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill={DUSTY_ROSE}
          fillOpacity="0.12"
        />
        <path
          d="M-2,2 C-1,-1 1,-1 2,2"
          stroke={DUSTY_ROSE}
          strokeWidth="0.5"
          fill="none"
          strokeOpacity="0.6"
        />
        {/* Bud sepals */}
        <path
          d="M0,4 C-2,6 -1,8 0,7"
          stroke={SAGE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.7"
        />
        <path
          d="M0,4 C2,6 1,8 0,7"
          stroke={SAGE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.7"
        />
      </g>

      {/* ── Leaves along main vine ── */}
      {/* Leaf 1 — large, near first rose */}
      <g transform="translate(26,48) rotate(-30)">
        <path
          d="M0,0 C4,-12 12,-14 14,-6 C16,2 8,8 0,0Z"
          stroke={SAGE}
          strokeWidth="0.8"
          fill={SAGE}
          fillOpacity="0.1"
        />
        {/* Leaf vein */}
        <path d="M1,-1 L10,-6" stroke={SAGE} strokeWidth="0.4" strokeOpacity="0.5" />
        <path d="M4,-4 L6,-1" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
        <path d="M7,-5 L8,-2" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>

      {/* Leaf 2 — opposite side */}
      <g transform="translate(28,72) rotate(20)">
        <path
          d="M0,0 C-4,-10 -10,-12 -12,-5 C-14,2 -7,6 0,0Z"
          stroke={SAGE}
          strokeWidth="0.8"
          fill={SAGE}
          fillOpacity="0.08"
        />
        <path d="M-1,-1 L-8,-5" stroke={SAGE} strokeWidth="0.4" strokeOpacity="0.5" />
        <path d="M-4,-3 L-5,0" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>

      {/* Leaf 3 — along mid vine */}
      <g transform="translate(42,120) rotate(-15)">
        <path
          d="M0,0 C3,-9 9,-11 11,-5 C13,1 7,5 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.1"
        />
        <path d="M1,-1 L7,-4" stroke={SAGE} strokeWidth="0.35" strokeOpacity="0.5" />
        <path d="M3,-3 L5,0" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.35" />
      </g>

      {/* Leaf 4 — near secondary rose */}
      <g transform="translate(60,158) rotate(25)">
        <path
          d="M0,0 C-3,-8 -8,-10 -10,-4 C-12,2 -6,5 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.08"
        />
        <path d="M-1,-1 L-7,-4" stroke={SAGE} strokeWidth="0.35" strokeOpacity="0.45" />
      </g>

      {/* Leaf 5 — small leaf near rosebud */}
      <g transform="translate(115,180) rotate(-10)">
        <path
          d="M0,0 C2,-6 6,-8 8,-3 C10,2 5,4 0,0Z"
          stroke={SAGE}
          strokeWidth="0.6"
          fill={SAGE}
          fillOpacity="0.08"
        />
        <path d="M1,0 L5,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>

      {/* ── Tiny dot berries ── */}
      <circle cx="50" cy="88" r="1.2" fill={WARM_BROWN} fillOpacity="0.3" />
      <circle cx="48" cy="92" r="0.9" fill={WARM_BROWN} fillOpacity="0.25" />
      <circle cx="53" cy="91" r="1" fill={WARM_BROWN} fillOpacity="0.2" />

      {/* ── Delicate curling tendrils ── */}
      <path
        d="M34,108 C30,102 26,106 28,112 C30,116 34,114 34,108Z"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        d="M88,168 C84,164 80,166 82,172 C84,176 88,174 88,168Z"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        d="M150,184 C148,180 144,182 146,186 C148,190 152,188 150,184Z"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.3"
        fill="none"
      />

      {/* ── Extra fine vine extensions ── */}
      <path
        d="M50,150 C60,144 72,140 82,142"
        stroke={GOLD}
        strokeWidth="0.6"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
      <path
        d="M100,170 C112,166 124,168 136,172"
        stroke={GOLD}
        strokeWidth="0.6"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   2. FloralDivider
   Horizontal ornamental divider with central bloom & symmetrical
   vine scrollwork.
   ═══════════════════════════════════════════════════════════════════ */
interface FloralDividerProps {
  className?: string;
  width?: number;
}

export function FloralDivider({ className = "", width = 200 }: FloralDividerProps) {
  return (
    <svg
      viewBox="0 0 400 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width, height: "auto" }}
      aria-hidden="true"
    >
      {/* ── Central horizontal axis line ── */}
      <path
        d="M40,40 L360,40"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.2"
      />

      {/* ── Left scrollwork ── */}
      <path
        d="M40,40 C60,40 70,28 90,28 C110,28 115,40 130,40"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M40,40 C60,40 70,52 90,52 C110,52 115,40 130,40"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Inner left scroll curl */}
      <path
        d="M55,40 C60,32 72,30 80,34 C88,38 84,44 76,44 C70,44 66,40 68,36"
        stroke={GOLD}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill="none"
      />
      <path
        d="M55,40 C60,48 72,50 80,46 C88,42 84,36 76,36 C70,36 66,40 68,44"
        stroke={GOLD}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* Left leaf pair */}
      <g transform="translate(95,28) rotate(-20)">
        <path
          d="M0,0 C2,-7 6,-9 8,-4 C10,1 5,4 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.1"
        />
        <path d="M1,0 L5,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>
      <g transform="translate(95,52) rotate(20)">
        <path
          d="M0,0 C2,7 6,9 8,4 C10,-1 5,-4 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.1"
        />
        <path d="M1,0 L5,3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>

      {/* Left tiny rosebud */}
      <g transform="translate(115,32)">
        <path
          d="M0,-4 C2,-5 4,-3 3,0 C2,2 0,3 -1,2 C-3,1 -2,-3 0,-4Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill={DUSTY_ROSE}
          fillOpacity="0.15"
        />
      </g>

      {/* ── Right scrollwork (mirrored) ── */}
      <path
        d="M360,40 C340,40 330,28 310,28 C290,28 285,40 270,40"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M360,40 C340,40 330,52 310,52 C290,52 285,40 270,40"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Inner right scroll curl */}
      <path
        d="M345,40 C340,32 328,30 320,34 C312,38 316,44 324,44 C330,44 334,40 332,36"
        stroke={GOLD}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill="none"
      />
      <path
        d="M345,40 C340,48 328,50 320,46 C312,42 316,36 324,36 C330,36 334,40 332,44"
        stroke={GOLD}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* Right leaf pair */}
      <g transform="translate(305,28) rotate(20) scale(-1,1)">
        <path
          d="M0,0 C2,-7 6,-9 8,-4 C10,1 5,4 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.1"
        />
        <path d="M1,0 L5,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>
      <g transform="translate(305,52) rotate(-20) scale(-1,1)">
        <path
          d="M0,0 C2,7 6,9 8,4 C10,-1 5,-4 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.1"
        />
        <path d="M1,0 L5,3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
      </g>

      {/* Right tiny rosebud */}
      <g transform="translate(285,32)">
        <path
          d="M0,-4 C-2,-5 -4,-3 -3,0 C-2,2 0,3 1,2 C3,1 2,-3 0,-4Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill={DUSTY_ROSE}
          fillOpacity="0.15"
        />
      </g>

      {/* ── Central Rose Bloom ── */}
      <g transform="translate(200,40)">
        {/* Outermost petals */}
        <path
          d="M0,-16 C6,-18 14,-12 14,-4 C14,4 8,10 0,10 C-8,10 -14,4 -14,-4 C-14,-12 -6,-18 0,-16Z"
          stroke={DUSTY_ROSE}
          strokeWidth="1"
          fill={DUSTY_ROSE}
          fillOpacity="0.08"
        />
        {/* Mid outer petals */}
        <path
          d="M-10,-10 C-4,-18 8,-18 12,-10 C16,-2 10,8 0,10 C-10,8 -16,-2 -10,-10Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.9"
          fill="none"
          strokeOpacity="0.6"
        />
        {/* Right petal */}
        <path
          d="M2,-10 C8,-14 14,-8 12,-2 C10,4 4,8 0,6"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill="none"
          strokeOpacity="0.55"
        />
        {/* Left petal */}
        <path
          d="M-2,-10 C-8,-14 -14,-8 -12,-2 C-10,4 -4,8 0,6"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill="none"
          strokeOpacity="0.55"
        />
        {/* Inner petals */}
        <path
          d="M0,-6 C4,-9 8,-5 7,-1 C6,3 2,5 0,4"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.7"
        />
        <path
          d="M0,-6 C-4,-9 -8,-5 -7,-1 C-6,3 -2,5 0,4"
          stroke={DUSTY_ROSE}
          strokeWidth="0.6"
          fill="none"
          strokeOpacity="0.7"
        />
        {/* Inner spiral */}
        <path
          d="M0,-3 C2,-5 5,-3 4,0 C3,2 1,3 -1,2 C-3,1 -3,-1 -1,-2 C0,-3 2,-2 2,0"
          stroke={DUSTY_ROSE}
          strokeWidth="0.5"
          fill="none"
          strokeOpacity="0.8"
        />
        {/* Center */}
        <circle cx="0" cy="0" r="1.5" fill={DUSTY_ROSE} fillOpacity="0.3" />
      </g>

      {/* Central bloom leaves */}
      <g transform="translate(185,44) rotate(30)">
        <path
          d="M0,0 C-3,-8 -8,-10 -9,-4 C-10,2 -5,5 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.12"
        />
        <path d="M-1,0 L-6,-4" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.45" />
      </g>
      <g transform="translate(215,44) rotate(-30)">
        <path
          d="M0,0 C3,-8 8,-10 9,-4 C10,2 5,5 0,0Z"
          stroke={SAGE}
          strokeWidth="0.7"
          fill={SAGE}
          fillOpacity="0.12"
        />
        <path d="M1,0 L6,-4" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.45" />
      </g>

      {/* Connecting lines from scroll to center */}
      <path
        d="M130,40 C150,36 170,34 185,38"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M270,40 C250,36 230,34 215,38"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />

      {/* Tiny dots along connecting vines */}
      <circle cx="148" cy="37" r="0.8" fill={GOLD} fillOpacity="0.3" />
      <circle cx="160" cy="35.5" r="0.6" fill={GOLD} fillOpacity="0.25" />
      <circle cx="252" cy="37" r="0.8" fill={GOLD} fillOpacity="0.3" />
      <circle cx="240" cy="35.5" r="0.6" fill={GOLD} fillOpacity="0.25" />

      {/* End flourish dots */}
      <circle cx="40" cy="40" r="1.5" fill={GOLD} fillOpacity="0.4" />
      <circle cx="360" cy="40" r="1.5" fill={GOLD} fillOpacity="0.4" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   3. FloralFrame
   Complete decorative frame border made of flowing vines, roses,
   and leaves, wrapping children.
   ═══════════════════════════════════════════════════════════════════ */
interface FloralFrameProps {
  className?: string;
  children?: React.ReactNode;
}

export function FloralFrame({ className = "", children }: FloralFrameProps) {
  return (
    <div className={`relative ${className}`}>
      {/* ── Top-left corner ── */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 left-0 w-20 h-20 sm:w-28 sm:h-28 -translate-x-2 -translate-y-2"
        aria-hidden="true"
      >
        {/* Corner vine */}
        <path
          d="M5,60 C5,30 30,5 60,5 L110,5"
          stroke={GOLD}
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        <path
          d="M5,60 L5,110"
          stroke={GOLD}
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        {/* Corner scroll flourish */}
        <path
          d="M15,45 C10,35 18,22 28,20 C38,18 42,28 36,34 C30,40 20,38 18,30"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.45"
          fill="none"
        />
        {/* Rose at the corner */}
        <g transform="translate(28,28)">
          <path
            d="M0,-9 C3,-11 8,-7 8,-2 C8,3 4,6 0,6 C-4,6 -8,3 -8,-2 C-8,-7 -3,-11 0,-9Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.8"
            fill={DUSTY_ROSE}
            fillOpacity="0.1"
          />
          <path
            d="M-6,-5 C-2,-11 5,-11 7,-5 C9,1 5,6 0,6 C-5,6 -9,1 -6,-5Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.7"
            fill="none"
            strokeOpacity="0.55"
          />
          <path
            d="M0,-3 C2,-5 5,-3 4,0 C3,2 0,3 -1,2 C-2,0 -1,-2 0,-3Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.5"
            fill="none"
            strokeOpacity="0.7"
          />
          <circle cx="0" cy="0" r="1" fill={DUSTY_ROSE} fillOpacity="0.3" />
        </g>
        {/* Leaves */}
        <g transform="translate(50,10) rotate(10)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
          <path d="M1,0 L5,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
        </g>
        <g transform="translate(12,55) rotate(-80)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
          <path d="M1,0 L5,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
        </g>
        {/* Tiny dots */}
        <circle cx="70" cy="8" r="0.8" fill={GOLD} fillOpacity="0.3" />
        <circle cx="80" cy="7" r="0.6" fill={GOLD} fillOpacity="0.25" />
      </svg>

      {/* ── Top-right corner ── */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 right-0 w-20 h-20 sm:w-28 sm:h-28 translate-x-2 -translate-y-2"
        style={{ transform: "scaleX(-1)" }}
        aria-hidden="true"
      >
        <path
          d="M5,60 C5,30 30,5 60,5 L110,5"
          stroke={GOLD}
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        <path d="M5,60 L5,110" stroke={GOLD} strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
        <path
          d="M15,45 C10,35 18,22 28,20 C38,18 42,28 36,34 C30,40 20,38 18,30"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.45"
          fill="none"
        />
        <g transform="translate(28,28)">
          <path
            d="M0,-9 C3,-11 8,-7 8,-2 C8,3 4,6 0,6 C-4,6 -8,3 -8,-2 C-8,-7 -3,-11 0,-9Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.8"
            fill={DUSTY_ROSE}
            fillOpacity="0.1"
          />
          <path
            d="M-6,-5 C-2,-11 5,-11 7,-5 C9,1 5,6 0,6 C-5,6 -9,1 -6,-5Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.7"
            fill="none"
            strokeOpacity="0.55"
          />
          <path
            d="M0,-3 C2,-5 5,-3 4,0 C3,2 0,3 -1,2 C-2,0 -1,-2 0,-3Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.5"
            fill="none"
            strokeOpacity="0.7"
          />
          <circle cx="0" cy="0" r="1" fill={DUSTY_ROSE} fillOpacity="0.3" />
        </g>
        <g transform="translate(50,10) rotate(10)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
        </g>
        <g transform="translate(12,55) rotate(-80)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
        </g>
      </svg>

      {/* ── Bottom-left corner ── */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 w-20 h-20 sm:w-28 sm:h-28 -translate-x-2 translate-y-2"
        style={{ transform: "scaleY(-1)" }}
        aria-hidden="true"
      >
        <path
          d="M5,60 C5,30 30,5 60,5 L110,5"
          stroke={GOLD}
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        <path d="M5,60 L5,110" stroke={GOLD} strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
        <path
          d="M15,45 C10,35 18,22 28,20 C38,18 42,28 36,34 C30,40 20,38 18,30"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.45"
          fill="none"
        />
        <g transform="translate(28,28)">
          <path
            d="M0,-9 C3,-11 8,-7 8,-2 C8,3 4,6 0,6 C-4,6 -8,3 -8,-2 C-8,-7 -3,-11 0,-9Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.8"
            fill={DUSTY_ROSE}
            fillOpacity="0.1"
          />
          <path
            d="M0,-3 C2,-5 5,-3 4,0 C3,2 0,3 -1,2 C-2,0 -1,-2 0,-3Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.5"
            fill="none"
            strokeOpacity="0.7"
          />
          <circle cx="0" cy="0" r="1" fill={DUSTY_ROSE} fillOpacity="0.3" />
        </g>
        <g transform="translate(50,10) rotate(10)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
        </g>
      </svg>

      {/* ── Bottom-right corner ── */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 right-0 w-20 h-20 sm:w-28 sm:h-28 translate-x-2 translate-y-2"
        style={{ transform: "scale(-1,-1)" }}
        aria-hidden="true"
      >
        <path
          d="M5,60 C5,30 30,5 60,5 L110,5"
          stroke={GOLD}
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        <path d="M5,60 L5,110" stroke={GOLD} strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
        <path
          d="M15,45 C10,35 18,22 28,20 C38,18 42,28 36,34 C30,40 20,38 18,30"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.45"
          fill="none"
        />
        <g transform="translate(28,28)">
          <path
            d="M0,-9 C3,-11 8,-7 8,-2 C8,3 4,6 0,6 C-4,6 -8,3 -8,-2 C-8,-7 -3,-11 0,-9Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.8"
            fill={DUSTY_ROSE}
            fillOpacity="0.1"
          />
          <path
            d="M0,-3 C2,-5 5,-3 4,0 C3,2 0,3 -1,2 C-2,0 -1,-2 0,-3Z"
            stroke={DUSTY_ROSE}
            strokeWidth="0.5"
            fill="none"
            strokeOpacity="0.7"
          />
          <circle cx="0" cy="0" r="1" fill={DUSTY_ROSE} fillOpacity="0.3" />
        </g>
        <g transform="translate(50,10) rotate(10)">
          <path
            d="M0,0 C2,-6 6,-8 7,-3 C8,2 4,4 0,0Z"
            stroke={SAGE}
            strokeWidth="0.6"
            fill={SAGE}
            fillOpacity="0.1"
          />
        </g>
      </svg>

      {/* ── Top & bottom edge vines ── */}
      <svg
        viewBox="0 0 400 12"
        preserveAspectRatio="none"
        className="absolute top-0 left-12 right-12 sm:left-20 sm:right-20 h-3 -translate-y-1"
        aria-hidden="true"
      >
        <path
          d="M0,6 C40,2 80,10 120,6 C160,2 200,10 240,6 C280,2 320,10 360,6 L400,6"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>
      <svg
        viewBox="0 0 400 12"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-12 right-12 sm:left-20 sm:right-20 h-3 translate-y-1"
        aria-hidden="true"
      >
        <path
          d="M0,6 C40,2 80,10 120,6 C160,2 200,10 240,6 C280,2 320,10 360,6 L400,6"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>

      {/* ── Left & right edge vines ── */}
      <svg
        viewBox="0 0 12 400"
        preserveAspectRatio="none"
        className="absolute left-0 top-12 bottom-12 sm:top-20 sm:bottom-20 w-3 -translate-x-1"
        aria-hidden="true"
      >
        <path
          d="M6,0 C2,40 10,80 6,120 C2,160 10,200 6,240 C2,280 10,320 6,360 L6,400"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>
      <svg
        viewBox="0 0 12 400"
        preserveAspectRatio="none"
        className="absolute right-0 top-12 bottom-12 sm:top-20 sm:bottom-20 w-3 translate-x-1"
        aria-hidden="true"
      >
        <path
          d="M6,0 C2,40 10,80 6,120 C2,160 10,200 6,240 C2,280 10,320 6,360 L6,400"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>

      {/* Actual content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   4. OrnamentalDivider
   Simple gold-line divider with a fleur-de-lis / diamond center.
   ═══════════════════════════════════════════════════════════════════ */
interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = "" }: OrnamentalDividerProps) {
  return (
    <svg
      viewBox="0 0 300 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left line with taper */}
      <path
        d="M20,15 L130,15"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Left fade gradient line */}
      <path
        d="M0,15 L20,15"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.2"
        strokeLinecap="round"
      />

      {/* Right line with taper */}
      <path
        d="M170,15 L280,15"
        stroke={GOLD}
        strokeWidth="0.8"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Right fade gradient line */}
      <path
        d="M280,15 L300,15"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.2"
        strokeLinecap="round"
      />

      {/* ── Central Fleur-de-lis ── */}
      <g transform="translate(150,15)">
        {/* Center petal (top) */}
        <path
          d="M0,-9 C1.5,-7 2,-4 2,-1 C2,1 1,3 0,4 C-1,3 -2,1 -2,-1 C-2,-4 -1.5,-7 0,-9Z"
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.7"
          fill={GOLD}
          fillOpacity="0.12"
        />
        {/* Left petal */}
        <path
          d="M-1,0 C-4,-6 -8,-7 -9,-4 C-10,-1 -7,3 -3,4 C-1,4.5 0,4 0,4"
          stroke={GOLD}
          strokeWidth="0.7"
          strokeOpacity="0.6"
          fill={GOLD}
          fillOpacity="0.08"
        />
        {/* Right petal */}
        <path
          d="M1,0 C4,-6 8,-7 9,-4 C10,-1 7,3 3,4 C1,4.5 0,4 0,4"
          stroke={GOLD}
          strokeWidth="0.7"
          strokeOpacity="0.6"
          fill={GOLD}
          fillOpacity="0.08"
        />
        {/* Left curl */}
        <path
          d="M-3,4 C-5,6 -7,5 -6,3"
          stroke={GOLD}
          strokeWidth="0.6"
          strokeOpacity="0.5"
          fill="none"
        />
        {/* Right curl */}
        <path
          d="M3,4 C5,6 7,5 6,3"
          stroke={GOLD}
          strokeWidth="0.6"
          strokeOpacity="0.5"
          fill="none"
        />
        {/* Base band */}
        <path
          d="M-4,4 L4,4"
          stroke={GOLD}
          strokeWidth="0.6"
          strokeOpacity="0.5"
        />
        {/* Base drop */}
        <path
          d="M0,4 L0,8"
          stroke={GOLD}
          strokeWidth="0.6"
          strokeOpacity="0.4"
        />
        {/* Small diamond at base tip */}
        <path
          d="M0,7 L1.5,9 L0,11 L-1.5,9Z"
          stroke={GOLD}
          strokeWidth="0.5"
          strokeOpacity="0.5"
          fill={GOLD}
          fillOpacity="0.15"
        />
      </g>

      {/* Small diamonds on either side */}
      <path
        d="M125,15 L127,13 L129,15 L127,17Z"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill={GOLD}
        fillOpacity="0.1"
      />
      <path
        d="M171,15 L173,13 L175,15 L173,17Z"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill={GOLD}
        fillOpacity="0.1"
      />

      {/* End dots */}
      <circle cx="18" cy="15" r="1.2" fill={GOLD} fillOpacity="0.35" />
      <circle cx="282" cy="15" r="1.2" fill={GOLD} fillOpacity="0.35" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   5. SwanIllustration
   Two elegant swans facing each other forming a heart shape,
   with decorative floral accents.
   ═══════════════════════════════════════════════════════════════════ */
interface SwanIllustrationProps {
  className?: string;
  color?: string;
}

export function SwanIllustration({
  className = "",
  color = GOLD,
}: SwanIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* ── Left Swan ── */}
      <g>
        {/* Neck – elegant S-curve */}
        <path
          d="M70,140 C68,120 55,100 50,85 C45,70 48,50 58,40 C68,30 78,32 82,42 C86,52 78,58 72,55"
          stroke={color}
          strokeWidth="1.3"
          strokeOpacity="0.65"
          strokeLinecap="round"
          fill="none"
        />
        {/* Head */}
        <path
          d="M72,55 C68,52 65,48 63,44 C61,40 62,36 66,35 C70,34 74,38 73,42"
          stroke={color}
          strokeWidth="1.1"
          strokeOpacity="0.7"
          fill="none"
          strokeLinecap="round"
        />
        {/* Beak */}
        <path
          d="M63,44 C60,42 56,43 55,45"
          stroke={WARM_BROWN}
          strokeWidth="0.9"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        {/* Eye */}
        <circle cx="67" cy="40" r="0.8" fill={color} fillOpacity="0.7" />
        {/* Body */}
        <path
          d="M70,140 C80,145 95,150 110,148 C125,146 132,138 130,128 C128,118 118,115 110,118"
          stroke={color}
          strokeWidth="1.4"
          strokeOpacity="0.55"
          strokeLinecap="round"
          fill="none"
        />
        {/* Wing feathers */}
        <path
          d="M85,142 C90,132 100,128 108,130"
          stroke={color}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
        <path
          d="M90,144 C95,136 104,132 112,134"
          stroke={color}
          strokeWidth="0.7"
          strokeOpacity="0.3"
          fill="none"
        />
        <path
          d="M95,146 C100,140 106,137 114,138"
          stroke={color}
          strokeWidth="0.6"
          strokeOpacity="0.25"
          fill="none"
        />
        {/* Tail feathers */}
        <path
          d="M110,118 C105,110 108,100 115,98 C122,96 125,102 122,108"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M110,118 C108,108 112,98 118,95"
          stroke={color}
          strokeWidth="0.7"
          strokeOpacity="0.3"
          fill="none"
        />
      </g>

      {/* ── Right Swan (mirrored) ── */}
      <g>
        {/* Neck */}
        <path
          d="M170,140 C172,120 185,100 190,85 C195,70 192,50 182,40 C172,30 162,32 158,42 C154,52 162,58 168,55"
          stroke={color}
          strokeWidth="1.3"
          strokeOpacity="0.65"
          strokeLinecap="round"
          fill="none"
        />
        {/* Head */}
        <path
          d="M168,55 C172,52 175,48 177,44 C179,40 178,36 174,35 C170,34 166,38 167,42"
          stroke={color}
          strokeWidth="1.1"
          strokeOpacity="0.7"
          fill="none"
          strokeLinecap="round"
        />
        {/* Beak */}
        <path
          d="M177,44 C180,42 184,43 185,45"
          stroke={WARM_BROWN}
          strokeWidth="0.9"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        {/* Eye */}
        <circle cx="173" cy="40" r="0.8" fill={color} fillOpacity="0.7" />
        {/* Body */}
        <path
          d="M170,140 C160,145 145,150 130,148 C115,146 108,138 110,128 C112,118 122,115 130,118"
          stroke={color}
          strokeWidth="1.4"
          strokeOpacity="0.55"
          strokeLinecap="round"
          fill="none"
        />
        {/* Wing feathers */}
        <path
          d="M155,142 C150,132 140,128 132,130"
          stroke={color}
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
        <path
          d="M150,144 C145,136 136,132 128,134"
          stroke={color}
          strokeWidth="0.7"
          strokeOpacity="0.3"
          fill="none"
        />
        <path
          d="M145,146 C140,140 134,137 126,138"
          stroke={color}
          strokeWidth="0.6"
          strokeOpacity="0.25"
          fill="none"
        />
        {/* Tail feathers */}
        <path
          d="M130,118 C135,110 132,100 125,98 C118,96 115,102 118,108"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M130,118 C132,108 128,98 122,95"
          stroke={color}
          strokeWidth="0.7"
          strokeOpacity="0.3"
          fill="none"
        />
      </g>

      {/* ── Heart shape formed by necks ── */}
      {/* Small decorative heart accent at the meeting point */}
      <path
        d="M112,35 C115,28 120,26 120,32 C120,26 125,28 128,35 C128,42 120,50 120,50 C120,50 112,42 112,35Z"
        stroke={color}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill={color}
        fillOpacity="0.06"
      />

      {/* ── Floral accents between swans ── */}
      {/* Small rose */}
      <g transform="translate(120,80)">
        <path
          d="M0,-6 C2,-7 5,-5 5,-2 C5,1 3,3 0,3 C-3,3 -5,1 -5,-2 C-5,-5 -2,-7 0,-6Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.7"
          fill={DUSTY_ROSE}
          fillOpacity="0.1"
        />
        <path
          d="M0,-2 C1,-4 3,-2 3,0 C2,2 0,2 -1,1 C-2,0 -1,-1 0,-2Z"
          stroke={DUSTY_ROSE}
          strokeWidth="0.5"
          fill="none"
          strokeOpacity="0.6"
        />
        <circle cx="0" cy="0" r="0.7" fill={DUSTY_ROSE} fillOpacity="0.3" />
      </g>

      {/* Leaves flanking the rose */}
      <g transform="translate(110,82) rotate(20)">
        <path
          d="M0,0 C-2,-5 -5,-7 -6,-3 C-7,1 -4,3 0,0Z"
          stroke={SAGE}
          strokeWidth="0.6"
          fill={SAGE}
          fillOpacity="0.1"
        />
      </g>
      <g transform="translate(130,82) rotate(-20)">
        <path
          d="M0,0 C2,-5 5,-7 6,-3 C7,1 4,3 0,0Z"
          stroke={SAGE}
          strokeWidth="0.6"
          fill={SAGE}
          fillOpacity="0.1"
        />
      </g>

      {/* Water ripple lines */}
      <path
        d="M55,155 C70,152 90,158 110,154 C130,150 150,158 170,154 C180,152 185,153 190,155"
        stroke={color}
        strokeWidth="0.5"
        strokeOpacity="0.2"
        fill="none"
      />
      <path
        d="M65,162 C80,159 95,164 115,160 C135,156 150,163 175,160"
        stroke={color}
        strokeWidth="0.4"
        strokeOpacity="0.15"
        fill="none"
      />
      <path
        d="M75,168 C90,166 105,170 120,167 C135,164 150,168 165,166"
        stroke={color}
        strokeWidth="0.3"
        strokeOpacity="0.1"
        fill="none"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   6. BotanicalStem
   A single decorative botanical stem with leaves and a small
   flower bud, for floating decorative use.
   ═══════════════════════════════════════════════════════════════════ */
interface BotanicalStemProps {
  className?: string;
  variant?: 1 | 2 | 3;
}

export function BotanicalStem({ className = "", variant = 1 }: BotanicalStemProps) {
  return (
    <svg
      viewBox="0 0 60 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {variant === 1 && (
        <>
          {/* Long graceful stem */}
          <path
            d="M30,155 C28,130 32,100 28,75 C24,50 30,30 32,15"
            stroke={SAGE}
            strokeWidth="1"
            strokeOpacity="0.5"
            strokeLinecap="round"
          />
          {/* Bud at top */}
          <g transform="translate(32,12)">
            <path
              d="M0,-8 C2,-10 5,-7 4,-3 C3,0 1,2 0,2 C-1,2 -3,0 -4,-3 C-5,-7 -2,-10 0,-8Z"
              stroke={DUSTY_ROSE}
              strokeWidth="0.7"
              fill={DUSTY_ROSE}
              fillOpacity="0.15"
            />
            {/* Sepals */}
            <path
              d="M0,2 C-2,5 -4,4 -3,1"
              stroke={SAGE}
              strokeWidth="0.6"
              fill="none"
              strokeOpacity="0.6"
            />
            <path
              d="M0,2 C2,5 4,4 3,1"
              stroke={SAGE}
              strokeWidth="0.6"
              fill="none"
              strokeOpacity="0.6"
            />
          </g>
          {/* Leaf pair 1 */}
          <g transform="translate(28,50) rotate(-15)">
            <path
              d="M0,0 C-4,-10 -10,-14 -12,-8 C-14,-2 -8,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.1"
            />
            <path d="M-1,0 L-8,-6" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M-4,-3 L-6,0" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.35" />
            <path d="M-6,-5 L-8,-2" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
          </g>
          <g transform="translate(29,52) rotate(10)">
            <path
              d="M0,0 C4,-8 9,-10 10,-5 C11,0 6,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M1,0 L7,-4" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M3,-2 L5,0" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.35" />
          </g>
          {/* Leaf pair 2 */}
          <g transform="translate(30,85) rotate(-20)">
            <path
              d="M0,0 C-3,-8 -8,-10 -10,-5 C-12,0 -6,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M-1,0 L-7,-4" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
          </g>
          <g transform="translate(28,88) rotate(15)">
            <path
              d="M0,0 C3,-7 7,-9 9,-4 C11,1 5,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M1,0 L6,-3" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.35" />
          </g>
          {/* Small single leaf lower */}
          <g transform="translate(29,118) rotate(-10)">
            <path
              d="M0,0 C-2,-6 -5,-7 -7,-3 C-8,1 -4,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.55"
              fill={SAGE}
              fillOpacity="0.07"
            />
          </g>
          {/* Tiny dot berries */}
          <circle cx="24" cy="40" r="0.8" fill={DUSTY_ROSE} fillOpacity="0.25" />
          <circle cx="22" cy="43" r="0.6" fill={DUSTY_ROSE} fillOpacity="0.2" />
        </>
      )}

      {variant === 2 && (
        <>
          {/* Curving stem */}
          <path
            d="M25,155 C22,130 35,105 28,80 C21,55 35,35 30,15"
            stroke={SAGE}
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          {/* Small bloom at top */}
          <g transform="translate(30,12)">
            {/* Outer petals */}
            <path
              d="M0,-7 C3,-8 6,-5 5,-1 C4,2 2,4 0,4 C-2,4 -4,2 -5,-1 C-6,-5 -3,-8 0,-7Z"
              stroke={DUSTY_ROSE}
              strokeWidth="0.7"
              fill={DUSTY_ROSE}
              fillOpacity="0.1"
            />
            <path
              d="M0,-3 C2,-4 3,-2 2,0 C1,1 -1,1 -2,0 C-3,-2 -2,-4 0,-3Z"
              stroke={DUSTY_ROSE}
              strokeWidth="0.5"
              fill="none"
              strokeOpacity="0.6"
            />
            <circle cx="0" cy="-1" r="0.8" fill={DUSTY_ROSE} fillOpacity="0.3" />
          </g>
          {/* Leaves — alternating sides, more organic curve */}
          <g transform="translate(33,40) rotate(25)">
            <path
              d="M0,0 C4,-10 10,-13 12,-7 C14,-1 8,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.1"
            />
            <path d="M1,0 L8,-5" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M4,-3 L6,0" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
          </g>
          <g transform="translate(24,65) rotate(-25)">
            <path
              d="M0,0 C-4,-10 -10,-13 -12,-7 C-14,-1 -8,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.1"
            />
            <path d="M-1,0 L-8,-5" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M-4,-3 L-6,0" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
          </g>
          <g transform="translate(30,90) rotate(18)">
            <path
              d="M0,0 C3,-8 8,-10 9,-5 C10,0 6,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M1,0 L6,-4" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.35" />
          </g>
          <g transform="translate(26,110) rotate(-15)">
            <path
              d="M0,0 C-3,-7 -7,-8 -8,-4 C-9,0 -5,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.07"
            />
          </g>
          {/* Tendril curl */}
          <path
            d="M36,50 C40,46 42,48 40,52 C38,56 34,54 36,50Z"
            stroke={SAGE}
            strokeWidth="0.4"
            strokeOpacity="0.3"
            fill="none"
          />
          {/* Tiny berries */}
          <circle cx="20" cy="58" r="0.9" fill={WARM_BROWN} fillOpacity="0.25" />
          <circle cx="18" cy="61" r="0.7" fill={WARM_BROWN} fillOpacity="0.2" />
          <circle cx="22" cy="62" r="0.6" fill={WARM_BROWN} fillOpacity="0.18" />
        </>
      )}

      {variant === 3 && (
        <>
          {/* Straight-ish stem with gentle bend */}
          <path
            d="M30,155 C30,125 26,100 30,75 C34,50 28,30 30,10"
            stroke={SAGE}
            strokeWidth="0.9"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          {/* Closed bud at top */}
          <g transform="translate(30,8)">
            <path
              d="M0,-5 C1,-7 3,-6 3,-3 C3,0 1,2 0,2"
              stroke={BURGUNDY}
              strokeWidth="0.7"
              strokeOpacity="0.5"
              fill={BURGUNDY}
              fillOpacity="0.08"
            />
            <path
              d="M0,-5 C-1,-7 -3,-6 -3,-3 C-3,0 -1,2 0,2"
              stroke={BURGUNDY}
              strokeWidth="0.7"
              strokeOpacity="0.5"
              fill={BURGUNDY}
              fillOpacity="0.08"
            />
            {/* Sepal wrapping */}
            <path
              d="M-2,1 C-3,4 -2,6 0,5 C2,6 3,4 2,1"
              stroke={SAGE}
              strokeWidth="0.6"
              fill="none"
              strokeOpacity="0.5"
            />
          </g>
          {/* Leaves — narrower, more elegant */}
          <g transform="translate(30,35) rotate(12)">
            <path
              d="M0,0 C3,-12 8,-16 10,-9 C12,-2 6,4 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.1"
            />
            <path d="M1,0 L7,-7" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M3,-4 L5,-1" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
            <path d="M5,-6 L7,-3" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.25" />
          </g>
          <g transform="translate(28,55) rotate(-18)">
            <path
              d="M0,0 C-3,-11 -7,-14 -9,-8 C-11,-2 -5,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.7"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M-1,0 L-6,-6" stroke={SAGE} strokeWidth="0.3" strokeOpacity="0.4" />
            <path d="M-3,-3 L-4,0" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
          </g>
          <g transform="translate(32,80) rotate(15)">
            <path
              d="M0,0 C2,-9 6,-12 8,-6 C10,0 5,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.08"
            />
            <path d="M1,0 L5,-5" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.35" />
          </g>
          <g transform="translate(27,100) rotate(-12)">
            <path
              d="M0,0 C-2,-8 -5,-10 -7,-5 C-9,0 -4,3 0,0Z"
              stroke={SAGE}
              strokeWidth="0.6"
              fill={SAGE}
              fillOpacity="0.07"
            />
            <path d="M-1,0 L-4,-4" stroke={SAGE} strokeWidth="0.25" strokeOpacity="0.3" />
          </g>
          {/* Tiny single leaf near base */}
          <g transform="translate(30,130) rotate(8)">
            <path
              d="M0,0 C2,-5 4,-6 5,-3 C6,0 3,2 0,0Z"
              stroke={SAGE}
              strokeWidth="0.5"
              fill={SAGE}
              fillOpacity="0.06"
            />
          </g>
          {/* Wispy tendril */}
          <path
            d="M26,70 C22,66 20,68 22,72 C24,76 28,74 26,70Z"
            stroke={SAGE}
            strokeWidth="0.4"
            strokeOpacity="0.25"
            fill="none"
          />
        </>
      )}
    </svg>
  );
}
