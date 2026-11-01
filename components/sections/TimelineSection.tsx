"use client";

import { Church, Wine, UtensilsCrossed, Music, type LucideIcon } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

const iconMap: Record<string, LucideIcon> = {
  church: Church,
  wine: Wine,
  utensils: UtensilsCrossed,
  music: Music,
};

export default function TimelineSection() {
  const { events } = weddingConfig;

  return (
    <section
      id="timeline"
      className="bg-invite-ivory paper-texture px-6 py-24"
    >
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center">
          <ScrollReveal>
            <h2 className="font-serif text-sm uppercase tracking-[0.25em] text-invite-burgundy md:text-base">
              The Celebration
            </h2>
            <p className="mt-2 font-script text-3xl text-invite-brown">
              A day of love &amp; joy
            </p>
            <div className="mx-auto mt-4 w-48">
              <GoldDivider />
            </div>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical line — hidden on mobile, shown on md+ */}
          <div className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-invite-gold/30 md:block" />
          {/* Vertical line — mobile: left aligned */}
          <div className="absolute left-4 h-full w-px bg-invite-gold/30 md:hidden" />

          <div className="flex flex-col gap-12 md:gap-16">
            {events.map((event: WeddingEvent, index: number) => {
              const Icon = iconMap[event.icon] ?? Church;
              const isLeft = index % 2 === 0;

              return (
                <div key={event.id} className="relative">
                  {/* Gold circle — mobile */}
                  <div className="absolute left-4 top-1 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-invite-gold bg-invite-ivory md:hidden" />

                  {/* Gold circle — desktop */}
                  <div className="absolute left-1/2 top-1 z-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-invite-gold bg-invite-ivory md:block" />

                  {/* Content */}
                  <ScrollReveal
                    variant={isLeft ? "fade-right" : "fade-left"}
                    delay={index * 0.15}
                  >
                    {/* Mobile layout */}
                    <div className="pl-10 md:hidden">
                      <TimelineCard event={event} Icon={Icon} />
                    </div>

                    {/* Desktop layout: alternate sides */}
                    <div className="hidden md:grid md:grid-cols-2 md:gap-8">
                      {isLeft ? (
                        <>
                          <div className="flex justify-end pr-8">
                            <TimelineCard
                              event={event}
                              Icon={Icon}
                              align="right"
                            />
                          </div>
                          <div />
                        </>
                      ) : (
                        <>
                          <div />
                          <div className="pl-8">
                            <TimelineCard event={event} Icon={Icon} />
                          </div>
                        </>
                      )}
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  event,
  Icon,
  align = "left",
}: {
  event: WeddingEvent;
  Icon: LucideIcon;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`max-w-xs ${align === "right" ? "text-right" : "text-left"}`}
    >
      <div
        className={`flex items-center gap-2 ${
          align === "right" ? "flex-row-reverse" : ""
        }`}
      >
        <Icon className="h-4 w-4 text-invite-gold" />
        <span className="font-serif text-sm tracking-wider text-invite-gold">
          {event.time}
        </span>
      </div>
      <h3 className="mt-1 font-serif text-lg text-invite-burgundy">
        {event.name}
      </h3>
      <p className="mt-0.5 text-sm text-invite-brown/70">
        {event.description}
      </p>
    </div>
  );
}
