"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WeddingCover from "@/components/sections/WeddingCover";
import EventCardStack from "@/components/sections/EventCardStack";
import CountdownSection from "@/components/sections/CountdownSection";
import VenueSection from "@/components/sections/VenueSection";
import CoupleVerseSection from "@/components/sections/CoupleVerseSection";
import ClosingSection from "@/components/sections/ClosingSection";
import Envelope from "@/components/Envelope";
import { AudioProvider } from "@/context/AudioContext";
import { Mail } from "lucide-react";

export default function Home() {
  // Page 1 is the Envelope Landing Animation Page from demo_video.mp4
  // Page 2 is the full wedding invitation experience
  const [showEnvelope, setShowEnvelope] = useState(true);

  return (
    <AudioProvider>
      <main
        className={`min-h-[100dvh] selection:bg-invite-burgundy selection:text-invite-ivory ${
          showEnvelope
            ? "fixed inset-0 w-full h-[100dvh] overflow-hidden bg-[#0D0204]"
            : "min-h-screen bg-[#FAF6F0] text-invite-chocolate"
        }`}
      >
        <AnimatePresence mode="wait">
          {showEnvelope ? (
            /* ─── PAGE 1: Landing Animation Page (Envelope with Wax Seal) ─── */
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-[#0D0204] z-50 flex items-center justify-center"
            >
              <Envelope onOpen={() => setShowEnvelope(false)} />
            </motion.div>
          ) : (
            /* ─── PAGE 2: Current Wedding Invitation Page ─── */
            <motion.div
              key="invitation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Hero Cover (Scalloped Plaque + Draped Orchids + Speaker Button) */}
              <WeddingCover />

              {/* Interactive Stacked Event Cards (Ceremonia, Recepción, Fiesta) */}
              <EventCardStack />

              {/* Live Countdown Timer */}
              <CountdownSection />

              {/* Venue & Location Map */}
              <VenueSection />

              {/* Couple Portrait & Sacred Quran Verses ("And We Created You in Pairs") */}
              <CoupleVerseSection />

              {/* Closing Blessings */}
              <ClosingSection />

              {/* Floating button to replay the 3D wax seal envelope animation */}
              <motion.button
                type="button"
                onClick={() => setShowEnvelope(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-4 right-4 z-40 bg-white/90 backdrop-blur-md border border-invite-gold/40 shadow-lg text-invite-burgundy px-3.5 py-2 rounded-full flex items-center gap-2 text-xs font-serif uppercase tracking-widest hover:bg-invite-gold hover:text-white transition-all cursor-pointer"
                title="Open wax seal envelope"
              >
                <Mail className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">View Envelope</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </AudioProvider>
  );
}
