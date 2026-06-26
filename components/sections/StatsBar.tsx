"use client";

import { useRef } from "react";
import {
  gsap,
  useGSAP,
  countUp,
  drawSvg,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations";
import { STATS } from "@/lib/constants";

export default function StatsBar() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      const cells = gsap.utils.toArray<HTMLElement>("[data-stat]");
      const reduce = prefersReducedMotion();

      cells.forEach((cell) => {
        const numEl = cell.querySelector<HTMLElement>("[data-count]");
        const ring = cell.querySelector<SVGElement>("[data-ring]");
        if (!numEl) return;
        const end = Number(numEl.dataset.value);
        const prefix = numEl.dataset.prefix ?? "";
        const suffix = numEl.dataset.suffix ?? "";

        if (reduce) return; // SSR text already shows final values

        const trigger = { trigger: cell, start: "top 85%" };

        countUp(numEl, end, {
          prefix,
          suffix,
          separators: false,
          duration: 2.2,
          scrollTrigger: trigger,
        });

        if (ring) {
          drawSvg(ring, {
            duration: 2,
            ease: EASE.smooth,
            scrollTrigger: trigger,
          });
        }
      });

      if (!reduce) {
        gsap.from(cells, {
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: EASE.smooth,
          stagger: 0.1,
          immediateRender: false,
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
      }
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-purple-deep py-16 text-cream sm:py-20"
    >
      <div className="radial-purple pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-10 px-5 sm:gap-8 sm:px-8 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            data-stat
            className="flex flex-col items-center text-center"
          >
            <div className="relative grid size-32 place-items-center sm:size-36">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 size-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />
                <circle
                  data-ring
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#d4a017"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col items-center">
                {stat.staticLabel && (
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-gold/80">
                    {stat.staticLabel}
                  </span>
                )}
                <span
                  data-count
                  data-value={stat.value}
                  data-prefix={stat.prefix ?? ""}
                  data-suffix={stat.suffix ?? ""}
                  className="font-display text-4xl font-black text-cream sm:text-5xl"
                >
                  {stat.prefix ?? ""}
                  {stat.value}
                  {stat.suffix ?? ""}
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-cream/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
