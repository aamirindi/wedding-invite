"use client";

import React from "react";

/**
 * An exquisite white orchid bouquet with cascading hanging greenery sprigs,
 * inspired by the high-end stationery in the reference video (invite.amoreaestudio.com).
 */
export function DrapedFloralBouquet({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{
        filter: "drop-shadow(0 12px 18px rgba(45, 30, 25, 0.22)) drop-shadow(0 3px 6px rgba(0,0,0,0.12))",
      }}
    >
      <defs>
        {/* Soft Orchid Petal Gradients */}
        <linearGradient id="orchidWhite" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F8F6F0" />
          <stop offset="100%" stopColor="#EADECC" />
        </linearGradient>

        <linearGradient id="orchidCenter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD6A8" />
          <stop offset="50%" stopColor="#D9A15F" />
          <stop offset="100%" stopColor="#9E6938" />
        </linearGradient>

        {/* Soft Olive Greenery Gradients */}
        <linearGradient id="stemGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9DA88E" />
          <stop offset="50%" stopColor="#7E8D6E" />
          <stop offset="100%" stopColor="#5B6A4C" />
        </linearGradient>

        <linearGradient id="leafGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B4BF9F" />
          <stop offset="60%" stopColor="#899A77" />
          <stop offset="100%" stopColor="#637252" />
        </linearGradient>
      </defs>

      {/* ─── Hanging Cascading Greenery Tendrils (Drooping Down) ─── */}
      <g opacity="0.95">
        {/* Main hanging vine 1 */}
        <path
          d="M85 90 C 75 130, 60 170, 70 215 C 72 225, 75 235, 73 240"
          stroke="url(#stemGreen)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Drooping eucalyptus leaf nodes */}
        {[
          { x: 82, y: 110, r: 15, scale: 0.9 },
          { x: 74, y: 135, r: -20, scale: 1.1 },
          { x: 67, y: 160, r: 25, scale: 1.0 },
          { x: 63, y: 185, r: -15, scale: 0.85 },
          { x: 69, y: 208, r: 20, scale: 0.7 },
          { x: 72, y: 228, r: -10, scale: 0.55 },
        ].map((node, i) => (
          <g key={`vine1-${i}`} transform={`translate(${node.x},${node.y}) rotate(${node.r}) scale(${node.scale})`}>
            <ellipse cx="0" cy="0" rx="6" ry="12" fill="url(#leafGreen)" opacity="0.9" />
            <path d="M0 -10 L0 10" stroke="#4F5D3E" strokeWidth="0.8" opacity="0.5" />
          </g>
        ))}

        {/* Secondary hanging vine 2 (longer, delicate) */}
        <path
          d="M105 100 C 100 145, 90 180, 95 230"
          stroke="url(#stemGreen)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {[
          { x: 104, y: 120, r: -25, scale: 0.8 },
          { x: 98, y: 145, r: 30, scale: 0.95 },
          { x: 92, y: 172, r: -20, scale: 0.85 },
          { x: 91, y: 198, r: 25, scale: 0.75 },
          { x: 94, y: 220, r: -15, scale: 0.6 },
        ].map((node, i) => (
          <g key={`vine2-${i}`} transform={`translate(${node.x},${node.y}) rotate(${node.r}) scale(${node.scale})`}>
            <ellipse cx="0" cy="0" rx="5" ry="10" fill="url(#leafGreen)" opacity="0.9" />
            <path d="M0 -8 L0 8" stroke="#4F5D3E" strokeWidth="0.7" opacity="0.5" />
          </g>
        ))}
      </g>

      {/* ─── Upper Botanical Leaves / Stems ─── */}
      <g>
        <path
          d="M120 70 C 140 40, 175 25, 210 20"
          stroke="url(#stemGreen)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[
          { x: 145, y: 48, r: 35 },
          { x: 172, y: 35, r: 15 },
          { x: 198, y: 24, r: -10 },
        ].map((leaf, i) => (
          <g key={`upper-${i}`} transform={`translate(${leaf.x},${leaf.y}) rotate(${leaf.r})`}>
            <ellipse cx="0" cy="0" rx="8" ry="18" fill="url(#leafGreen)" opacity="0.9" />
            <path d="M0 -15 L0 15" stroke="#4F5D3E" strokeWidth="0.8" opacity="0.4" />
          </g>
        ))}
      </g>

      {/* ─── Orchid Flower 1 (Upper Right, Blooming) ─── */}
      <g transform="translate(145, 65) rotate(15) scale(0.95)">
        {/* Back Sepals */}
        <path d="M0 -5 C -15 -35, 15 -35, 0 -5 Z" fill="url(#orchidWhite)" />
        <path d="M-5 0 C -38 -15, -35 20, -5 0 Z" fill="url(#orchidWhite)" />
        <path d="M5 0 C 38 -15, 35 20, 5 0 Z" fill="url(#orchidWhite)" />
        {/* Main Petals */}
        <ellipse cx="-18" cy="-8" rx="15" ry="22" transform="rotate(-30 -18 -8)" fill="url(#orchidWhite)" />
        <ellipse cx="18" cy="-8" rx="15" ry="22" transform="rotate(30 18 -8)" fill="url(#orchidWhite)" />
        <path
          d="M-8 8 C -14 26, 14 26, 8 8 C 4 12, -4 12, -8 8 Z"
          fill="url(#orchidWhite)"
        />
        {/* Orchid Lip & Throat */}
        <ellipse cx="0" cy="8" rx="7" ry="9" fill="url(#orchidCenter)" />
        <circle cx="0" cy="3" r="3" fill="#8A4A1C" opacity="0.8" />
        <circle cx="-1.5" cy="7" r="0.8" fill="#581D2B" />
        <circle cx="1.5" cy="7" r="0.8" fill="#581D2B" />
      </g>

      {/* ─── Orchid Flower 2 (Center Hero Bloom, Lush & Prominent) ─── */}
      <g transform="translate(95, 75) scale(1.15)">
        {/* Back Sepals */}
        <path d="M0 -8 C -18 -45, 18 -45, 0 -8 Z" fill="url(#orchidWhite)" />
        <path d="M-6 -2 C -45 -18, -42 22, -6 -2 Z" fill="url(#orchidWhite)" />
        <path d="M6 -2 C 45 -18, 42 22, 6 -2 Z" fill="url(#orchidWhite)" />
        {/* Broad Elegant Petals */}
        <ellipse cx="-22" cy="-10" rx="18" ry="26" transform="rotate(-28 -22 -10)" fill="url(#orchidWhite)" />
        <ellipse cx="22" cy="-10" rx="18" ry="26" transform="rotate(28 22 -10)" fill="url(#orchidWhite)" />
        {/* Lower Labellum Petal */}
        <path
          d="M-10 10 C -18 32, 18 32, 10 10 C 6 15, -6 15, -10 10 Z"
          fill="url(#orchidWhite)"
        />
        {/* Golden Orchid Center */}
        <ellipse cx="0" cy="10" rx="8" ry="11" fill="url(#orchidCenter)" />
        <circle cx="0" cy="4" r="3.5" fill="#8A4A1C" opacity="0.85" />
        <circle cx="-2" cy="9" r="1" fill="#581D2B" />
        <circle cx="2" cy="9" r="1" fill="#581D2B" />
        <circle cx="0" cy="13" r="1.2" fill="#581D2B" />
      </g>

      {/* ─── Small Orchid Bud (Top Left) ─── */}
      <g transform="translate(55, 60) rotate(-40) scale(0.65)">
        <ellipse cx="0" cy="0" rx="9" ry="14" fill="url(#orchidWhite)" />
        <path d="M0 -14 C 4 -5, 4 5, 0 14" stroke="#9DA88E" strokeWidth="1" opacity="0.6" />
        <path d="M0 14 C 2 18, 0 22, -2 25" stroke="url(#stemGreen)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/**
 * An authentic baroque die-cut plaque SVG path.
 * Features beveled decorative indented scalloped corners with a dual silver/gold foil hairline border.
 */
export function ScallopedPlaque({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Background with die-cut scalloped clip path */}
      <div
        className="relative w-full rounded-2xl bg-[#FFFDF9] p-6 sm:p-10 text-center transition-shadow duration-500"
        style={{
          boxShadow:
            "0 20px 45px -10px rgba(70, 50, 45, 0.18), 0 6px 16px -4px rgba(0,0,0,0.06), 0 0 0 1px rgba(210, 190, 170, 0.4)",
          background:
            "linear-gradient(170deg, #FFFFFF 0%, #FDFBF7 45%, #F7F1E7 100%)",
        }}
      >
        {/* Outer Inset Foil Hairline */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-xl"
          style={{
            border: "1.5px solid rgba(199, 161, 106, 0.45)",
          }}
        />

        {/* Inner Subtle Secondary Border with Baroque Corner Notches */}
        <div
          className="pointer-events-none absolute inset-4 sm:inset-5 rounded-lg"
          style={{
            border: "0.8px solid rgba(199, 161, 106, 0.25)",
          }}
        >
          {/* Top-Left Corner Notch */}
          <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-invite-gold/60" />
          {/* Top-Right Corner Notch */}
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-invite-gold/60" />
          {/* Bottom-Left Corner Notch */}
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-invite-gold/60" />
          {/* Bottom-Right Corner Notch */}
          <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-invite-gold/60" />
        </div>

        {/* Content Inside the Plaque */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
