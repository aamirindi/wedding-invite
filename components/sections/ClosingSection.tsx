"use client";

import { weddingConfig } from "@/lib/wedding-config";
import { FloralDivider } from "@/components/decorative/FloralElements";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ClosingSection() {
  const { couple, date, invitation, quran } = weddingConfig;

  return (
    <section
      id="closing"
      className="relative flex min-h-[75vh] flex-col items-center justify-center bg-invite-ivory paper-texture px-6 py-28 sm:py-32 select-none"
    >
      <div className="flex max-w-lg flex-col items-center text-center">
        {/* Top floral decoration */}
        <ScrollReveal>
          <FloralDivider />
        </ScrollReveal>

        {/* Sacred Sunnah Du'a */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 mb-2">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-2xl sm:text-3xl text-invite-burgundy font-bold leading-relaxed tracking-wide drop-shadow-[0_1px_2px_rgba(199,161,106,0.3)] select-all"
            >
              {quran.weddingDua.arabic}
            </p>
            <p className="font-serif text-[11px] sm:text-xs text-invite-brown/75 italic mt-1.5 max-w-sm mx-auto">
              &ldquo;{quran.weddingDua.translation}&rdquo;
            </p>
          </div>
        </ScrollReveal>

        {/* Couple names */}
        <ScrollReveal delay={0.25}>
          <h2 className="mt-6 font-script text-5xl text-invite-burgundy sm:text-7xl">
            {couple.bride} &amp; {couple.groom}
          </h2>
        </ScrollReveal>

        {/* Date */}
        <ScrollReveal delay={0.35}>
          <p className="mt-3 font-serif text-sm uppercase tracking-[0.3em] text-invite-gold font-semibold">
            {date.display}
          </p>
        </ScrollReveal>

        {/* Divider */}
        <ScrollReveal delay={0.45}>
          <div className="my-6 w-40">
            <GoldDivider />
          </div>
        </ScrollReveal>

        {/* Closing message */}
        <ScrollReveal delay={0.55}>
          <p className="mx-auto max-w-md text-sm italic leading-relaxed text-invite-brown/80 font-serif">
            {invitation.closing}
          </p>
        </ScrollReveal>

        {/* Hashtag */}
        <ScrollReveal delay={0.65}>
          <p className="mt-6 font-serif text-sm tracking-widest text-invite-gold font-medium">
            {invitation.hashtag}
          </p>
        </ScrollReveal>

        {/* Bottom floral decoration */}
        <ScrollReveal delay={0.75}>
          <div className="mt-8">
            <FloralDivider />
          </div>
        </ScrollReveal>
      </div>

      {/* Footer / Watermark */}
      <footer className="absolute bottom-6 flex items-center justify-center gap-1.5 text-xs text-invite-brown/65 font-serif tracking-wider">
        <span>Made by</span>
        <a
          href="https://github.com/aamirindi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-invite-burgundy font-semibold hover:text-invite-gold underline decoration-invite-gold/50 underline-offset-2 transition-colors cursor-pointer"
        >
          aamirindi
        </a>
      </footer>
    </section>
  );
}
