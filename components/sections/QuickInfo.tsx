"use client";

import { useRef } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CHURCH } from "@/lib/constants";

const ITEMS = [
  {
    icon: Clock,
    label: "Sunday Worship",
    value: "8:00 AM & 10:00 AM",
  },
  {
    icon: MapPin,
    label: "Find Us",
    value: `${CHURCH.branch}`,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: CHURCH.phone,
    href: CHURCH.phoneHref,
  },
];

export default function QuickInfo() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-info]", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: EASE.expo,
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 90%" },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative z-20 -mt-px bg-ink">
      <div className="mx-auto grid max-w-7xl gap-px overflow-hidden border-y border-white/8 sm:grid-cols-3">
        {ITEMS.map((item) => {
          const Inner = (
            <>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/25">
                <item.icon className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-[0.2em] text-gold/80">
                  {item.label}
                </span>
                <span className="mt-1 block font-display text-lg text-cream">
                  {item.value}
                </span>
              </span>
            </>
          );
          return item.href ? (
            <a
              key={item.label}
              href={item.href}
              data-info
              className="flex items-center gap-4 px-6 py-8 transition-colors hover:bg-white/[0.03] sm:justify-center"
            >
              {Inner}
            </a>
          ) : (
            <div
              key={item.label}
              data-info
              className="flex items-center gap-4 px-6 py-8 sm:justify-center"
            >
              {Inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}
