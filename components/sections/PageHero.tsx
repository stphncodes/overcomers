"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import ParticleField from "@/components/ui/ParticleField";
import CrossSilhouette from "@/components/ui/CrossSilhouette";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Current page label for the breadcrumb. */
  crumb: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumb,
}: PageHeroProps) {
  const root = useRef<HTMLElement>(null);

  // Title words rendered as real spans (no runtime SplitText) so the heading is
  // always complete in the DOM and survives React StrictMode + HMR.
  const words = title.trim().split(/\s+/);

  useGSAP(
    () => {
      if (!root.current) return;
      if (prefersReducedMotion()) {
        gsap.set("[data-ph], [data-ph-word]", { opacity: 1 });
        return;
      }
      // Reveal pre-hidden containers, then animate in (plays on mount).
      gsap.set("[data-ph]", { opacity: 1 });
      const tl = gsap.timeline({ defaults: { ease: EASE.expo } });
      tl.from("[data-ph-crumb]", { opacity: 0, y: 16, duration: 0.6 })
        .from(
          "[data-ph-word]",
          {
            opacity: 0,
            yPercent: 120,
            rotateX: -85,
            transformOrigin: "50% 100%",
            transformPerspective: 700,
            stagger: 0.08,
            duration: 0.8,
            clearProps: "transform",
          },
          "-=0.2",
        )
        .from("[data-ph-rule]", { scaleX: 0, duration: 0.7 }, "-=0.4")
        .from("[data-ph-sub]", { opacity: 0, y: 20, duration: 0.7 }, "-=0.4");
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative isolate flex min-h-[58vh] items-end overflow-hidden bg-charcoal pb-14 pt-32"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,#3a0a63_0%,#1a1a2e_60%,#0d0d18_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink" />
      </div>
      <CrossSilhouette className="absolute right-[8%] top-1/2 h-[60%] -translate-y-1/2" />
      <ParticleField count={18} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <nav
          data-ph
          data-ph-crumb
          className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-cream/55 opacity-0"
        >
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-gold/60" />
          <span className="text-gold">{crumb}</span>
        </nav>

        <p
          data-ph
          className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold opacity-0"
        >
          {eyebrow}
        </p>
        <h1
          className="max-w-4xl font-display text-[clamp(2.25rem,8.5vw,3rem)] font-black leading-[1.02] text-cream [perspective:700px] sm:text-6xl sm:leading-[0.98] lg:text-7xl"
        >
          {words.map((w, i) => (
            <span key={`w-${i}`} data-ph-word className="mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
        </h1>
        <span
          data-ph-rule
          className="mt-6 block h-1 w-24 origin-left rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold-deep"
        />
        {subtitle && (
          <p
            data-ph
            data-ph-sub
            className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75 opacity-0"
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
