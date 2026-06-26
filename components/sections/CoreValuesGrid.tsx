"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CORE_VALUES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CoreValuesGrid() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      // immediateRender:false keeps the cards visible until the trigger fires,
      // so they can never get stuck hidden if ScrollTrigger positions are stale.
      gsap.fromTo(
        "[data-value]",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: EASE.smooth,
          stagger: 0.1,
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: { trigger: "[data-values-grid]", start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Hold Dear"
          title="Our core"
          highlight="values"
          subtitle="The convictions that shape everything we are and everything we do as a family in Christ."
        />
        <div
          data-values-grid
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CORE_VALUES.map((v) => (
            <div
              key={v.title}
              data-value
              className="group rounded-[1.5rem] border border-purple/10 bg-cream p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl hover:shadow-purple/10"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-purple to-purple-deep text-gold transition-transform duration-300 group-hover:scale-110">
                <v.icon className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                {v.title}
              </h3>
              <p className="mt-3 leading-relaxed text-charcoal/65">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
