"use client";

import { useRef } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { LEADERSHIP, FACEBOOK_LEADER } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import SocialIcon from "@/components/ui/SocialIcon";

export default function LeadershipGrid() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      // immediateRender:false keeps the cards visible until the trigger fires,
      // so they can never get stuck hidden if ScrollTrigger positions are stale.
      gsap.fromTo(
        "[data-leader]",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: EASE.expo,
          stagger: 0.14,
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: { trigger: "[data-leader-grid]", start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-pad relative overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Those Who Serve"
          title="Our"
          highlight="leadership"
          subtitle="Shepherds with a heart to see you grow, flourish, and find your place in God's family."
        />
        <div
          data-leader-grid
          className="mt-14 grid gap-8 [perspective:1200px] md:grid-cols-3"
        >
          {LEADERSHIP.map((leader, i) => (
            <div key={leader.name} data-leader>
              <Card variant="solid" tilt={7} className="h-full overflow-hidden p-0">
                <div className="relative aspect-[4/3] [transform:translateZ(30px)]">
                  {leader.image ? (
                    <Image
                      src={leader.image}
                      alt={`${leader.name}, ${leader.role}`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-[55%_18%]"
                    />
                  ) : (
                    <ImagePlaceholder
                      label={leader.name}
                      icon={User}
                      className="size-full"
                    />
                  )}
                  {i === 0 && (
                    <a
                      href={FACEBOOK_LEADER}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on Facebook`}
                      className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-purple shadow-lg transition-colors hover:bg-gold hover:text-charcoal"
                    >
                      <SocialIcon name="facebook" className="size-4" />
                    </a>
                  )}
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl font-bold text-charcoal">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gold-deep">
                    {leader.role}
                  </p>
                  <p className="mt-4 leading-relaxed text-charcoal/65">
                    {leader.bio}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
