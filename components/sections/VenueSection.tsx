"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Compass,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PanoramaViewer from "@/components/ui/PanoramaViewer";

export default function VenueSection() {
  const { venue } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const activePhoto = venue.photos[activeIndex];

  const nextPhoto = () => {
    setActiveIndex((prev) => (prev + 1) % venue.photos.length);
  };

  const prevPhoto = () => {
    setActiveIndex((prev) => (prev - 1 + venue.photos.length) % venue.photos.length);
  };

  // Close full screen on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullScreen(false);
      }
    };
    if (isFullScreen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullScreen]);

  return (
    <section id="venue" className="bg-invite-burgundy text-invite-ivory px-4 sm:px-6 py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-4xl text-center">
        {/* ─── Header ─── */}
        <ScrollReveal>
          <span className="font-serif text-[11px] sm:text-xs uppercase tracking-[0.3em] text-invite-gold/90 font-medium">
            The Wedding Location
          </span>
          <h2 className="mt-2 font-script text-4xl sm:text-5xl md:text-6xl text-invite-gold">
            {venue.name}
          </h2>
          <div className="mx-auto mt-2 flex flex-col items-center justify-center text-invite-ivory/80 max-w-lg">
            <div className="flex items-center gap-1.5 text-invite-gold">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="font-serif text-xs sm:text-sm tracking-wider font-semibold">
                {venue.subBuilding}
              </span>
            </div>
            <p className="mt-1 font-serif text-xs tracking-wider text-invite-ivory/70">
              {venue.landmark}
            </p>
            <p className="mt-0.5 font-serif text-xs tracking-wider text-invite-ivory/60">
              {venue.area}, {venue.city}, {venue.state} — {venue.zip}
            </p>
          </div>
          <div className="mx-auto mt-4 w-44">
            <GoldDivider />
          </div>
        </ScrollReveal>

        {/* ─── Active View Title Above Preview Image ─── */}
        <ScrollReveal delay={0.15}>
          <div className="mt-8 mb-3 text-center">
            <h3 className="font-script text-3xl sm:text-4xl md:text-5xl text-invite-gold tracking-wide">
              {activePhoto.title}
            </h3>
          </div>
        </ScrollReveal>

        {/* ─── Main Gallery Showcase Viewport ─── */}
        <ScrollReveal delay={0.25}>
          <div className="relative mx-auto w-full max-w-3xl rounded-2xl overflow-hidden border border-invite-gold/40 shadow-2xl bg-[#1A0408]">
            {/* Viewport Aspect Frame */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden select-none bg-black/40">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  {activePhoto.is360 ? (
                    /* ─── In-Website Real 360 Degree Panorama WebGL Viewer ─── */
                    <PanoramaViewer
                      imageSrc={activePhoto.src}
                      className="w-full h-full"
                    />
                  ) : (
                    /* ─── High-Definition Still Photo (Stage & Banquet Seating) ─── */
                    <div className="relative w-full h-full group">
                      <Image
                        src={activePhoto.src}
                        alt={activePhoto.title}
                        fill
                        priority
                        className="object-cover transition-transform duration-700 group-hover:scale-103"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                    </div>
                  )}

                  {/* Corner Gold Filigree Accents */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-invite-gold/70 pointer-events-none z-10" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-invite-gold/70 pointer-events-none z-10" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-invite-gold/70 pointer-events-none z-10" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-invite-gold/70 pointer-events-none z-10" />

                  {/* Full Screen Icon Only (No Text) */}
                  <button
                    type="button"
                    onClick={() => setIsFullScreen(true)}
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-invite-gold text-invite-ivory hover:text-invite-chocolate border border-invite-gold/50 hover:border-invite-gold flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer backdrop-blur-md"
                    title="Full screen view"
                    aria-label="Full screen view"
                  >
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next Navigation Arrows */}
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-invite-gold text-white hover:text-invite-chocolate border border-white/20 hover:border-invite-gold flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm shadow-md"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-invite-gold text-white hover:text-invite-chocolate border border-white/20 hover:border-invite-gold flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm shadow-md"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* ─── Mini Thumbnails Bar ─── */}
        <ScrollReveal delay={0.35}>
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-xl mx-auto">
            {venue.photos.map((photo, i) => {
              const isSelected = i === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`group relative rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-invite-gold ring-2 ring-invite-gold/60 scale-102 shadow-lg"
                      : "border-white/20 opacity-60 hover:opacity-100 hover:border-invite-gold/60"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                    {photo.is360 && (
                      <div className="absolute bottom-1.5 left-1.5 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-serif text-invite-gold uppercase tracking-wider flex items-center gap-1">
                        <Compass className="w-2.5 h-2.5" />
                        <span>360°</span>
                      </div>
                    )}
                  </div>
                  <div className="bg-[#1A0408] py-1.5 px-2 text-center">
                    <p className="font-serif text-[10px] sm:text-[11px] truncate text-invite-ivory">
                      {photo.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ─── Direct Google Maps Navigation Button ─── */}
        <ScrollReveal delay={0.45}>
          <div className="mt-10">
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-invite-gold bg-invite-gold/10 hover:bg-invite-gold text-invite-gold hover:text-invite-chocolate px-8 py-3.5 font-serif text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold transition-all duration-300 rounded-sm shadow-md cursor-pointer hover:shadow-[0_8px_24px_rgba(199,161,106,0.35)]"
            >
              <MapPin className="w-4 h-4" />
              <span>Get Directions to Venue</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  FULL-SCREEN IMMERSIVE LIGHTBOX MODAL                         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-2 sm:p-6 backdrop-blur-md"
          >
            {/* Top Bar with Title & Close Button */}
            <div className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between z-50">
              <div className="flex items-center gap-3">
                {activePhoto.is360 ? (
                  <span className="flex items-center gap-1.5 bg-invite-gold/20 border border-invite-gold/40 px-3 py-1 rounded-full text-invite-gold text-xs font-serif uppercase tracking-widest">
                    <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} />
                    <span>360° Panorama</span>
                  </span>
                ) : (
                  <span className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-invite-ivory text-xs font-serif uppercase tracking-widest">
                    Photo View
                  </span>
                )}
                <h4 className="hidden sm:block font-script text-2xl text-invite-gold">
                  {activePhoto.title}
                </h4>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsFullScreen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-invite-gold text-white hover:text-invite-chocolate border border-white/20 hover:border-invite-gold flex items-center justify-center transition-all cursor-pointer shadow-lg"
                title="Close Full Screen (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Container */}
            <div className="relative w-full h-[85vh] sm:h-[88vh] rounded-2xl overflow-hidden border border-invite-gold/30 bg-[#0F0204]">
              {activePhoto.is360 ? (
                /* Fullscreen 360 WebGL Panorama */
                <PanoramaViewer
                  imageSrc={activePhoto.src}
                  className="w-full h-full"
                  isFullScreen
                />
              ) : (
                /* Fullscreen Still Photo */
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    fill
                    className="object-contain"
                    priority
                    sizes="100vw"
                  />
                </div>
              )}

              {/* In-Modal Prev / Next Buttons */}
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-black/60 hover:bg-invite-gold text-white hover:text-invite-chocolate border border-white/20 hover:border-invite-gold flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm shadow-xl"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-black/60 hover:bg-invite-gold text-white hover:text-invite-chocolate border border-white/20 hover:border-invite-gold flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm shadow-xl"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption in Fullscreen */}
            <div className="mt-3 text-center">
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-invite-ivory/70">
                {activePhoto.title} — <span className="font-body italic lowercase">{activePhoto.subtitle}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
