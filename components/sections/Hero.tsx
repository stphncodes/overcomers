"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play, ChevronDown } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CHURCH } from "@/lib/constants";
import Button from "@/components/ui/Button";
import ParticleField from "@/components/ui/ParticleField";
import CrossSilhouette from "@/components/ui/CrossSilhouette";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ken = useRef<HTMLDivElement>(null);
  const line = useRef<SVGLineElement>(null);

  // Rendered as real spans (no runtime SplitText) so the heading/tagline are
  // always complete in the DOM and survive React StrictMode + HMR.
  const nameWords = "Overcomers Assembly".split(" ");
  const tagWords = "A Home For All · Advancing God's Kingdom Since 1995".split(" ");

  useGSAP(
    () => {
      if (!root.current) return;

      if (prefersReducedMotion()) {
        gsap.set("[data-hero], [data-cta], [data-cue]", { opacity: 1 });
        return;
      }

      // Slow Ken Burns zoom on the background, looping.
      gsap.to(ken.current, {
        scale: 1.15,
        duration: 8,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      // Reveal the pre-hidden (opacity-0) elements before animating them in,
      // so from() tweens capture opacity:1 as their destination.
      gsap.set("[data-hero], [data-cta], [data-cue]", { opacity: 1 });

      const tl = gsap.timeline({ defaults: { ease: EASE.expo } });
      tl.from("[data-eyebrow]", { opacity: 0, y: 24, duration: 0.8 })
        .from(
          "[data-char]",
          {
            opacity: 0,
            yPercent: 120,
            rotationX: -90,
            transformOrigin: "50% 100% -30",
            transformPerspective: 800,
            stagger: 0.05,
            duration: 0.9,
            clearProps: "transform",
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
          "[data-tagword]",
          { opacity: 0, y: 22, stagger: 0.06, duration: 0.6, clearProps: "transform" },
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
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-charcoal"
    >
      {/* Ken Burns background layers */}
      <div ref={ken} className="absolute inset-0 -z-10 origin-center">
        <Image
          src="/hero.jpg"
          alt="Spirit-filled worship at Overcomers Assembly"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* purple tint + legibility gradients (text sits on the left) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(75,0,130,0.4),transparent_55%)] mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>

      <CrossSilhouette className="absolute right-[6%] top-1/2 h-[72%] -translate-y-1/2" />
      <ParticleField count={28} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <p
          data-hero
          data-eyebrow
          className="mb-6 flex max-w-md items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold opacity-0 sm:text-sm sm:tracking-[0.3em]"
        >
          <span className="hidden h-px w-8 shrink-0 bg-gold/70 sm:block" />
          <span>
            {CHURCH.shortName} ·{" "}
            <span className="sm:hidden">{CHURCH.aka}</span>
            <span className="hidden sm:inline">{CHURCH.name}</span>
          </span>
        </p>

        <h1
          data-hero
          className="max-w-4xl font-display text-[clamp(2.25rem,9vw,3.25rem)] font-black leading-[0.95] text-cream opacity-0 [perspective:800px] sm:text-7xl lg:text-8xl"
        >
          {nameWords.map((word, wi) => (
            <span key={`w-${wi}`} className="inline-block whitespace-nowrap">
              {word.split("").map((ch, ci) => (
                <span key={`c-${wi}-${ci}`} data-char className="inline-block">
                  {ch}
                </span>
              ))}
              {wi < nameWords.length - 1 && (
                <span className="inline-block">&nbsp;</span>
              )}
            </span>
          ))}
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
          data-hero
          className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-cream/85 opacity-0 sm:text-2xl"
        >
          {tagWords.map((w, i) => (
            <span key={`tag-${i}`} data-tagword className="mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <span data-cta className="block w-full opacity-0 sm:inline-block sm:w-auto">
            <Button href="/contact" size="lg" className="w-full sm:w-auto">
              Join Us Sunday
            </Button>
          </span>
          <span data-cta className="block w-full opacity-0 sm:inline-block sm:w-auto">
            <Button
              href="#watch"
              variant="secondary"
              size="lg"
              icon={Play}
              iconPosition="left"
              className="w-full sm:w-auto"
            >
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
