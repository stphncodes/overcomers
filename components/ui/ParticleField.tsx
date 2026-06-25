"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";

interface ParticleFieldProps {
  count?: number;
  className?: string;
}

/**
 * Gold dust drifting slowly upward. Particles are created on the client
 * inside useGSAP (never during render) to avoid hydration mismatch, and
 * are animated on GSAP's ticker via infinite tweens with a wrap modifier.
 */
export default function ParticleField({
  count = 26,
  className = "",
}: ParticleFieldProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const H = el.clientHeight || window.innerHeight;
      const made: HTMLSpanElement[] = [];
      const wrapY = gsap.utils.wrap(-30, H + 30);

      for (let i = 0; i < count; i++) {
        const size = gsap.utils.random(2, 6);
        const dot = document.createElement("span");
        dot.className = "absolute rounded-full";
        Object.assign(dot.style, {
          width: `${size}px`,
          height: `${size}px`,
          left: `${gsap.utils.random(0, 100)}%`,
          top: "0px",
          background:
            "radial-gradient(circle, rgba(232,194,90,0.95), rgba(212,160,23,0.15))",
          boxShadow: "0 0 8px rgba(212,160,23,0.55)",
        });
        el.appendChild(dot);
        made.push(dot);

        gsap.set(dot, { y: gsap.utils.random(0, H), opacity: gsap.utils.random(0.15, 0.6) });

        // Continuous upward drift, seamlessly wrapped.
        gsap.to(dot, {
          y: `-=${H + 60}`,
          duration: gsap.utils.random(11, 24),
          ease: "none",
          repeat: -1,
          delay: gsap.utils.random(0, 10),
          modifiers: { y: (y) => `${wrapY(parseFloat(y))}px` },
        });
        // Gentle horizontal sway.
        gsap.to(dot, {
          x: `+=${gsap.utils.random(-36, 36)}`,
          duration: gsap.utils.random(5, 11),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        // Twinkle.
        gsap.to(dot, {
          opacity: gsap.utils.random(0.15, 0.65),
          duration: gsap.utils.random(2, 5),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      return () => made.forEach((d) => d.remove());
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
