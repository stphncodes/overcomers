"use client";

import { useRef } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import {
  CHURCH,
  NAV_LINKS,
  SERVICE_TIMES,
  SOCIAL_LINKS,
  COPYRIGHT_YEAR,
} from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcon";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-fcol]", {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root },
  );

  const rubberBand = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, {
      keyframes: { scale: [1, 1.4, 0.9, 1.12, 1] },
      duration: 0.6,
      ease: "power1.inOut",
    });
  };

  return (
    <footer
      ref={root}
      className="relative overflow-hidden bg-ink text-cream/80"
    >
      <div className="radial-purple pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 opacity-40" />
      <div className="gold-rule" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        {/* Brand */}
        <div data-fcol className="space-y-5">
          <Logo dark />
          <p className="max-w-xs text-sm leading-relaxed text-cream/65">
            {CHURCH.mission}
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                onMouseEnter={rubberBand}
                className="grid size-10 place-items-center rounded-full border border-white/12 text-cream transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
              >
                <SocialIcon name={s.key} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div data-fcol className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Explore
          </h3>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-cream/70 transition-colors hover:text-gold"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service times */}
        <div data-fcol className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Gather With Us
          </h3>
          <ul className="space-y-3 text-sm">
            {SERVICE_TIMES.map((s) => (
              <li key={s.name} className="text-cream/70">
                <span className="block font-medium text-cream">{s.name}</span>
                <span>
                  {s.day} · {s.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div data-fcol className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Visit / Contact
          </h3>
          <ul className="space-y-4 text-sm text-cream/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{CHURCH.address}</span>
            </li>
            <li>
              <a
                href={CHURCH.phoneHref}
                className="flex gap-3 transition-colors hover:text-gold"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
                {CHURCH.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CHURCH.email}`}
                className="flex gap-3 transition-colors hover:text-gold"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                {CHURCH.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream/55 sm:flex-row sm:px-8">
          <p>
            © {COPYRIGHT_YEAR} {CHURCH.shortName} – {CHURCH.aka}. All Rights
            Reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
            <span>
              {CHURCH.city}, {CHURCH.state}, {CHURCH.country}
            </span>
            <span className="hidden sm:inline">·</span>
            <a
              href="https://www.facebook.com/profile.php?id=61555039127267"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/80 transition-colors hover:text-gold"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
