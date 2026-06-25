"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { NAV_LINKS, SOCIAL_LINKS, CHURCH } from "@/lib/constants";
import SocialIcon from "@/components/ui/SocialIcon";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Lock body scroll while open + close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useGSAP(
    () => {
      if (!root.current) return;
      const links = root.current.querySelectorAll("[data-mlink]");

      if (prefersReducedMotion()) {
        gsap.set(panel.current, { xPercent: open ? 0 : 100 });
        gsap.set(backdrop.current, {
          opacity: open ? 1 : 0,
          display: open ? "block" : "none",
        });
        gsap.set(root.current, { pointerEvents: open ? "auto" : "none" });
        gsap.set(links, { opacity: 1, x: 0 });
        return;
      }

      if (open) {
        gsap.set(root.current, { pointerEvents: "auto" });
        const tl = gsap.timeline();
        tl.set(backdrop.current, { display: "block" })
          .to(backdrop.current, { opacity: 1, duration: 0.3, ease: "power2.out" })
          .fromTo(
            panel.current,
            { xPercent: 100 },
            { xPercent: 0, duration: 0.55, ease: "power4.out" },
            0,
          )
          .from(
            links,
            {
              x: 48,
              opacity: 0,
              stagger: 0.07,
              duration: 0.45,
              ease: "power3.out",
            },
            0.18,
          );
      } else {
        const tl = gsap.timeline();
        tl.to(panel.current, { xPercent: 100, duration: 0.4, ease: "power3.in" })
          .to(backdrop.current, { opacity: 0, duration: 0.3 }, 0)
          .set(root.current, { pointerEvents: "none" })
          .set(backdrop.current, { display: "none" });
      }
    },
    { dependencies: [open], scope: root },
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[105] lg:hidden"
      style={{ pointerEvents: "none" }}
    >
      <div
        ref={backdrop}
        onClick={onClose}
        className="absolute inset-0 bg-ink/70 opacity-0 backdrop-blur-sm"
        style={{ display: "none" }}
      />
      <div
        ref={panel}
        className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-purple-deep grain shadow-2xl"
        style={{ transform: "translateX(100%)" }}
      >
        <div className="radial-purple pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex items-center justify-between p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Menu
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="relative flex flex-1 flex-col gap-1 px-6 pt-4">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                data-mlink
                className={`group flex items-center justify-between border-b border-white/5 py-4 font-display text-2xl transition-colors ${
                  active ? "text-gold" : "text-cream hover:text-gold"
                }`}
              >
                {link.label}
                <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            );
          })}
        </nav>

        <div className="relative space-y-5 p-6">
          <a
            href={CHURCH.phoneHref}
            data-mlink
            className="flex items-center gap-3 text-sm text-cream/80"
          >
            <Phone className="size-4 text-gold" />
            {CHURCH.phone}
          </a>
          <div data-mlink className="flex items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <SocialIcon name={s.key} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
