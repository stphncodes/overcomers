"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";

interface CrossSilhouetteProps {
  className?: string;
}

/** A subtle, slowly rotating + pulsing cross behind the hero. */
export default function CrossSilhouette({ className = "" }: CrossSilhouetteProps) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.set(ref.current, { opacity: 0.05, transformOrigin: "50% 50%" });
      gsap.to(ref.current, {
        rotation: 360,
        duration: 90,
        ease: "none",
        repeat: -1,
      });
      gsap.to(ref.current, {
        opacity: 0.09,
        scale: 1.06,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 200 280"
      aria-hidden="true"
      className={`opacity-[0.05] ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id="crossGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8c25a" />
          <stop offset="100%" stopColor="#d4a017" />
        </linearGradient>
      </defs>
      {/* vertical beam */}
      <rect x="82" y="0" width="36" height="280" rx="6" fill="url(#crossGrad)" />
      {/* horizontal beam */}
      <rect x="30" y="70" width="140" height="36" rx="6" fill="url(#crossGrad)" />
    </svg>
  );
}
