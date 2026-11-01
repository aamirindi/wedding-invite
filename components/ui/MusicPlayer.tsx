"use client";

import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useAudio } from "@/context/AudioContext";

export default function MusicPlayer() {
  const { isMuted, isPlaying, toggleSound } = useAudio();
  const soundActive = !isMuted && isPlaying;

  return (
    <div className="w-full flex flex-col items-center select-none py-1">
      {/* ─── Hero In-Cover Sound / Speaker Button ─── */}
      <motion.button
        type="button"
        onClick={toggleSound}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex items-center gap-3.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFFDF8]/95 via-[#FAF5EE]/95 to-[#F5ECE0]/95 border border-invite-gold/45 shadow-[0_4px_16px_rgba(115,84,71,0.08)] hover:shadow-[0_6px_20px_rgba(115,84,71,0.14)] hover:border-invite-gold transition-all duration-300 cursor-pointer"
        aria-label={soundActive ? "Mute background music" : "Play background music"}
      >
        {/* Speaker Circular Badge */}
        <div className="relative w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#FFFDF8] to-[#F2E4D4] border border-invite-gold/50 text-invite-burgundy shadow-inner shrink-0">
          {soundActive && (
            <span className="absolute -inset-1 rounded-full border border-invite-gold/40 animate-ping opacity-40 pointer-events-none" />
          )}

          {soundActive ? (
            <Volume2 className="w-4 h-4 text-invite-burgundy" />
          ) : (
            <VolumeX className="w-4 h-4 text-invite-brown/60" />
          )}
        </div>

        {/* Text Details */}
        <div className="flex flex-col text-left">
          <span className="font-serif text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-invite-brown font-semibold leading-tight">
            {soundActive ? "Background Music" : "Music Muted"}
          </span>
          <span className="text-[9px] sm:text-[10px] font-serif tracking-[0.12em] text-invite-brown/60 leading-tight">
            {soundActive ? "Tap to mute" : "Tap to enable sound"}
          </span>
        </div>

        {/* Dancing Sound Waves (Equalizer) */}
        <div className="flex items-center gap-0.5 h-3.5 pl-1 shrink-0">
          {[0.5, 0.9, 0.4, 1.0, 0.7].map((height, i) => (
            <motion.span
              key={i}
              className={`w-0.5 rounded-full transition-colors duration-300 ${
                soundActive ? "bg-invite-gold" : "bg-invite-brown/25"
              }`}
              animate={
                soundActive
                  ? { height: ["3px", `${height * 14}px`, "3px"] }
                  : { height: "3px" }
              }
              transition={
                soundActive
                  ? {
                      duration: 0.7,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }
                  : {}
              }
            />
          ))}
        </div>
      </motion.button>
    </div>
  );
}
