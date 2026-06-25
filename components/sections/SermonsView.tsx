"use client";

import { useMemo, useRef, useState } from "react";
import { Play, Download, BookOpen, User, Clock } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { SERMONS } from "@/lib/constants";
import type { SermonCategory } from "@/lib/types";
import { formatDate, formatDuration } from "@/lib/format";

const FILTERS: ("All" | SermonCategory)[] = [
  "All",
  "Sunday",
  "Bible Study",
  "Special",
];
const PER_PAGE = 6;

export default function SermonsView() {
  const root = useRef<HTMLDivElement>(null);
  const gridTop = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [page, setPage] = useState(0);

  const filtered = useMemo(
    () => (filter === "All" ? SERMONS : SERMONS.filter((s) => s.category === filter)),
    [filter],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = useMemo(
    () => filtered.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE),
    [filtered, page],
  );

  // Fly-in (alternating sides) + play-ring pulse whenever the visible set changes.
  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-sermon]", {
        opacity: 0,
        x: (i: number) => (i % 2 === 0 ? -100 : 100),
        y: 24,
        duration: 0.7,
        ease: EASE.expo,
        stagger: 0.08,
      });
      gsap.to("[data-pulse]", {
        scale: 1.4,
        opacity: 0,
        duration: 1.6,
        ease: "power1.out",
        repeat: -1,
      });
    },
    { scope: root, dependencies: [filter, page] },
  );

  const changeFilter = (f: (typeof FILTERS)[number]) => {
    setFilter(f);
    setPage(0);
  };

  const goToPage = (p: number) => {
    setPage(p);
    const top = (gridTop.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 110;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={root} className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => changeFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "border-transparent bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-charcoal shadow-lg shadow-gold/30"
                  : "border-purple/15 text-charcoal/70 hover:border-gold hover:text-gold-deep"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div ref={gridTop} className="scroll-mt-28" />

        {/* Grid */}
        <div className="mt-12 grid gap-7 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {current.map((s) => (
            <article
              key={s.id}
              data-sermon
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-purple/10 bg-white shadow-lg shadow-purple/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple/15"
            >
              {/* Thumbnail */}
              <div className="relative grid aspect-video place-items-center overflow-hidden bg-gradient-to-br from-purple via-purple-deep to-charcoal">
                <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:24px_24px]" />
                <span className="absolute left-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-charcoal">
                  {s.category}
                </span>
                <button
                  type="button"
                  aria-label={`Play ${s.title}`}
                  className="relative grid size-16 place-items-center"
                >
                  <span data-pulse className="absolute inset-0 rounded-full bg-gold/40" />
                  <span className="relative grid size-14 place-items-center rounded-full bg-gold text-charcoal shadow-lg transition-transform group-hover:scale-110">
                    <Play className="size-6 translate-x-0.5 fill-charcoal" />
                  </span>
                </button>
                <span className="absolute bottom-3 right-4 flex items-center gap-1 text-xs font-medium text-cream/80">
                  <Clock className="size-3.5" /> {formatDuration(s.durationMinutes)}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold text-charcoal">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/60">
                  {s.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-charcoal/70">
                  <li className="flex items-center gap-2">
                    <BookOpen className="size-4 text-gold-deep" /> {s.scripture}
                  </li>
                  <li className="flex items-center gap-2">
                    <User className="size-4 text-gold-deep" /> {s.speaker}
                  </li>
                </ul>
                <div className="mt-5 flex items-center justify-between border-t border-purple/10 pt-4">
                  <span className="text-xs font-medium uppercase tracking-wider text-charcoal/45">
                    {formatDate(s.date)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Play sermon"
                      className="grid size-9 place-items-center rounded-full bg-purple text-cream transition-colors hover:bg-purple-deep"
                    >
                      <Play className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Download sermon"
                      className="grid size-9 place-items-center rounded-full border border-purple/20 text-purple transition-colors hover:border-gold hover:text-gold-deep"
                    >
                      <Download className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={page === i}
                className={`size-11 rounded-full text-sm font-semibold transition-all ${
                  page === i
                    ? "bg-purple text-cream shadow-lg shadow-purple/30"
                    : "border border-purple/15 text-charcoal/70 hover:border-gold hover:text-gold-deep"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
