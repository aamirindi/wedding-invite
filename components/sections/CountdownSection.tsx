"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Heart, Bell } from "lucide-react";
import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft | null {
  const difference = new Date(targetDate).getTime() - Date.now();
  if (difference <= 0) return null;

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const countdownUnits = [
  { label: "Days", key: "days" as const },
  { label: "Hours", key: "hours" as const },
  { label: "Minutes", key: "minutes" as const },
  { label: "Seconds", key: "seconds" as const },
];

export default function CountdownSection() {
  const { date, couple, venue } = weddingConfig;
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setTimeLeft(calculateTimeLeft(date.iso));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(date.iso));
    }, 1000);

    return () => clearInterval(timer);
  }, [date.iso]);

  const hasPassed = isClient && timeLeft === null;

  // Google Calendar "Add to Calendar" link (Dec 18, 2026 at 7:00 PM IST)
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Wedding of ${couple.bride} & ${couple.groom}`
  )}&dates=20261218T133000Z/20261218T183000Z&details=${encodeURIComponent(
    `Together with their families, ${couple.bride} and ${couple.groom} invite you to celebrate their wedding.`
  )}&location=${encodeURIComponent(
    `${venue.name}, ${venue.fullAddress}`
  )}`;

  return (
    <section
      id="countdown"
      className="relative px-4 sm:px-6 py-20 sm:py-28 overflow-hidden select-none paper-texture"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, #FAF6F0 0%, #F5ECE0 60%, #ECE0D0 100%)",
      }}
    >
      {/* ─── Ambient Glow Accents ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.8) 0%, rgba(217,161,95,0.08) 50%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto max-w-2xl text-center z-10">
        {/* ─── Section Header ─── */}
        <ScrollReveal>
          <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.32em] text-invite-brown/70 font-semibold">
            Counting Down
          </span>
          <h2 className="mt-1 font-script text-4xl sm:text-5xl md:text-6xl text-invite-burgundy">
            to our special day
          </h2>

          <div className="mx-auto mt-3 w-40">
            <GoldDivider variant="ornate" />
          </div>

          {/* Wedding Date Plaque */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-invite-gold/40 shadow-sm text-invite-burgundy">
            <Calendar className="w-3.5 h-3.5 text-invite-gold shrink-0" />
            <span className="font-serif text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              {date.dayOfWeek} • {date.display}
            </span>
          </div>
        </ScrollReveal>

        {/* ─── Countdown Units ─── */}
        {hasPassed ? (
          <ScrollReveal delay={0.2}>
            <div className="mt-12 p-8 rounded-2xl bg-white/90 border border-invite-gold/40 shadow-lg">
              <p className="font-script text-4xl sm:text-5xl text-invite-burgundy">
                The special day is here!
              </p>
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-invite-gold font-semibold mt-2">
                Celebrating Our Wedding Today
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={0.25}>
            <div className="mt-10 grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
              {countdownUnits.map((unit) => {
                const val = timeLeft ? timeLeft[unit.key] : 0;
                const formattedVal = String(val).padStart(2, "0");

                return (
                  <motion.div
                    key={unit.key}
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={{ duration: 0.25 }}
                    className="relative flex flex-col items-center justify-center p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#FFFDF8] via-[#FAF5EE] to-[#F5ECE0] border border-invite-gold/50 shadow-[0_8px_20px_-4px_rgba(88,29,43,0.12)] group overflow-hidden"
                  >
                    {/* Corner Gold Filigree Accents */}
                    <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-invite-gold/60" />
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-invite-gold/60" />
                    <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-invite-gold/60" />
                    <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-invite-gold/60" />

                    {/* Numeric Value */}
                    <div className="relative overflow-hidden h-10 sm:h-14 flex items-center justify-center">
                      <AnimatePresence mode="popLayout">
                        <motion.span
                          key={formattedVal}
                          initial={{ y: -18, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 18, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="font-serif text-3xl sm:text-5xl font-light text-invite-burgundy tracking-tight drop-shadow-[0_1px_1px_rgba(199,161,106,0.3)]"
                        >
                          {formattedVal}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {/* Unit Label */}
                    <span className="mt-1 sm:mt-2 block font-serif text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.24em] text-invite-brown/70 font-semibold">
                      {unit.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        )}

        {/* ─── Save the Date / Add to Calendar Action ─── */}
        <ScrollReveal delay={0.4}>
          <div className="mt-10 flex flex-col items-center gap-3">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/90 hover:bg-invite-gold text-invite-burgundy hover:text-white border border-invite-gold/50 shadow-md hover:shadow-lg font-serif text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Add to Calendar</span>
            </a>

            <p className="font-serif text-[10px] sm:text-[11px] tracking-wider text-invite-brown/60">
              Save the date on your phone calendar so you don&apos;t miss it
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
