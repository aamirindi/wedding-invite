"use client";

import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function DressCodeSection() {
  const { dressCode } = weddingConfig;

  return (
    <section
      id="dress-code"
      className="bg-invite-ivory paper-texture px-6 py-24"
    >
      <div className="mx-auto max-w-lg text-center">
        <ScrollReveal>
          <h2 className="font-serif text-sm uppercase tracking-[0.25em] text-invite-burgundy md:text-base">
            {dressCode.title}
          </h2>
          <p className="mt-3 font-script text-2xl text-invite-brown">
            {dressCode.code}
          </p>
          <div className="mx-auto mt-4 w-48">
            <GoldDivider />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-invite-brown/70">
            {dressCode.description}
          </p>
        </ScrollReveal>

        {/* Color palette */}
        <ScrollReveal delay={0.3}>
          <div className="mt-8 flex items-center justify-center gap-3">
            {dressCode.colors.map((color: string) => (
              <span
                key={color}
                className="h-8 w-8 rounded-full border border-invite-brown/10 shadow-sm"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
