"use client";

import { useRef, useState } from "react";
import { Play, BookOpen, User, Calendar, ArrowRight } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { FEATURED_SERMON } from "@/lib/constants";
import { formatDate, formatDuration } from "@/lib/format";
import Button from "@/components/ui/Button";

export default function SermonFeature() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const sermon = FEATURED_SERMON;

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.from("[data-video]", {
        opacity: 0,
        scale: 0.94,
        y: 40,
        duration: 1,
        ease: EASE.expo,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from("[data-meta] > *", {
        opacity: 0,
        x: 40,
        duration: 0.7,
        ease: EASE.smooth,
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: "[data-meta]", start: "top 80%" },
      });

      // Pulsing glow ring on the play button.
      gsap.to("[data-pulse]", {
        scale: 1.35,
        opacity: 0,
        duration: 1.6,
        ease: "power1.out",
        repeat: -1,
      });
    },
    { scope: root },
  );

  return (
    <section
      id="watch"
      ref={root}
      className="grain relative overflow-hidden bg-charcoal py-20 lg:py-28"
    >
      <div className="radial-purple pointer-events-none absolute -right-40 top-0 size-[600px] opacity-40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Video */}
        <div
          data-video
          className="group relative aspect-video overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-black/50"
        >
          {playing && sermon.youtubeId ? (
            <iframe
              className="size-full"
              src={`https://www.youtube.com/embed/${sermon.youtubeId}?autoplay=1`}
              title={sermon.title}
              allow="accelerated-encoder; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => sermon.youtubeId && setPlaying(true)}
              className="relative grid size-full place-items-center bg-gradient-to-br from-purple via-purple-deep to-charcoal"
              aria-label={`Play sermon: ${sermon.title}`}
            >
              <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:26px_26px]" />
              <span className="absolute left-6 top-6 rounded-full bg-red-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                Latest Message
              </span>
              <span className="relative grid size-24 place-items-center">
                <span
                  data-pulse
                  className="absolute inset-0 rounded-full bg-gold/40"
                />
                <span className="relative grid size-20 place-items-center rounded-full bg-gold text-charcoal shadow-[0_0_40px_-4px_rgba(212,160,23,0.8)] transition-transform group-hover:scale-110">
                  <Play className="size-8 translate-x-0.5 fill-charcoal" />
                </span>
              </span>
              <span className="absolute bottom-6 left-6 right-6 text-left">
                <span className="font-display text-xl font-bold text-cream sm:text-2xl">
                  {sermon.title}
                </span>
                <span className="mt-1 block text-sm text-cream/70">
                  {formatDuration(sermon.durationMinutes)} ·{" "}
                  {formatDate(sermon.date)}
                </span>
              </span>
            </button>
          )}
        </div>

        {/* Meta */}
        <div data-meta>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-6 bg-gold/70" /> Featured Sermon
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl">
            {sermon.title}
          </h2>
          <p className="mt-4 leading-relaxed text-cream/70">
            {sermon.description}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-cream/80">
            <li className="flex items-center gap-3">
              <BookOpen className="size-4 text-gold" /> {sermon.scripture}
            </li>
            <li className="flex items-center gap-3">
              <User className="size-4 text-gold" /> {sermon.speaker}
            </li>
            <li className="flex items-center gap-3">
              <Calendar className="size-4 text-gold" /> {formatDate(sermon.date)}
            </li>
          </ul>
          <div className="mt-8">
            <Button href="/sermons" icon={ArrowRight}>
              All Sermons
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
