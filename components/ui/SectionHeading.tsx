"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Optional trailing words rendered in the gold gradient. */
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  /** Use light text (for dark sections). */
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  dark = false,
  className = "",
}: SectionHeadingProps) {
  const root = useRef<HTMLDivElement>(null);

  // Words are rendered as real spans (not split at runtime by SplitText), so the
  // title is always complete in the DOM/SSR and survives React StrictMode + HMR.
  const titleWords = title.trim().split(/\s+/);
  const highlightWords = highlight ? highlight.trim().split(/\s+/) : [];

  useGSAP(
    () => {
      if (!root.current) return;

      if (prefersReducedMotion()) {
        gsap.set(root.current.querySelectorAll("[data-anim], [data-word], [data-rule]"), {
          opacity: 1,
          y: 0,
          scaleX: 1,
        });
        return;
      }

      const trigger = { trigger: root.current, start: "top 85%", once: true };

      // immediateRender:false → nothing is hidden until the trigger fires, so a
      // missed/stale trigger leaves everything fully visible (never blank).
      if (eyebrow) {
        gsap.from("[data-eyebrow]", {
          opacity: 0,
          y: 16,
          duration: 0.6,
          ease: EASE.smooth,
          immediateRender: false,
          scrollTrigger: trigger,
        });
      }
      gsap.from("[data-word]", {
        opacity: 0,
        yPercent: 110,
        rotateX: -80,
        transformOrigin: "50% 100%",
        transformPerspective: 600,
        duration: 0.7,
        ease: EASE.expo,
        stagger: 0.06,
        delay: eyebrow ? 0.15 : 0,
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: trigger,
      });
      gsap.from("[data-rule]", {
        scaleX: 0,
        transformOrigin: align === "center" ? "center" : "left",
        duration: 0.7,
        ease: EASE.smooth,
        delay: 0.3,
        immediateRender: false,
        scrollTrigger: trigger,
      });
      if (subtitle) {
        gsap.from("[data-subtitle]", {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: EASE.smooth,
          delay: 0.35,
          immediateRender: false,
          scrollTrigger: trigger,
        });
      }
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className={`flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          data-eyebrow
          data-anim
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold"
        >
          <span className="h-px w-6 bg-gold/70" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-3xl text-balance text-3xl font-bold leading-[1.1] [perspective:600px] sm:text-4xl lg:text-5xl ${
          dark ? "text-cream" : "text-charcoal"
        }`}
      >
        {titleWords.map((w, i) => (
          <span key={`t-${i}`} data-word className="mr-[0.25em] inline-block">
            {w}
          </span>
        ))}
        {highlightWords.map((w, i) => (
          <span
            key={`h-${i}`}
            data-word
            className="mr-[0.25em] inline-block text-gold-gradient"
          >
            {w}
          </span>
        ))}
      </h2>
      <span
        data-rule
        className="mt-6 block h-1 w-24 rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold-deep"
      />
      {subtitle && (
        <p
          data-subtitle
          data-anim
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? "text-cream/70" : "text-charcoal/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
