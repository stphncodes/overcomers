"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CHURCH } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function WelcomeSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;

      gsap.fromTo(
        "[data-reveal-img]",
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: EASE.expo,
          immediateRender: false,
          scrollTrigger: { trigger: "[data-reveal-img]", start: "top 80%" },
        },
      );
      gsap.from("[data-welcome-text] > *", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: EASE.smooth,
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: "[data-welcome-text]", start: "top 78%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="relative">
          <div
            data-reveal-img
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple/20"
          >
            <Image
              src="/jesse.jpg"
              alt={`${CHURCH.leader}, ${CHURCH.leaderRole}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[55%_15%]"
            />
          </div>
          {/* floating credential card */}
          <div className="glass-strong absolute -bottom-6 -right-2 max-w-[14rem] rounded-2xl p-5 sm:-right-6">
            <p className="font-display text-lg font-bold text-cream">
              {CHURCH.leader}
            </p>
            <p className="mt-1 text-sm text-gold">{CHURCH.leaderRole}</p>
          </div>
          <div className="absolute -left-4 -top-4 -z-10 size-32 rounded-full bg-gold/20 blur-2xl" />
        </div>

        {/* Text */}
        <div data-welcome-text>
          <SectionHeading
            align="left"
            eyebrow="A Word of Welcome"
            title="You're not a visitor here —"
            highlight="you're family."
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            <p>
              For over thirty years, God has been building something beautiful in
              Northeastern Nigeria — a community of genuine believers who love
              Jesus and love people. We are more than a church; we are one big
              family in Christ.
            </p>
            <p>
              Whether you are exploring faith for the first time or looking for a
              place to call home, there is room at this table for you. Come as you
              are. You belong here.
            </p>
          </div>
          <p className="mt-6 font-display text-2xl italic text-purple">
            — {CHURCH.leader}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/about">Our Story</Button>
            <Button href="/contact" variant="secondary">
              Plan a Visit
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
