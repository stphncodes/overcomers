"use client";

import { useRef } from "react";
import { Play, ChevronDown } from "lucide-react";
import {
  gsap,
  useGSAP,
  SplitText,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations";
import { CHURCH } from "@/lib/constants";
import Button from "@/components/ui/Button";
import ParticleField from "@/components/ui/ParticleField";
import CrossSilhouette from "@/components/ui/CrossSilhouette";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const tagline = useRef<HTMLParagraphElement>(null);
  const ken = useRef<HTMLDivElement>(null);
  const line = useRef<SVGLineElement>(null);

  useGSAP(
    () => {
      if (!heading.current || !tagline.current) return;

      if (prefersReducedMotion()) {
        gsap.set("[data-hero]", { opacity: 1 });
        return;
      }

      const nameSplit = new SplitText(heading.current, { type: "chars" });
      const tagSplit = new SplitText(tagline.current, { type: "words" });

      // Slow Ken Burns zoom on the background, looping.
      gsap.to(ken.current, {
        scale: 1.15,
        duration: 8,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      const tl = gsap.timeline({ defaults: { ease: EASE.expo } });
      tl.set("[data-hero]", { opacity: 1 })
        .from("[data-eyebrow]", { opacity: 0, y: 24, duration: 0.8 })
        .from(
          nameSplit.chars,
          {
            opacity: 0,
            yPercent: 120,
            rotationX: -90,
            transformOrigin: "50% 100% -30",
            transformPerspective: 800,
            stagger: 0.05,
            duration: 0.9,
          },
          "-=0.3",
        )
        .fromTo(
          line.current,
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1, ease: EASE.smooth },
          "-=0.4",
        )
        .from(
          tagSplit.words,
          { opacity: 0, y: 22, stagger: 0.06, duration: 0.6 },
          "-=0.5",
        )
        .from(
          "[data-cta]",
          {
            opacity: 0,
            y: 40,
            scale: 0.92,
            stagger: 0.12,
            duration: 0.8,
            ease: EASE.spring,
          },
          "-=0.2",
        )
        .from("[data-cue]", { opacity: 0, y: -10, duration: 0.6 }, "-=0.2");

      // Bouncing scroll cue.
      gsap.to("[data-cue-arrow]", {
        y: 8,
        duration: 0.9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      return () => {
        nameSplit.revert();
        tagSplit.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-charcoal"
    >
      {/* Ken Burns background layers */}
      <div ref={ken} className="absolute inset-0 -z-10 origin-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#3a0a63_0%,#1a1a2e_55%,#0d0d18_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(212,160,23,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />
      </div>

      <CrossSilhouette className="absolute right-[6%] top-1/2 h-[72%] -translate-y-1/2" />
      <ParticleField count={28} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <p
          data-hero
          data-eyebrow
          className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold opacity-0 sm:text-sm"
        >
          <span className="h-px w-8 bg-gold/70" />
          {CHURCH.shortName} · {CHURCH.name}
        </p>

        <h1
          ref={heading}
          data-hero
          className="max-w-4xl font-display text-5xl font-black leading-[0.95] text-cream opacity-0 sm:text-7xl lg:text-8xl"
        >
          Overcomers Assembly
        </h1>

        <svg
          viewBox="0 0 400 8"
          preserveAspectRatio="none"
          className="mt-7 h-2 w-56 sm:w-80"
          aria-hidden="true"
        >
          <line
            ref={line}
            x1="2"
            y1="4"
            x2="398"
            y2="4"
            stroke="#d4a017"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        <p
          ref={tagline}
          data-hero
          className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-cream/85 opacity-0 sm:text-2xl"
        >
          A Home For All · Advancing God&apos;s Kingdom Since 1995
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <span data-cta className="inline-block opacity-0">
            <Button href="/contact" size="lg">
              Join Us Sunday
            </Button>
          </span>
          <span data-cta className="inline-block opacity-0">
            <Button href="#watch" variant="secondary" size="lg" icon={Play} iconPosition="left">
              Watch Live
            </Button>
          </span>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-cue
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60 opacity-0"
      >
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown data-cue-arrow className="size-5 text-gold" />
      </div>
    </section>
  );
}
