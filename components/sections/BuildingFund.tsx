"use client";

import { useRef } from "react";
import { Building2 } from "lucide-react";
import {
  gsap,
  useGSAP,
  countUp,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations";
import { BUILDING_FUND } from "@/lib/constants";
import { formatNaira } from "@/lib/format";

export default function BuildingFund() {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const raisedEl = useRef<HTMLSpanElement>(null);

  const pct = Math.round((BUILDING_FUND.raised / BUILDING_FUND.goal) * 100);

  useGSAP(
    () => {
      if (!root.current) return;
      const reduce = prefersReducedMotion();
      const trigger = { trigger: root.current, start: "top 78%" };

      if (fill.current) {
        if (reduce) {
          gsap.set(fill.current, { scaleX: pct / 100 });
        } else {
          gsap.fromTo(
            fill.current,
            { scaleX: 0 },
            {
              scaleX: pct / 100,
              duration: 1.8,
              ease: EASE.expo,
              scrollTrigger: trigger,
            },
          );
        }
      }

      if (raisedEl.current && !reduce) {
        countUp(raisedEl.current, BUILDING_FUND.raised, {
          prefix: "₦",
          duration: 2,
          scrollTrigger: trigger,
        });
      }
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-charcoal py-20 text-cream lg:py-24"
    >
      <div className="radial-purple pointer-events-none absolute -left-40 top-0 size-[500px] opacity-40" />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/25">
              <Building2 className="size-7" />
            </span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                Building Project
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {BUILDING_FUND.label}
              </h2>
            </div>
          </div>
          <span className="font-display text-4xl font-black text-gold-gradient">
            {pct}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-8 h-5 w-full overflow-hidden rounded-full bg-white/10">
          <span
            ref={fill}
            className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <p className="text-cream/70">
            <span ref={raisedEl} className="font-display text-xl font-bold text-cream">
              {formatNaira(BUILDING_FUND.raised)}
            </span>{" "}
            raised
          </p>
          <p className="text-cream/55">
            Goal: {formatNaira(BUILDING_FUND.goal)}
          </p>
        </div>
      </div>
    </section>
  );
}
