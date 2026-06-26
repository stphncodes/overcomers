"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { TIMELINE } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HistoryTimeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      // Vertical line draws itself as you scroll the section.
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 70%",
            end: "bottom 80%",
            scrub: true,
          },
        },
      );

      // Each milestone card flips in from its side.
      gsap.utils.toArray<HTMLElement>("[data-milestone]").forEach((node) => {
        const fromLeft = node.dataset.side === "left";
        const card = node.querySelector("[data-mcard]");
        const dot = node.querySelector("[data-dot]");
        gsap.from(card, {
          opacity: 0,
          rotationY: fromLeft ? -55 : 55,
          x: fromLeft ? -60 : 60,
          transformPerspective: 900,
          transformOrigin: fromLeft ? "right center" : "left center",
          duration: 1,
          ease: EASE.expo,
          immediateRender: false,
          scrollTrigger: { trigger: node, start: "top 75%" },
        });
        gsap.from(dot, {
          scale: 0,
          duration: 0.6,
          ease: EASE.spring,
          immediateRender: false,
          scrollTrigger: { trigger: node, start: "top 75%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad relative overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Journey"
          title="Three decades of"
          highlight="faithfulness"
          subtitle="From a small gathering in Biu to a growing family across Northeastern Nigeria — this is the story God has been writing since 1995."
        />

        <div data-timeline className="relative mt-16">
          {/* center line (desktop) / left line (mobile) */}
          <span className="absolute bottom-0 left-5 top-0 w-px bg-purple/15 lg:left-1/2 lg:-translate-x-1/2" />
          <span
            data-line
            className="absolute bottom-0 left-5 top-0 w-0.5 origin-top bg-gradient-to-b from-gold via-gold to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 lg:space-y-4">
            {TIMELINE.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={m.year}
                  data-milestone
                  data-side={left ? "left" : "right"}
                  className="relative grid lg:grid-cols-2 lg:gap-16"
                >
                  {/* dot */}
                  <span
                    data-dot
                    className="absolute left-5 top-3 z-10 grid size-4 -translate-x-1/2 place-items-center rounded-full bg-gold ring-4 ring-cream lg:left-1/2"
                  >
                    <span className="size-1.5 rounded-full bg-purple-deep" />
                  </span>

                  <div
                    className={`pl-12 lg:pl-0 ${
                      left
                        ? "lg:col-start-1 lg:pr-4 lg:text-right"
                        : "lg:col-start-2 lg:pl-4"
                    }`}
                  >
                    <div
                      data-mcard
                      className="rounded-[1.5rem] border border-purple/10 bg-white p-7 shadow-lg shadow-purple/5 [transform-style:preserve-3d]"
                    >
                      <span className="font-display text-3xl font-black text-gold-gradient">
                        {m.year}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-charcoal">
                        {m.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-charcoal/70">
                        {m.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
