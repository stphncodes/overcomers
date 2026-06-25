"use client";

import { useRef } from "react";
import { Compass, Target } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CHURCH } from "@/lib/constants";

const PANELS = [
  {
    icon: Target,
    label: "Our Mission",
    text: CHURCH.mission,
  },
  {
    icon: Compass,
    label: "Our Vision",
    text: CHURCH.vision,
  },
];

export default function VisionMission() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-vm]",
        { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.1,
          ease: EASE.expo,
          stagger: 0.18,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-gradient-to-br from-purple-deep via-purple to-charcoal py-20 text-cream lg:py-28"
    >
      <div className="radial-purple pointer-events-none absolute right-0 top-0 size-[600px] opacity-40" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-2">
        {PANELS.map((p) => (
          <div
            key={p.label}
            data-vm
            className="glass rounded-[1.75rem] p-9 lg:p-11"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/25">
              <p.icon className="size-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold text-gold">
              {p.label}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/85">
              {p.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
