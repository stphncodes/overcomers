"use client";

import { useRef } from "react";
import {
  gsap,
  useGSAP,
  SplitText,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations";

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

  useGSAP(
    () => {
      if (!root.current) return;

      if (prefersReducedMotion()) {
        gsap.set(root.current.querySelectorAll("[data-anim]"), { opacity: 1 });
        return;
      }

      const heading = root.current.querySelector<HTMLElement>("[data-heading]");
      const split = heading ? new SplitText(heading, { type: "words" }) : null;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });

      if (eyebrow) {
        tl.from("[data-eyebrow]", {
          opacity: 0,
          y: 16,
          duration: 0.6,
          ease: EASE.smooth,
        });
      }
      if (split) {
        tl.from(
          split.words,
          {
            opacity: 0,
            yPercent: 110,
            rotateX: -80,
            duration: 0.8,
            ease: EASE.expo,
            stagger: 0.08,
          },
          eyebrow ? "-=0.3" : 0,
        );
      }
      tl.from(
        "[data-rule]",
        { scaleX: 0, transformOrigin: align === "center" ? "center" : "left", duration: 0.8, ease: EASE.smooth },
        "-=0.5",
      );
      if (subtitle) {
        tl.from(
          "[data-subtitle]",
          { opacity: 0, y: 20, duration: 0.7, ease: EASE.smooth },
          "-=0.4",
        );
      }

      return () => split?.revert();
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
        data-heading
        data-anim
        className={`max-w-3xl text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl ${
          dark ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
        {highlight && <span className="text-gold-gradient"> {highlight}</span>}
      </h2>
      <span
        data-rule
        className={`mt-6 block h-1 w-24 rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold-deep ${
          align === "center" ? "" : ""
        }`}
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
