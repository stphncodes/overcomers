"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, CHURCH } from "@/lib/constants";
import SocialIcon from "@/components/ui/SocialIcon";
import Button from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Slide-in mobile menu. Open/close is driven purely by CSS transitions toggled
 * from the `open` prop — robust and predictable (no GSAP revert races). Links
 * stagger in via per-item transition-delay.
 */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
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

  return (
    <div
      className={`fixed inset-0 z-[110] lg:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        className={`grain absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-purple-deep shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="radial-purple pointer-events-none absolute inset-0 opacity-60" />

        {/* Header */}
        <div className="relative flex items-center justify-between px-6 py-5">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-cream/15 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Nav links (staggered) */}
        <nav className="relative flex flex-1 flex-col gap-0.5 overflow-y-auto px-6 pt-2">
          {NAV_LINKS.map((link, i) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                style={{ transitionDelay: open ? `${140 + i * 55}ms` : "0ms" }}
                className={`group flex items-center justify-between border-b border-cream/5 py-4 font-display text-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                } ${active ? "text-gold" : "text-cream hover:text-gold"}`}
              >
                {link.label}
                <ArrowUpRight
                  className={`size-5 transition-all duration-300 ${
                    active
                      ? "text-gold"
                      : "-translate-x-2 text-cream/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="relative space-y-5 border-t border-cream/10 p-6">
          <Button href="/give" onClick={onClose} className="w-full justify-center">
            Give
          </Button>
          <a
            href={CHURCH.phoneHref}
            className="flex items-center gap-3 text-sm text-cream/80 transition-colors hover:text-gold"
          >
            <Phone className="size-4 text-gold" />
            {CHURCH.phone}
          </a>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full border border-cream/15 text-cream transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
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
