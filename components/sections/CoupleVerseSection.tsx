"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CoupleVerseSection() {
  const { couple, quran } = weddingConfig;

  return (
    <section
      id="couple-verse"
      className="relative min-h-[90vh] py-20 px-4 sm:px-6 bg-[#FAF6F0] paper-texture overflow-hidden flex flex-col items-center justify-center select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #FFFFFF 0%, #FAF5EE 55%, #EFE4D4 100%)",
      }}
    >
      {/* ─── Ambient Glow & Soft Light Accents ─── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, rgba(199, 161, 106, 0.18) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center">
        {/* ─── Section Header ─── */}
        <ScrollReveal>
          <div className="text-center max-w-lg mx-auto mb-10">
            <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.3em] text-invite-brown/70 font-semibold">
              Sacred Union &amp; Divine Blessings
            </span>
            <h2 className="font-script text-4xl sm:text-6xl text-invite-burgundy mt-2">
              Together in Love &amp; Faith
            </h2>
            <div className="w-24 mx-auto mt-3">
              <GoldDivider variant="diamond" />
            </div>
          </div>
        </ScrollReveal>

        {/* ─── Primary Composition: Arched Portrait & Scripture Plaque ─── */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ─── LEFT: Couple Royal Portrait in Ornate Arched Frame ─── */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <ScrollReveal delay={0.15} className="w-full flex justify-center">
              <div className="relative group w-[310px] sm:w-[350px]">
                {/* Outer Ambient Glow */}
                <div
                  className="absolute -inset-2 rounded-t-[120px] rounded-b-2xl opacity-60 blur-md pointer-events-none transition-opacity duration-500 group-hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(199,161,106,0.5) 0%, rgba(88,29,43,0.3) 100%)",
                  }}
                />

                {/* Arched Picture Plaque */}
                <div
                  className="relative rounded-t-[110px] rounded-b-2xl p-2.5 sm:p-3 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EC] to-[#EFE2D2] shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
                  style={{
                    boxShadow:
                      "0 25px 50px -12px rgba(60, 35, 30, 0.28), 0 0 0 1px rgba(199, 161, 106, 0.45)",
                  }}
                >
                  {/* Inner Fine Gold Hairline Trim */}
                  <div className="relative w-full aspect-[9/16] overflow-hidden rounded-t-[100px] rounded-b-xl border border-invite-gold/40">
                    <Image
                      src="/images/wedding_image.jpeg"
                      alt={`${couple.bride} & ${couple.groom} Wedding`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 400px"
                      priority
                    />
                    {/* Subtle Vignette on Image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                    {/* Floating Bottom Badge on Image */}
                    <div className="absolute bottom-4 inset-x-4 text-center pointer-events-none">
                      <p className="font-script text-3xl sm:text-4xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        {couple.bride} &amp; {couple.groom}
                      </p>
                      <p className="font-serif text-[9px] uppercase tracking-[0.24em] text-[#F5D79E] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] mt-0.5">
                        December 18, 2026
                      </p>
                    </div>
                  </div>

                  {/* Corner Filigree Accents */}
                  <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b-2 border-l-2 border-invite-gold/70" />
                  <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-invite-gold/70" />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* ─── RIGHT: Authentic Quranic Verses Plaque ─── */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ScrollReveal delay={0.25}>
              <div
                className="relative rounded-2xl p-6 sm:p-9 bg-white/80 backdrop-blur-sm border border-invite-gold/35 shadow-xl"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(255,255,255,0.92) 0%, rgba(253,250,245,0.96) 100%)",
                  boxShadow:
                    "0 20px 40px -10px rgba(60, 35, 30, 0.12), 0 0 0 1px rgba(199, 161, 106, 0.35)",
                }}
              >
                {/* ─── 1. Featured Quran Verse: "And We Created You in Pairs" (Surah An-Naba 78:8) ─── */}
                <div className="text-center pb-6 border-b border-invite-gold/25">
                  <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-invite-gold/10 border border-invite-gold/30 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-invite-gold" />
                    <span className="font-serif text-[10px] uppercase tracking-[0.22em] text-invite-burgundy font-semibold">
                      {quran.versePairs.reference}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-invite-gold" />
                  </div>

                  {/* Sacred Arabic Text */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-3xl sm:text-4xl md:text-5xl text-invite-burgundy font-bold leading-relaxed tracking-wide my-2 select-all drop-shadow-[0_1px_2px_rgba(199,161,106,0.35)]"
                  >
                    {quran.versePairs.arabic}
                  </p>

                  {/* Transliteration */}
                  <p className="font-serif text-xs italic tracking-widest text-invite-gold-dark mt-1">
                    &ldquo;{quran.versePairs.transliteration}&rdquo;
                  </p>

                  {/* English Translation */}
                  <p className="font-serif text-base sm:text-lg text-invite-brown/90 font-medium mt-2 tracking-wide">
                    &ldquo;{quran.versePairs.translation}&rdquo;
                  </p>
                </div>

                {/* ─── 2. Additional Quran Verse: Surah Ar-Rum (30:21) ─── */}
                <div className="pt-6 text-center">
                  <span className="font-serif text-[9.5px] uppercase tracking-[0.24em] text-invite-gold-dark font-semibold">
                    {quran.verseLove.reference}
                  </span>

                  {/* Arabic Text */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-xl sm:text-2xl text-invite-burgundy/95 font-medium leading-[2.2] my-3 max-w-xl mx-auto select-all"
                  >
                    {quran.verseLove.arabic}
                  </p>

                  {/* English Translation */}
                  <p className="font-body italic text-xs sm:text-sm text-invite-brown/85 leading-relaxed max-w-xl mx-auto mt-2">
                    &ldquo;{quran.verseLove.translation}&rdquo;
                  </p>
                </div>

                {/* ─── 3. Prophetic Sunnah Wedding Blessing Du'a ─── */}
                <div className="mt-6 pt-5 border-t border-invite-gold/25 flex flex-col items-center text-center">
                  <span className="font-serif text-[9px] uppercase tracking-[0.22em] text-invite-brown/60 font-medium">
                    {quran.weddingDua.source}
                  </span>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-lg sm:text-xl text-invite-burgundy font-semibold my-1.5"
                  >
                    {quran.weddingDua.arabic}
                  </p>
                  <p className="font-serif text-[11px] sm:text-xs text-invite-brown/75 italic">
                    &ldquo;{quran.weddingDua.translation}&rdquo;
                  </p>
                </div>

                {/* Inset Corner Notches */}
                <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-invite-gold/40" />
                <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-invite-gold/40" />
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-invite-gold/40" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-invite-gold/40" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
