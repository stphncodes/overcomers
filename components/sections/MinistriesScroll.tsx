"use client";

import { useRef } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations";
import { MINISTRIES } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function MinistriesScroll() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!section.current || !track.current) return;

      const mm = gsap.matchMedia();

      // Desktop: pin the section and scrub the track horizontally.
      mm.add("(min-width: 1024px)", () => {
        const trackEl = track.current!;
        const getDistance = () => trackEl.scrollWidth - window.innerWidth;

        const horiz = gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            refreshPriority: 1,
          },
        });

        // Background fades purple -> charcoal across the scroll.
        gsap.fromTo(
          section.current,
          { backgroundColor: "#4b0082" },
          {
            backgroundColor: "#1a1a2e",
            ease: "none",
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: true,
            },
          },
        );

        // Each ministry icon spins 360° as its card enters the viewport,
        // driven by the horizontal container animation.
        gsap.utils.toArray<HTMLElement>("[data-mcard]").forEach((card) => {
          const icon = card.querySelector("[data-micon]");
          if (!icon) return;
          gsap.fromTo(
            icon,
            { rotate: 0 },
            {
              rotate: 360,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: horiz,
                start: "left 85%",
                end: "left 35%",
                scrub: true,
              },
            },
          );
        });

        return () => {
          gsap.set(trackEl, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      className="relative bg-purple text-cream lg:h-screen lg:overflow-hidden"
    >
      <div
        ref={track}
        className="flex flex-nowrap items-stretch gap-6 px-5 py-16 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto sm:px-8 lg:h-full lg:items-center lg:py-0"
      >
        {/* Intro panel */}
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center sm:w-[420px]">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-6 bg-gold/70" /> Get Involved
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
            Find your place in the <span className="text-gold-gradient">family</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-cream/75">
            There is a community for every season of life. Explore our ministries
            and discover where you belong.
          </p>
          <p className="mt-6 hidden items-center gap-2 text-sm text-cream/60 lg:flex">
            <ArrowRight className="size-4 text-gold" /> Keep scrolling
          </p>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream/60 lg:hidden">
            <ArrowDown className="size-4 text-gold" /> Swipe to explore
          </p>
        </div>

        {/* Ministry cards */}
        {MINISTRIES.map((m) => (
          <article
            key={m.id}
            data-mcard
            className="glass flex w-[80vw] shrink-0 snap-start flex-col rounded-[1.75rem] p-8 sm:w-[360px] lg:h-[70vh] lg:max-h-[540px]"
          >
            <span
              data-micon
              className="grid size-16 place-items-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/25"
            >
              <m.icon className="size-8" />
            </span>
            <span className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gold/80">
              {m.tagline}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold">{m.name}</h3>
            <p className="mt-4 flex-1 leading-relaxed text-cream/70">
              {m.description}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-cream/60">
              <span className="size-1.5 rounded-full bg-gold" /> {m.meets}
            </span>
          </article>
        ))}

        {/* CTA panel */}
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center sm:w-[360px]">
          <h3 className="font-display text-3xl font-bold leading-tight">
            Ready to take a step?
          </h3>
          <p className="mt-4 leading-relaxed text-cream/75">
            We would love to help you connect. Reach out and we will guide you to
            the right ministry for you.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/ministries">All Ministries</Button>
            <Button href="/contact" variant="secondary">
              Connect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
