"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudio } from "@/context/AudioContext";

interface EnvelopeProps {
  onOpen: () => void;
}

/* ─── Ultra-Realistic Leather Pebble & Linen Grain Filter ─────────────────── */
const LEATHER_GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'180\'%3E%3Cfilter id=\'leather\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.72\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'matrix\' values=\'0 0 0 0 0.8  0 0 0 0 0.7  0 0 0 0 0.6  0 0 0 0.9 0\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23leather)\' opacity=\'0.85\'/%3E%3C/svg%3E")';

/* ─── Common Gold Foil Stamp & Emboss Defs ───────────────────────────────── */
function GoldStampDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`goldFoil-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF9E8" stopOpacity="0.95" />
        <stop offset="22%" stopColor="#F5D79E" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#D4A759" stopOpacity="0.85" />
        <stop offset="78%" stopColor="#A6732E" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#5E3812" stopOpacity="0.65" />
      </linearGradient>

      <filter id={`leatherEmboss-${id}`} x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="2.2" stdDeviation="1.6" floodColor="#080103" floodOpacity="0.9" />
        <feDropShadow dx="0" dy="-0.8" stdDeviation="0.6" floodColor="#FFE8B5" floodOpacity="0.45" />
      </filter>
    </defs>
  );
}

/* ─── Left & Right Flaps: Dense Gold Floral Roses Art ────────────────────── */
function GoldSideFlapFloralArt({ flip = false }: { flip?: boolean }) {
  const gradId = flip ? "right" : "left";

  return (
    <svg
      viewBox="0 0 240 840"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        transform: flip ? "scaleX(-1)" : "none",
        transformOrigin: "center center",
      }}
    >
      <GoldStampDefs id={gradId} />

      <g filter={`url(#leatherEmboss-${gradId})`}>
        {/* Botanical Stems */}
        <g stroke={`url(#goldFoil-${gradId})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path
            d="M 15 780 C 45 680, 85 560, 115 480 C 135 430, 155 380, 140 320 C 120 240, 80 160, 30 70"
            strokeWidth="2.2"
          />
          <path d="M 65 640 C 110 610, 155 580, 175 520 C 190 480, 170 430, 135 420" strokeWidth="1.6" />
          <path d="M 125 450 C 175 420, 205 380, 185 320 C 170 280, 130 270, 95 280" strokeWidth="1.5" />
          <path d="M 90 270 C 125 210, 160 170, 145 110 C 135 70, 90 50, 45 40" strokeWidth="1.4" />
          <path d="M 40 740 C 95 720, 140 680, 125 610" strokeWidth="1.3" />
        </g>

        {/* Hero Rose (Mid) */}
        <g transform="translate(130, 420)" fill={`url(#goldFoil-${gradId})`} opacity="0.95">
          <path d="M -30 -15 C -25 -32, 5 -36, 22 -20 C 35 -6, 36 18, 20 30 C 2 40, -22 36, -32 20 C -38 4, -36 -2, -30 -15 Z" fillOpacity="0.25" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.2" />
          <path d="M -22 -12 C -18 -26, 6 -28, 18 -14 C 28 -2, 28 16, 15 24 C 0 32, -18 28, -24 14 Z" fillOpacity="0.45" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -15 -8 C -10 -18, 8 -20, 14 -8 C 20 2, 18 12, 8 18 C -2 22, -14 18, -16 8 Z" fillOpacity="0.75" />
          <path d="M -8 -4 C -5 -11, 5 -12, 8 -4 C 11 2, 8 8, 2 10 C -4 11, -8 8, -8 -4 Z" fill="#4A2508" fillOpacity="0.5" />
          <path d="M -4 -2 C -2 -6, 3 -6, 4 -2 C 5 2, 2 5, -1 5" stroke="#FFF7E6" strokeWidth="1.2" fill="none" />
        </g>

        {/* Hero Rose (Upper) */}
        <g transform="translate(110, 260)" fill={`url(#goldFoil-${gradId})`} opacity="0.92">
          <path d="M -24 -12 C -20 -25, 4 -28, 16 -15 C 26 -4, 26 14, 14 23 C 1 31, -16 28, -23 15 Z" fillOpacity="0.3" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -16 -8 C -12 -18, 4 -20, 12 -9 C 18 1, 16 11, 7 16 C -1 21, -12 18, -15 8 Z" fillOpacity="0.55" />
          <path d="M -8 -4 C -5 -10, 3 -11, 6 -4 C 9 1, 6 6, 1 8 C -3 9, -7 6, -7 -4 Z" fill="#4A2508" fillOpacity="0.5" />
        </g>

        {/* Hero Rose (Lower) */}
        <g transform="translate(115, 580)" fill={`url(#goldFoil-${gradId})`} opacity="0.92">
          <path d="M -24 -12 C -20 -25, 4 -28, 16 -15 C 26 -4, 26 14, 14 23 C 1 31, -16 28, -23 15 Z" fillOpacity="0.3" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -16 -8 C -12 -18, 4 -20, 12 -9 C 18 1, 16 11, 7 16 C -1 21, -12 18, -15 8 Z" fillOpacity="0.55" />
          <path d="M -8 -4 C -5 -10, 3 -11, 6 -4 C 9 1, 6 6, 1 8 C -3 9, -7 6, -7 -4 Z" fill="#4A2508" fillOpacity="0.5" />
        </g>

        {/* Rosebuds */}
        <g transform="translate(60, 110) rotate(-20)" fill={`url(#goldFoil-${gradId})`} opacity="0.9">
          <path d="M 0 0 C -8 -16, 8 -22, 14 -10 C 20 0, 12 14, 2 14 C -6 14, -12 8, 0 0 Z" fillOpacity="0.6" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -4 10 C -10 22, -2 28, 6 22" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.2" fill="none" />
        </g>

        <g transform="translate(40, 720) rotate(25)" fill={`url(#goldFoil-${gradId})`} opacity="0.9">
          <path d="M 0 0 C -8 -16, 8 -22, 14 -10 C 20 0, 12 14, 2 14 C -6 14, -12 8, 0 0 Z" fillOpacity="0.6" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -4 10 C -10 22, -2 28, 6 22" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.2" fill="none" />
        </g>

        {/* Leaves */}
        {[
          { x: 50, y: 55, rot: -40, s: 1.1 },
          { x: 80, y: 90, rot: 30, s: 1.2 },
          { x: 45, y: 150, rot: -30, s: 1.3 },
          { x: 95, y: 170, rot: 45, s: 1.25 },
          { x: 130, y: 210, rot: 15, s: 1.15 },
          { x: 70, y: 230, rot: -50, s: 1.2 },
          { x: 150, y: 310, rot: 40, s: 1.3 },
          { x: 80, y: 340, rot: -35, s: 1.2 },
          { x: 165, y: 380, rot: 25, s: 1.25 },
          { x: 175, y: 460, rot: -20, s: 1.2 },
          { x: 85, y: 470, rot: 50, s: 1.3 },
          { x: 160, y: 530, rot: 35, s: 1.25 },
          { x: 80, y: 540, rot: -45, s: 1.3 },
          { x: 155, y: 620, rot: 40, s: 1.2 },
          { x: 75, y: 650, rot: -25, s: 1.25 },
          { x: 110, y: 690, rot: 30, s: 1.2 },
          { x: 50, y: 770, rot: -35, s: 1.1 },
        ].map((leaf, idx) => (
          <g
            key={idx}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
            fill={`url(#goldFoil-${gradId})`}
            opacity="0.86"
          >
            <path d="M 0 0 C 10 -15, 22 -15, 30 0 C 22 14, 10 14, 0 0 Z" fillOpacity="0.8" />
            <line x1="3" y1="0" x2="26" y2="0" stroke="#522C0E" strokeWidth="0.8" opacity="0.75" />
          </g>
        ))}

        {/* Florets */}
        {[
          { x: 155, y: 250 },
          { x: 185, y: 350 },
          { x: 195, y: 440 },
          { x: 175, y: 570 },
          { x: 125, y: 660 },
          { x: 55, y: 200 },
          { x: 35, y: 630 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.x}, ${f.y})`} fill={`url(#goldFoil-${gradId})`} opacity="0.9">
            <circle cx="-4" cy="0" r="3" fillOpacity="0.7" />
            <circle cx="4" cy="0" r="3" fillOpacity="0.7" />
            <circle cx="0" cy="-4" r="3" fillOpacity="0.7" />
            <circle cx="0" cy="4" r="3" fillOpacity="0.7" />
            <circle cx="0" cy="0" r="2" fill="#FFEBBF" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ─── Top Flap: Dense Gold Floral Roses Art ───────────────────────────────── */
function GoldTopFlapFloralArt() {
  const gradId = "top";

  return (
    <svg
      viewBox="0 0 460 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <GoldStampDefs id={gradId} />

      <g filter={`url(#leatherEmboss-${gradId})`}>
        {/* Curving Vines Spanning the Top Triangle */}
        <g stroke={`url(#goldFoil-${gradId})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Main arching garland from left to apex */}
          <path d="M 30 30 C 80 70, 140 120, 180 200 C 205 250, 215 320, 225 380" strokeWidth="2" />
          {/* Main arching garland from right to apex */}
          <path d="M 430 30 C 380 70, 320 120, 280 200 C 255 250, 245 320, 235 380" strokeWidth="2" />
          {/* Upper horizontal connecting branch */}
          <path d="M 90 50 C 160 90, 230 100, 300 80 C 340 70, 380 50, 400 40" strokeWidth="1.6" />
          {/* Branch trailing into mid-center */}
          <path d="M 140 130 C 180 180, 230 190, 280 160" strokeWidth="1.4" />
          <path d="M 190 220 C 215 260, 245 260, 270 220" strokeWidth="1.3" />
        </g>

        {/* ── Top-Left Garden Rose ── */}
        <g transform="translate(135, 110)" fill={`url(#goldFoil-${gradId})`} opacity="0.95">
          <path d="M -26 -14 C -22 -28, 6 -30, 20 -16 C 30 -4, 30 15, 16 26 C 2 34, -18 30, -26 16 Z" fillOpacity="0.28" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -18 -10 C -14 -20, 4 -22, 14 -10 C 20 0, 18 12, 10 18 C 0 24, -12 20, -16 10 Z" fillOpacity="0.55" />
          <path d="M -9 -5 C -6 -12, 4 -12, 7 -5 C 10 1, 7 7, 2 9 C -3 10, -7 7, -7 -5 Z" fill="#4A2508" fillOpacity="0.5" />
          <path d="M -4 -2 C -2 -6, 3 -6, 4 -2" stroke="#FFF7E6" strokeWidth="1.1" fill="none" />
        </g>

        {/* ── Top-Right Garden Rose (Mirrored) ── */}
        <g transform="translate(325, 110)" fill={`url(#goldFoil-${gradId})`} opacity="0.95">
          <path d="M -26 -14 C -22 -28, 6 -30, 20 -16 C 30 -4, 30 15, 16 26 C 2 34, -18 30, -26 16 Z" fillOpacity="0.28" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -18 -10 C -14 -20, 4 -22, 14 -10 C 20 0, 18 12, 10 18 C 0 24, -12 20, -16 10 Z" fillOpacity="0.55" />
          <path d="M -9 -5 C -6 -12, 4 -12, 7 -5 C 10 1, 7 7, 2 9 C -3 10, -7 7, -7 -5 Z" fill="#4A2508" fillOpacity="0.5" />
          <path d="M -4 -2 C -2 -6, 3 -6, 4 -2" stroke="#FFF7E6" strokeWidth="1.1" fill="none" />
        </g>

        {/* ── Central Delicate Rose (Leading down toward Seal) ── */}
        <g transform="translate(230, 250)" fill={`url(#goldFoil-${gradId})`} opacity="0.92">
          <path d="M -20 -10 C -16 -22, 4 -24, 14 -12 C 22 -2, 22 12, 12 20 C 1 26, -14 24, -20 12 Z" fillOpacity="0.32" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" />
          <path d="M -12 -6 C -8 -14, 4 -16, 10 -7 C 14 1, 12 9, 6 13 C 0 17, -8 15, -11 8 Z" fillOpacity="0.6" />
          <path d="M -6 -3 C -4 -8, 2 -8, 5 -3 C 7 1, 5 5, 1 6 C -2 7, -5 5, -5 -3 Z" fill="#4A2508" fillOpacity="0.5" />
        </g>

        {/* ── Rosebuds (Flanking Upper Corners) ── */}
        <g transform="translate(60, 45) rotate(25)" fill={`url(#goldFoil-${gradId})`} opacity="0.88">
          <path d="M 0 0 C -7 -14, 7 -18, 12 -8 C 17 0, 10 12, 2 12 Z" fillOpacity="0.65" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -3 8 C -8 18, -1 24, 5 18" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" fill="none" />
        </g>
        <g transform="translate(400, 45) rotate(-25)" fill={`url(#goldFoil-${gradId})`} opacity="0.88">
          <path d="M 0 0 C -7 -14, 7 -18, 12 -8 C 17 0, 10 12, 2 12 Z" fillOpacity="0.65" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -3 8 C -8 18, -1 24, 5 18" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" fill="none" />
        </g>

        {/* ── Leaves along the Top Flap ── */}
        {[
          { x: 80, y: 60, rot: 15, s: 1.2 },
          { x: 110, y: 75, rot: -30, s: 1.15 },
          { x: 175, y: 115, rot: 40, s: 1.2 },
          { x: 155, y: 170, rot: -20, s: 1.25 },
          { x: 195, y: 220, rot: 35, s: 1.2 },
          { x: 215, y: 290, rot: -15, s: 1.1 },
          { x: 220, y: 345, rot: 25, s: 1 },
          // Right side mirrored
          { x: 380, y: 60, rot: -15, s: 1.2 },
          { x: 350, y: 75, rot: 30, s: 1.15 },
          { x: 285, y: 115, rot: -40, s: 1.2 },
          { x: 305, y: 170, rot: 20, s: 1.25 },
          { x: 265, y: 220, rot: -35, s: 1.2 },
          { x: 245, y: 290, rot: 15, s: 1.1 },
          { x: 240, y: 345, rot: -25, s: 1 },
        ].map((leaf, idx) => (
          <g
            key={idx}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
            fill={`url(#goldFoil-${gradId})`}
            opacity="0.84"
          >
            <path d="M 0 0 C 8 -13, 18 -13, 25 0 C 18 12, 8 12, 0 0 Z" fillOpacity="0.8" />
            <line x1="2" y1="0" x2="22" y2="0" stroke="#522C0E" strokeWidth="0.7" opacity="0.75" />
          </g>
        ))}

        {/* Florets */}
        {[
          { x: 95, y: 40 },
          { x: 180, y: 80 },
          { x: 280, y: 80 },
          { x: 365, y: 40 },
          { x: 205, y: 170 },
          { x: 255, y: 170 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.x}, ${f.y})`} fill={`url(#goldFoil-${gradId})`} opacity="0.9">
            <circle cx="-3" cy="0" r="2.5" fillOpacity="0.7" />
            <circle cx="3" cy="0" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="-3" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="3" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="0" r="1.8" fill="#FFEBBF" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ─── Bottom Flap: Dense Gold Floral Roses Art ────────────────────────────── */
function GoldBottomFlapFloralArt() {
  const gradId = "bottom";

  return (
    <svg
      viewBox="0 0 460 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        transform: "scaleY(-1)",
        transformOrigin: "center center",
      }}
    >
      <GoldStampDefs id={gradId} />

      <g filter={`url(#leatherEmboss-${gradId})`}>
        {/* Curving Vines Spanning the Bottom Triangle */}
        <g stroke={`url(#goldFoil-${gradId})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 30 30 C 80 70, 140 120, 180 200 C 205 250, 215 320, 225 380" strokeWidth="2" />
          <path d="M 430 30 C 380 70, 320 120, 280 200 C 255 250, 245 320, 235 380" strokeWidth="2" />
          <path d="M 90 50 C 160 90, 230 100, 300 80 C 340 70, 380 50, 400 40" strokeWidth="1.6" />
          <path d="M 140 130 C 180 180, 230 190, 280 160" strokeWidth="1.4" />
          <path d="M 190 220 C 215 260, 245 260, 270 220" strokeWidth="1.3" />
        </g>

        {/* ── Bottom-Left Garden Rose ── */}
        <g transform="translate(135, 110)" fill={`url(#goldFoil-${gradId})`} opacity="0.95">
          <path d="M -26 -14 C -22 -28, 6 -30, 20 -16 C 30 -4, 30 15, 16 26 C 2 34, -18 30, -26 16 Z" fillOpacity="0.28" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -18 -10 C -14 -20, 4 -22, 14 -10 C 20 0, 18 12, 10 18 C 0 24, -12 20, -16 10 Z" fillOpacity="0.55" />
          <path d="M -9 -5 C -6 -12, 4 -12, 7 -5 C 10 1, 7 7, 2 9 C -3 10, -7 7, -7 -5 Z" fill="#4A2508" fillOpacity="0.5" />
          <path d="M -4 -2 C -2 -6, 3 -6, 4 -2" stroke="#FFF7E6" strokeWidth="1.1" fill="none" />
        </g>

        {/* ── Bottom-Right Garden Rose (Mirrored) ── */}
        <g transform="translate(325, 110)" fill={`url(#goldFoil-${gradId})`} opacity="0.95">
          <path d="M -26 -14 C -22 -28, 6 -30, 20 -16 C 30 -4, 30 15, 16 26 C 2 34, -18 30, -26 16 Z" fillOpacity="0.28" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1.1" />
          <path d="M -18 -10 C -14 -20, 4 -22, 14 -10 C 20 0, 18 12, 10 18 C 0 24, -12 20, -16 10 Z" fillOpacity="0.55" />
          <path d="M -9 -5 C -6 -12, 4 -12, 7 -5 C 10 1, 7 7, 2 9 C -3 10, -7 7, -7 -5 Z" fill="#4A2508" fillOpacity="0.5" />
          <path d="M -4 -2 C -2 -6, 3 -6, 4 -2" stroke="#FFF7E6" strokeWidth="1.1" fill="none" />
        </g>

        {/* ── Central Delicate Rose (Leading up toward Seal) ── */}
        <g transform="translate(230, 250)" fill={`url(#goldFoil-${gradId})`} opacity="0.92">
          <path d="M -20 -10 C -16 -22, 4 -24, 14 -12 C 22 -2, 22 12, 12 20 C 1 26, -14 24, -20 12 Z" fillOpacity="0.32" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" />
          <path d="M -12 -6 C -8 -14, 4 -16, 10 -7 C 14 1, 12 9, 6 13 C 0 17, -8 15, -11 8 Z" fillOpacity="0.6" />
          <path d="M -6 -3 C -4 -8, 2 -8, 5 -3 C 7 1, 5 5, 1 6 C -2 7, -5 5, -5 -3 Z" fill="#4A2508" fillOpacity="0.5" />
        </g>

        {/* ── Rosebuds (Flanking Corners) ── */}
        <g transform="translate(60, 45) rotate(25)" fill={`url(#goldFoil-${gradId})`} opacity="0.88">
          <path d="M 0 0 C -7 -14, 7 -18, 12 -8 C 17 0, 10 12, 2 12 Z" fillOpacity="0.65" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -3 8 C -8 18, -1 24, 5 18" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" fill="none" />
        </g>
        <g transform="translate(400, 45) rotate(-25)" fill={`url(#goldFoil-${gradId})`} opacity="0.88">
          <path d="M 0 0 C -7 -14, 7 -18, 12 -8 C 17 0, 10 12, 2 12 Z" fillOpacity="0.65" stroke={`url(#goldFoil-${gradId})`} strokeWidth="0.8" />
          <path d="M -3 8 C -8 18, -1 24, 5 18" stroke={`url(#goldFoil-${gradId})`} strokeWidth="1" fill="none" />
        </g>

        {/* ── Leaves along Bottom Flap ── */}
        {[
          { x: 80, y: 60, rot: 15, s: 1.2 },
          { x: 110, y: 75, rot: -30, s: 1.15 },
          { x: 175, y: 115, rot: 40, s: 1.2 },
          { x: 155, y: 170, rot: -20, s: 1.25 },
          { x: 195, y: 220, rot: 35, s: 1.2 },
          { x: 215, y: 290, rot: -15, s: 1.1 },
          { x: 220, y: 345, rot: 25, s: 1 },
          // Right side mirrored
          { x: 380, y: 60, rot: -15, s: 1.2 },
          { x: 350, y: 75, rot: 30, s: 1.15 },
          { x: 285, y: 115, rot: -40, s: 1.2 },
          { x: 305, y: 170, rot: 20, s: 1.25 },
          { x: 265, y: 220, rot: -35, s: 1.2 },
          { x: 245, y: 290, rot: 15, s: 1.1 },
          { x: 240, y: 345, rot: -25, s: 1 },
        ].map((leaf, idx) => (
          <g
            key={idx}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
            fill={`url(#goldFoil-${gradId})`}
            opacity="0.84"
          >
            <path d="M 0 0 C 8 -13, 18 -13, 25 0 C 18 12, 8 12, 0 0 Z" fillOpacity="0.8" />
            <line x1="2" y1="0" x2="22" y2="0" stroke="#522C0E" strokeWidth="0.7" opacity="0.75" />
          </g>
        ))}

        {/* Florets */}
        {[
          { x: 95, y: 40 },
          { x: 180, y: 80 },
          { x: 280, y: 80 },
          { x: 365, y: 40 },
          { x: 205, y: 170 },
          { x: 255, y: 170 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.x}, ${f.y})`} fill={`url(#goldFoil-${gradId})`} opacity="0.9">
            <circle cx="-3" cy="0" r="2.5" fillOpacity="0.7" />
            <circle cx="3" cy="0" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="-3" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="3" r="2.5" fillOpacity="0.7" />
            <circle cx="0" cy="0" r="1.8" fill="#FFEBBF" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ─── Wax Seal Component (Exact Amorea / Video Replica) ───────────────────── */
function WaxSeal() {
  return (
    <div className="relative group cursor-pointer">
      {/* Outer ambient pulsing glow */}
      <motion.div
        className="absolute -inset-5 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(240, 205, 140, 0.6) 0%, rgba(200, 150, 80, 0) 70%)",
        }}
        animate={{ scale: [1, 1.22, 1], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        viewBox="0 0 140 140"
        className="w-26 h-26 sm:w-30 sm:h-30 overflow-visible filter transition-transform duration-300 group-hover:scale-105"
        style={{
          filter:
            "drop-shadow(0 14px 22px rgba(20, 3, 6, 0.7)) drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
        }}
      >
        <defs>
          <filter id="sealWobble" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="14" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.5" />
          </filter>

          {/* Luxury Champagne Pearl Wax Body Gradient */}
          <radialGradient id="waxBody" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFF9EE" />
            <stop offset="28%" stopColor="#EED8B6" />
            <stop offset="68%" stopColor="#C99E66" />
            <stop offset="100%" stopColor="#8A5826" />
          </radialGradient>

          <linearGradient id="innerRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#6B4117" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Hand-poured wax outline with organic contour */}
        <g filter="url(#sealWobble)">
          <circle cx="70" cy="70" r="58" fill="url(#waxBody)" />
        </g>

        {/* Inner concentric pressed seal border */}
        <circle cx="70" cy="70" r="48" fill="none" stroke="url(#innerRim)" strokeWidth="1.8" strokeOpacity="0.75" />
        <circle cx="70" cy="70" r="45" fill="none" stroke="#5C3614" strokeWidth="0.8" strokeOpacity="0.4" />

        {/* Embossed Monogram */}
        <g style={{ filter: "drop-shadow(0 1px 1px rgba(255,255,255,0.45))" }}>
          <text
            x="70"
            y="74"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="var(--font-script)"
            fontSize="32"
            fontWeight="bold"
            fill="#5E3816"
            style={{
              textShadow: "0 -1px 1px rgba(0,0,0,0.35)",
            }}
          >
            A &amp; M
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════ */
/*  MAIN FULLSCREEN LEATHER-PRINTED ENVELOPE (Page 1)                          */
/* ═══════════════════════════════════════════════════════════════════════════ */
export default function Envelope({ onOpen }: EnvelopeProps) {
  const [phase, setPhase] = useState<"sealed" | "opening" | "revealed">("sealed");
  const { playAudio } = useAudio();

  const handleOpen = useCallback(() => {
    if (phase !== "sealed") return;

    // Immediately trigger audio playback on user gesture
    playAudio();

    setPhase("opening");

    // After opening animation, transition smoothly to Page 2
    setTimeout(() => {
      setPhase("revealed");
      onOpen();
    }, 1450);
  }, [phase, onOpen, playAudio]);

  const isOpening = phase === "opening" || phase === "revealed";

  return (
    <div
      onClick={handleOpen}
      className="relative w-full h-full min-h-[100dvh] flex items-center justify-center overflow-hidden select-none cursor-pointer bg-[#0D0204]"
      style={{
        perspective: "1400px",
      }}
    >
      {/* ─── Envelope Device Container (Full Screen on Mobile, Centered on Desktop) ─── */}
      <div
        className="relative w-full max-w-[460px] h-full min-h-[100dvh] overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]"
        style={{
          /* Deep rich burgundy leather base with realistic radial sheen */
          background: "radial-gradient(ellipse at 50% 48%, #4A131F 0%, #300912 50%, #1A0307 85%, #0F0103 100%)",
        }}
      >
        {/* Authentic tactile leather pebble grain texture running through entire envelope */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: LEATHER_GRAIN }}
        />

        {/* Ambient lighting highlight: Soft reflection across the leather surface */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,245,230,0.35) 0%, rgba(255,220,180,0.08) 45%, transparent 70%)",
          }}
        />

        {/* ─── 1. Left Flap: Leather Printed with Dense Gold Floral Roses ─── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: "polygon(0% 0%, 50% 50%, 0% 100%)",
            background: "linear-gradient(135deg, #3E0E17 0%, #29080E 55%, #180307 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{ backgroundImage: LEATHER_GRAIN }}
          />
          <div className="absolute inset-0 opacity-90">
            <GoldSideFlapFloralArt />
          </div>
        </div>

        {/* ─── 2. Right Flap: Leather Printed with Dense Gold Floral Roses (Mirrored) ─── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: "polygon(100% 0%, 50% 50%, 100% 100%)",
            background: "linear-gradient(225deg, #3E0E17 0%, #29080E 55%, #180307 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{ backgroundImage: LEATHER_GRAIN }}
          />
          <div className="absolute inset-0 opacity-90">
            <GoldSideFlapFloralArt flip />
          </div>
        </div>

        {/* ─── 3. Bottom Flap: Leather Printed with Dense Gold Floral Roses ─── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: "polygon(0% 100%, 100% 100%, 50% 50%)",
            background: "linear-gradient(0deg, #26060D 0%, #350A13 65%, #46121C 100%)",
            filter: "drop-shadow(0 -5px 14px rgba(0,0,0,0.65))",
          }}
        >
          <div
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{ backgroundImage: LEATHER_GRAIN }}
          />
          {/* Dense gold roses and foliage printed directly onto bottom leather flap */}
          <div className="absolute inset-0 opacity-90">
            <GoldBottomFlapFloralArt />
          </div>
        </div>

        {/* ─── Double Gold Stitched Seam Outlines (Hot-Foil Pressed Leather Edge) ─── */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        >
          <defs>
            <linearGradient id="goldSeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF9E8" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#E2B774" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#B37E3A" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#6E4417" stopOpacity="0.65" />
            </linearGradient>
            <filter id="seamShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1.2" stdDeviation="0.8" floodColor="#080103" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Primary Crisp Gold Lining */}
          <g filter="url(#seamShadow)" stroke="url(#goldSeamGrad)" strokeWidth="0.5" vectorEffect="non-scaling-stroke">
            <line x1="0" y1="0" x2="50" y2="50" />
            <line x1="100" y1="0" x2="50" y2="50" />
            <line x1="0" y1="100" x2="50" y2="50" />
            <line x1="100" y1="100" x2="50" y2="50" />
          </g>

          {/* Parallel Inset Leather Artisan Stitch Lining */}
          <g stroke="url(#goldSeamGrad)" strokeWidth="0.3" strokeDasharray="3 2" opacity="0.65" vectorEffect="non-scaling-stroke">
            <line x1="1.5" y1="0" x2="49" y2="48" />
            <line x1="98.5" y1="0" x2="51" y2="48" />
            <line x1="1.5" y1="100" x2="49" y2="52" />
            <line x1="98.5" y1="100" x2="51" y2="52" />
          </g>
        </svg>

        {/* ─── 4. Top Flap: Leather Printed with Dense Gold Floral Roses (Folds in 3D) ─── */}
        <motion.div
          className="absolute inset-0 origin-top pointer-events-none"
          style={{
            zIndex: isOpening ? 5 : 20,
            transformStyle: "preserve-3d",
          }}
          initial={{ rotateX: 0 }}
          animate={
            isOpening
              ? {
                  rotateX: -180,
                  transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                }
              : { rotateX: 0 }
          }
        >
          {/* Top flap front face */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 50% 50%)",
              background: "linear-gradient(180deg, #48121D 0%, #350A13 65%, #22050A 100%)",
              filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.65))",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="absolute inset-0 opacity-35 mix-blend-overlay"
              style={{ backgroundImage: LEATHER_GRAIN }}
            />

            {/* Dense gold roses and foliage printed directly onto top leather flap */}
            <div className="absolute inset-0 opacity-90">
              <GoldTopFlapFloralArt />
            </div>

            {/* Gold edge trims along triangular flap */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <line x1="0" y1="0" x2="50" y2="50" stroke="url(#goldSeamGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
              <line x1="100" y1="0" x2="50" y2="50" stroke="url(#goldSeamGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          {/* Top flap interior leather backing (visible once opened) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 50% 50%)",
              background: "linear-gradient(0deg, #20040A 0%, #140206 100%)",
              transform: "rotateY(180deg) rotateZ(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="absolute inset-0 opacity-25 mix-blend-overlay"
              style={{ backgroundImage: LEATHER_GRAIN }}
            />
          </div>
        </motion.div>

        {/* ─── Radiant Shaft of Golden Light (Bursts from Center upon Opening) ─── */}
        <AnimatePresence>
          {isOpening && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-25 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: [0, 1, 1],
                scale: [0.3, 1.4, 2.6],
              }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(255, 245, 210, 1) 0%, rgba(230, 185, 110, 0.88) 35%, rgba(180, 120, 50, 0.3) 65%, transparent 80%)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── 5. Golden Wax Seal in the Exact Center ─── */}
        <AnimatePresence>
          {!isOpening && (
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 1.25,
                opacity: 0,
                transition: { duration: 0.35 },
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
            >
              <WaxSeal />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── Interactive Prompt Below Wax Seal ─── */}
        <AnimatePresence>
          {!isOpening && (
            <motion.div
              className="absolute bottom-12 inset-x-0 flex flex-col items-center pointer-events-none z-30 px-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <motion.p
                className="font-serif text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#EED8B6]/85 font-medium text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                ✦ Tap the seal to open ✦
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── Warm Luminous Transition Overlay to Page 2 ─── */}
        <AnimatePresence>
          {phase === "opening" && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-50 bg-[#FAF6F0]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.75, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
