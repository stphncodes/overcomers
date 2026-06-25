"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import Logo from "@/components/ui/Logo";

/**
 * Full-screen purple curtain wipe between routes.
 * usePathname() updates once the new route is committed; on each change we
 * snap the curtain to cover the viewport, then wipe it up (translateY 0 → -100%)
 * to reveal the freshly-rendered page.
 */
export default function PageTransition() {
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const el = curtain.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { yPercent: -100 });
        return;
      }

      const tl = gsap.timeline();
      tl.set(el, { yPercent: 0, display: "block" })
        .fromTo(
          mark.current,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" },
        )
        .to(mark.current, { opacity: 0, duration: 0.25, ease: "power2.in" }, "+=0.08")
        .to(el, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "-=0.05")
        .set(el, { display: "none" });
    },
    { dependencies: [pathname] },
  );

  return (
    <div
      ref={curtain}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120]"
      style={{ transform: "translateY(-100%)" }}
    >
      <div className="absolute inset-0 bg-purple-deep grain">
        <div className="radial-purple absolute inset-0 opacity-70" />
      </div>
      {/* trailing gold edge */}
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep" />
      <div
        ref={mark}
        className="absolute inset-0 grid place-items-center opacity-0"
      >
        <Logo asLink={false} showText={false} className="scale-150" />
      </div>
    </div>
  );
}
