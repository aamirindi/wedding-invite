"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/lib/wedding-config";
import { DrapedFloralBouquet, ScallopedPlaque } from "@/components/ui/DrapedBouquet";
import MusicPlayer from "@/components/ui/MusicPlayer";
import GoldDivider from "@/components/ui/GoldDivider";

export default function WeddingCover() {
  const { couple, date, venue, quran, invitation } = weddingConfig;

  return (
    <section
      id="cover"
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-between overflow-hidden bg-[#FAF6F0] paper-texture px-4 py-6 sm:py-10 select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #FFFFFF 0%, #FAF5EE 50%, #EFE5D8 100%)",
      }}
    >
      {/* ─── Delicate Ambient Light Rays & Warm Vignette ─── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,248,235,0) 60%, rgba(115,84,71,0.05) 100%)",
        }}
      />

      {/* ─── Top Brand Logo Badge ─── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-30 flex items-center justify-center gap-2.5 pt-2 pb-1"
      >
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shadow-md border border-invite-gold/60 ring-2 ring-invite-gold/20 flex-shrink-0 bg-[#2A0B12]">
          <Image
            src="/logo.png"
            alt="Asifa & Mohsin Wedding Crest"
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-col text-left">
          <span className="font-serif text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-invite-burgundy uppercase">
            Asifa &amp; Mohsin
          </span>
          <span className="font-serif text-[8px] sm:text-[8.5px] tracking-[0.2em] text-invite-gold uppercase font-medium">
            Royal Wedding • 2026
          </span>
        </div>
      </motion.div>

      {/* ─── Center Hero Composition (Scalloped Plaque + Draped Orchids) ─── */}
      <motion.div
        className="relative w-full max-w-[370px] sm:max-w-[430px] my-auto pt-6 pb-2"
        initial={{ opacity: 0, y: 25, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Draped Floral Bouquet (White Orchids & Cascading Tendrils Drooping Over Top-Left) */}
        <div className="absolute -top-12 -left-10 sm:-top-16 sm:-left-12 z-20 pointer-events-none w-48 sm:w-56 h-48 sm:h-56">
          <DrapedFloralBouquet className="w-full h-full" />
        </div>

        {/* Die-Cut Scalloped Stationery Plaque (Matching Reference Video & Image) */}
        <ScallopedPlaque className="w-full">
          {/* ─── Arabic Bismillah Calligraphy ─── */}
          <div className="text-center pt-1 pb-2">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-2xl sm:text-3xl text-invite-burgundy font-bold tracking-wide leading-relaxed drop-shadow-[0_1px_1px_rgba(199,161,106,0.3)] select-all"
            >
              {quran.bismillah.arabic}
            </p>
            <p className="font-serif text-[8px] sm:text-[9px] uppercase tracking-[0.24em] text-invite-gold font-medium mt-0.5">
              {quran.bismillah.translation}
            </p>
          </div>

          <div className="w-20 mx-auto my-2">
            <GoldDivider variant="diamond" />
          </div>

          {/* Invitation Preamble */}
          <div className="my-2">
            <p className="font-serif text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-invite-brown/85 font-medium leading-relaxed">
              {invitation.line1}
            </p>
            <p className="font-serif text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-invite-brown/70 font-normal">
              {invitation.line2}
            </p>
          </div>

          {/* Couple Names & Family Details */}
          <div className="my-2.5">
            {/* Bride */}
            <h1 className="font-script text-5xl sm:text-6xl text-invite-burgundy tracking-wide leading-tight">
              {couple.bride}
            </h1>
            <p className="font-serif text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-invite-brown/70 font-medium">
              DAUGHTER OF
            </p>
            <p className="font-serif text-[10px] sm:text-[11px] text-invite-brown/85 font-semibold mt-0.5">
              {couple.brideFather}
            </p>
            <p className="font-serif text-[10px] sm:text-[11px] text-invite-brown/85 font-semibold">
              and {couple.brideMother}
            </p>

            {/* Elegant Ampersand Divider */}
            <span className="font-script text-3xl sm:text-4xl text-invite-gold my-1 block">
              &amp;
            </span>

            {/* Groom */}
            <h1 className="font-script text-5xl sm:text-6xl text-invite-burgundy tracking-wide leading-tight">
              {couple.groom}
            </h1>
            <p className="font-serif text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-invite-brown/70 font-medium">
              SON OF
            </p>
            <p className="font-serif text-[10px] sm:text-[11px] text-invite-brown/85 font-semibold mt-0.5">
              {couple.groomFather}
            </p>
            <p className="font-serif text-[10px] sm:text-[11px] text-invite-brown/85 font-semibold">
              and {couple.groomMother}
            </p>
          </div>

          {/* Auspicious Occasion Blessing Request */}
          <p className="font-body italic text-[11px] sm:text-xs text-invite-brown/80 max-w-[270px] mx-auto my-2.5 leading-relaxed">
            {invitation.honorRequest}
          </p>

          <div className="w-20 mx-auto my-2">
            <GoldDivider variant="simple" />
          </div>

          {/* Date & Time Triad Banner: FRIDAY | 18 | AT 7.00 PM */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 my-2">
            <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.22em] text-invite-brown/85 font-semibold">
              {date.dayOfWeek}
            </span>
            <span className="w-px h-6 bg-invite-gold/50" />
            <span className="font-serif text-2xl sm:text-3xl font-bold text-invite-burgundy">
              18
            </span>
            <span className="w-px h-6 bg-invite-gold/50" />
            <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.22em] text-invite-brown/85 font-semibold">
              AT {date.timeDisplay}
            </span>
          </div>
          <p className="font-serif text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-invite-gold font-bold">
            DECEMBER 2026
          </p>

          {/* Venue Teaser */}
          <div className="mt-2.5 pt-2 border-t border-invite-gold/25">
            <p className="font-serif text-[9px] uppercase tracking-[0.2em] text-invite-brown/60 font-medium">
              VENUE
            </p>
            <p className="font-serif text-[10.5px] uppercase tracking-[0.16em] text-invite-burgundy font-semibold mt-0.5">
              {venue.name}
            </p>
            <p className="font-serif text-[9px] text-invite-brown/65 tracking-wider">
              {venue.area}, {venue.city}
            </p>
          </div>
        </ScallopedPlaque>
      </motion.div>

      {/* ─── Background Music Sound / Speaker Control ─── */}
      <motion.div
        className="w-full max-w-sm z-10 px-2 mt-2 mb-3"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <MusicPlayer />
      </motion.div>

      {/* ─── Refined Scroll Indicator ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="flex flex-col items-center gap-1.5 z-10 pb-2"
      >
        <span className="font-serif text-[9px] uppercase tracking-[0.28em] text-invite-brown/50">
          Scroll down to continue
        </span>
        <motion.div
          animate={{ y: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-invite-brown/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
