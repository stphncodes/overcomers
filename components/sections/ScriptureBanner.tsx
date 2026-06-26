"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { GIVE_SCRIPTURE } from "@/lib/constants";

export default function ScriptureBanner() {
  const root = useRef<HTMLElement>(null);
  const textEl = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!root.current || !textEl.current || prefersReducedMotion()) return;
      gsap.fromTo(
        textEl.current,
        { text: "" },
        {
          text: GIVE_SCRIPTURE.text,
          duration: 4.5,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        },
      );
      gsap.from("[data-ref]", {
        opacity: 0,
        y: 16,
        duration: 0.8,
        delay: 0.3,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-gradient-to-br from-purple-deep via-purple to-charcoal py-20 text-cream lg:py-28"
    >
      <div className="radial-purple pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 opacity-40" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
          A Promise For Givers
        </span>
        <p
          ref={textEl}
          className="mt-6 min-h-[8rem] font-display text-xl font-medium leading-relaxed text-cream sm:min-h-[10rem] sm:text-2xl lg:text-3xl"
        >
          {GIVE_SCRIPTURE.text}
        </p>
        <p
          data-ref
          className="mt-6 font-display text-lg italic text-gold"
        >
          — {GIVE_SCRIPTURE.reference}
        </p>
      </div>
    </section>
  );
}
