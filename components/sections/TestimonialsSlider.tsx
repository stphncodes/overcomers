"use client";

import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { TESTIMONIALS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const DURATION = 5; // seconds per slide

export default function TestimonialsSlider() {
  const root = useRef<HTMLElement>(null);
  const fillTween = useRef<gsap.core.Tween | null>(null);
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const count = TESTIMONIALS.length;

  // Auto-advance.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % count);
    }, DURATION * 1000);
    return () => window.clearInterval(id);
  }, [count]);

  useGSAP(
    () => {
      if (!root.current) return;
      const slides = gsap.utils.toArray<HTMLElement>("[data-slide]");
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]");
      const reduce = prefersReducedMotion();

      // Crossfade slides.
      slides.forEach((s, i) => {
        gsap.to(s, {
          opacity: i === active ? 1 : 0,
          xPercent: i === active ? 0 : i < active ? -5 : 5,
          duration: reduce ? 0 : 0.9,
          ease: "power2.inOut",
          pointerEvents: i === active ? "auto" : "none",
        });
      });

      // Pagination fill sweep on the active dot.
      fills.forEach((f, i) => {
        if (i !== active) gsap.set(f, { clipPath: "inset(0 100% 0 0)" });
      });
      const activeFill = fills[active];
      if (activeFill && !reduce) {
        gsap.set(activeFill, { clipPath: "inset(0 100% 0 0)" });
        fillTween.current = gsap.to(activeFill, {
          clipPath: "inset(0 0% 0 0)",
          duration: DURATION,
          ease: "none",
        });
      } else if (activeFill) {
        gsap.set(activeFill, { clipPath: "inset(0 0% 0 0)" });
      }
    },
    { scope: root, dependencies: [active] },
  );

  const handleEnter = () => {
    paused.current = true;
    fillTween.current?.pause();
  };
  const handleLeave = () => {
    paused.current = false;
    fillTween.current?.resume();
  };

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-charcoal py-20 lg:py-28"
    >
      <div className="radial-purple pointer-events-none absolute left-1/2 top-0 size-[700px] -translate-x-1/2 opacity-40" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionHeading
          dark
          eyebrow="Stories of Grace"
          title="One family,"
          highlight="countless testimonies"
        />

        <div
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="relative mt-10 min-h-[24rem] sm:mt-12 sm:min-h-[17rem]"
        >
          <Quote className="mx-auto mb-5 size-10 text-gold/50 sm:mb-6 sm:size-12" />
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={t.id}
              data-slide
              className="absolute inset-x-0 top-14 mx-auto sm:top-16"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <p className="font-display text-xl font-medium leading-relaxed text-cream sm:text-2xl lg:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-7">
                <span className="block font-display text-lg font-bold text-gold">
                  {t.name}
                </span>
                <span className="text-sm uppercase tracking-[0.2em] text-cream/55">
                  {t.role}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-3">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/15"
            >
              <span
                data-fill
                className="absolute inset-0 block rounded-full bg-gold"
                style={{ clipPath: "inset(0 100% 0 0)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
