"use client";

import { useRef } from "react";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { EVENTS } from "@/lib/constants";
import { dateParts } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const FEATURED = EVENTS.slice(0, 3);

export default function EventsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      // Deck-of-cards: start stacked + rotated near center, fan into place on scroll.
      gsap.from("[data-event-card]", {
        scrollTrigger: {
          trigger: "[data-deck]",
          start: "top 85%",
          end: "top 35%",
          scrub: 1,
        },
        xPercent: (i: number) => (1 - i) * 70,
        rotation: (i: number) => (1 - i) * 7,
        y: 80,
        scale: 0.88,
        opacity: 0,
        transformOrigin: "bottom center",
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad relative overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="What's On"
            title="Upcoming"
            highlight="gatherings"
            subtitle="Come and be part of what God is doing. There is always a place for you at the table."
          />
          <Button href="/events" variant="secondary" icon={ArrowRight} className="shrink-0">
            Full Calendar
          </Button>
        </div>

        <div
          data-deck
          className="mt-14 grid gap-6 [perspective:1200px] md:grid-cols-3"
        >
          {FEATURED.map((event) => {
            const d = dateParts(event.date);
            return (
              <article
                key={event.id}
                data-event-card
                className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-purple/10 bg-white p-7 shadow-lg shadow-purple/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple/15"
              >
                <div className="flex items-start justify-between">
                  <div className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-purple to-purple-deep text-cream">
                    <span className="text-2xl font-bold leading-none">
                      {d.day}
                    </span>
                    <span className="text-[0.6rem] font-semibold uppercase tracking-widest text-gold">
                      {d.month}
                    </span>
                  </div>
                  {event.recurring && (
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gold-deep">
                      Weekly
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                  {event.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/65">
                  {event.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-purple/10 pt-4 text-sm text-charcoal/70">
                  <li className="flex items-center gap-2">
                    <Clock className="size-4 text-gold-deep" /> {event.time}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="size-4 text-gold-deep" /> {event.location}
                  </li>
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
