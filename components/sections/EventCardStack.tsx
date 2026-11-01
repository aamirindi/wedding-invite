"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronLeft, ChevronRight, Sparkles, MapPin } from "lucide-react";
import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";

interface EventCardItem {
  id: string;
  title: string;
  subtitle: string;
  time?: string;
  showTime: boolean;
  tag: string;
  order: string;
  arabicPhrase?: string;
}

const eventCards: EventCardItem[] = [
  {
    id: "ceremony",
    title: "Wedding Ceremony",
    subtitle: "Solemn Nikah ceremony, exchange of vows & heartfelt blessings",
    time: "7:00 PM",
    showTime: true,
    tag: "WEDDING CEREMONY",
    order: "01",
    arabicPhrase: "عَقْدُ النِّكَاح",
  },
  {
    id: "dinner",
    title: "Dinner",
    subtitle: "A lavish royal feast of fine dining and heartfelt moments with family & friends",
    showTime: false,
    tag: "DINNER",
    order: "02",
    arabicPhrase: "وَلِيمَة",
  },
  {
    id: "celebration",
    title: "Celebration",
    subtitle: "Joyful congratulations, treasured blessings, and photography together",
    showTime: false,
    tag: "CELEBRATION",
    order: "03",
    arabicPhrase: "فَرْحَة وَتَهَانِي",
  },
];

export default function EventCardStack() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % eventCards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + eventCards.length) % eventCards.length);
  };

  const current = eventCards[currentIndex];

  return (
    <section id="events" className="py-16 px-4 bg-[#FBF7F0] paper-texture flex flex-col items-center">
      {/* Section Header */}
      <div className="text-center max-w-sm mx-auto mb-8">
        <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.28em] text-invite-brown/70 font-medium">
          Schedule of the Day
        </span>
        <h2 className="font-script text-4xl sm:text-5xl text-invite-burgundy mt-1">
          Our Wedding
        </h2>
        <div className="w-16 mx-auto mt-2">
          <GoldDivider variant="simple" />
        </div>
      </div>

      {/* ─── Interactive Card Stack (Physical Depth & Smooth Carousel) ─── */}
      <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[390px] flex items-center justify-center">
        {/* Decorative Background Stacked Cards (showing physical stationery depth) */}
        <div
          className="absolute inset-x-4 top-4 h-[340px] rounded-2xl bg-[#EFE6DC] border border-invite-gold/30 shadow-md transform rotate-3 opacity-60 pointer-events-none"
        />
        <div
          className="absolute inset-x-2 top-2 h-[350px] rounded-2xl bg-[#F6EFE6] border border-invite-gold/30 shadow-md transform -rotate-2 opacity-80 pointer-events-none"
        />

        {/* ─── Front Interactive Card ─── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, x: -60 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-[360px] rounded-2xl p-6 sm:p-7 flex flex-col justify-between select-none"
            style={{
              background: "linear-gradient(165deg, #FFFFFF 0%, #FAF5EE 100%)",
              boxShadow:
                "0 20px 40px -10px rgba(60, 35, 30, 0.22), 0 6px 16px -4px rgba(0,0,0,0.06), 0 0 0 1px rgba(199, 161, 106, 0.4)",
            }}
          >
            {/* Elegant Corner Filigree Accents */}
            <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-invite-gold/50" />
            <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-invite-gold/50" />
            <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-invite-gold/50" />
            <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-invite-gold/50" />

            {/* Top Tag & Card Counter */}
            <div className="flex items-center justify-between border-b border-invite-gold/20 pb-3">
              <span className="font-serif text-[9px] uppercase tracking-[0.24em] text-invite-gold font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {current.tag}
              </span>
              <span className="font-serif text-[10px] text-invite-brown/40 font-medium">
                {current.order} / 0{eventCards.length}
              </span>
            </div>

            {/* Center Content */}
            <div className="flex flex-col items-center text-center my-auto py-2">
              {/* Optional Subtle Arabic Header */}
              {current.arabicPhrase && (
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-lg sm:text-xl text-invite-gold font-bold mb-1 opacity-80"
                >
                  {current.arabicPhrase}
                </span>
              )}

              <h3 className="font-script text-4xl sm:text-5xl text-invite-burgundy">
                {current.title}
              </h3>

              {/* Show time ONLY for Wedding Ceremony (7:00 PM) */}
              {current.showTime && current.time ? (
                <div className="flex items-center gap-1.5 text-invite-gold font-serif text-xs font-semibold uppercase tracking-[0.2em] mt-2.5 mb-2 px-3 py-1 rounded-full bg-invite-gold/10 border border-invite-gold/30">
                  <Clock className="w-3.5 h-3.5 text-invite-gold" />
                  <span>{current.time}</span>
                </div>
              ) : (
                <div className="w-12 h-px bg-invite-gold/40 my-3" />
              )}

              <p className="font-body italic text-sm text-invite-brown/80 max-w-[260px] leading-relaxed mt-2">
                {current.subtitle}
              </p>
            </div>

            {/* Bottom Navigation Prompt */}
            <div className="pt-3 border-t border-invite-gold/20 flex items-center justify-between">
              <a
                href="#venue"
                className="text-[10px] uppercase font-serif tracking-[0.18em] text-invite-burgundy font-semibold hover:text-invite-gold transition-colors flex items-center gap-1 cursor-pointer"
              >
                <MapPin className="w-3 h-3 text-invite-gold" />
                <span>Venue Details</span>
                <span className="text-xs">↓</span>
              </a>

              <span className="text-[9px] font-serif text-invite-brown/40 uppercase tracking-widest">
                Swipe to next
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls for Tapping Next / Prev Cards */}
      <div className="flex items-center gap-4 mt-6">
        <button
          type="button"
          onClick={prevCard}
          className="w-9 h-9 rounded-full border border-invite-gold/40 bg-white shadow-sm flex items-center justify-center text-invite-burgundy hover:bg-invite-gold hover:text-white transition-all cursor-pointer"
          aria-label="Previous event card"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dots indicator */}
        <div className="flex items-center gap-1.5">
          {eventCards.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-6 bg-invite-burgundy"
                  : "w-2 bg-invite-gold/40 hover:bg-invite-gold"
              }`}
              aria-label={`Go to event card ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextCard}
          className="w-9 h-9 rounded-full border border-invite-gold/40 bg-white shadow-sm flex items-center justify-center text-invite-burgundy hover:bg-invite-gold hover:text-white transition-all cursor-pointer"
          aria-label="Next event card"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
