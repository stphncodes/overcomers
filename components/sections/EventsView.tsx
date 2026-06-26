"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin, CalendarDays } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { EVENTS, SERVICE_TIMES } from "@/lib/constants";
import { dateParts, formatDate } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function EventsView() {
  const root = useRef<HTMLElement>(null);
  // Default to June 2026 (the current month of this build).
  const [cursor, setCursor] = useState({ year: 2026, month: 5 });

  const eventsByDay = useMemo(() => {
    const map = new Map<string, number>();
    EVENTS.forEach((e) => map.set(e.date, (map.get(e.date) ?? 0) + 1));
    return map;
  }, []);

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(cursor.year, cursor.month, 1));
    const startWeekday = first.getUTCDay();
    const daysInMonth = new Date(
      Date.UTC(cursor.year, cursor.month + 1, 0),
    ).getUTCDate();
    const out: (number | null)[] = [];
    for (let i = 0; i < startWeekday; i++) out.push(null);
    for (let d = 1; d <= daysInMonth; d++) out.push(d);
    return out;
  }, [cursor]);

  const iso = (d: number) =>
    `${cursor.year}-${String(cursor.month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const move = (delta: number) => {
    setCursor((c) => {
      const m = c.month + delta;
      if (m < 0) return { year: c.year - 1, month: 11 };
      if (m > 11) return { year: c.year + 1, month: 0 };
      return { ...c, month: m };
    });
  };

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      // One-shot reveal; immediateRender:false keeps cards visible until the
      // trigger fires so they can never get stuck blank.
      gsap.fromTo(
        "[data-event-card]",
        {
          opacity: 0,
          y: 70,
          rotation: (i: number) => (i % 2 === 0 ? -5 : 5),
          scale: 0.9,
          transformOrigin: "bottom center",
        },
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-deck]",
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Calendar */}
          <div className="rounded-[1.75rem] border border-purple/10 bg-white p-6 shadow-xl shadow-purple/5 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-charcoal">
                {MONTH_NAMES[cursor.month]} {cursor.year}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => move(-1)}
                  aria-label="Previous month"
                  className="grid size-10 place-items-center rounded-full border border-purple/15 text-purple transition-colors hover:border-gold hover:text-gold-deep"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  onClick={() => move(1)}
                  aria-label="Next month"
                  className="grid size-10 place-items-center rounded-full border border-purple/15 text-purple transition-colors hover:border-gold hover:text-gold-deep"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((w) => (
                <span
                  key={w}
                  className="pb-2 text-xs font-semibold uppercase tracking-wider text-charcoal/40"
                >
                  {w}
                </span>
              ))}
              {cells.map((d, i) => {
                const has = d !== null && eventsByDay.has(iso(d));
                return (
                  <div
                    key={i}
                    className={`relative grid aspect-square place-items-center rounded-xl text-sm ${
                      d === null
                        ? ""
                        : has
                          ? "bg-gradient-to-br from-purple to-purple-deep font-bold text-cream"
                          : "text-charcoal/70 hover:bg-purple/5"
                    }`}
                  >
                    {d}
                    {has && (
                      <span className="absolute bottom-1.5 size-1.5 rounded-full bg-gold" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Recurring schedule */}
            <div className="mt-8 border-t border-purple/10 pt-6">
              <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-deep">
                <CalendarDays className="size-4" /> Weekly Rhythm
              </h4>
              <ul className="mt-4 space-y-3">
                {SERVICE_TIMES.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center justify-between rounded-xl bg-cream px-4 py-3 text-sm"
                  >
                    <span className="font-medium text-charcoal">{s.name}</span>
                    <span className="text-charcoal/60">
                      {s.day} · {s.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Event deck */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Mark Your Calendar"
              title="Upcoming"
              highlight="events"
            />
            <div data-deck className="mt-10 space-y-5 [perspective:1200px]">
              {EVENTS.map((event) => {
                const d = dateParts(event.date);
                return (
                  <article
                    key={event.id}
                    data-event-card
                    className="group flex gap-5 rounded-[1.5rem] border border-purple/10 bg-white p-5 shadow-lg shadow-purple/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple/15 sm:p-6"
                  >
                    <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-purple to-purple-deep text-cream">
                      <span className="text-[0.6rem] font-semibold uppercase tracking-widest text-gold">
                        {d.weekday}
                      </span>
                      <span className="text-3xl font-bold leading-none">
                        {d.day}
                      </span>
                      <span className="text-[0.6rem] font-semibold uppercase tracking-widest text-gold">
                        {d.month}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-charcoal">
                          {event.title}
                        </h3>
                        {event.recurring && (
                          <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-gold-deep">
                            Weekly
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/60">
                        {event.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-charcoal/70">
                        <span className="flex items-center gap-1.5">
                          <Clock className="size-4 text-gold-deep" /> {event.time}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="size-4 text-gold-deep" />{" "}
                          {event.location}
                        </span>
                        <span className="hidden items-center gap-1.5 text-charcoal/45 sm:flex">
                          {formatDate(event.date)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
