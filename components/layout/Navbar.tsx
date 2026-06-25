"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Radio } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations";
import { NAV_LINKS } from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const logoWrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const underline = useRef<HTMLSpanElement>(null);

  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLive, setIsLive] = useState(false);

  // LIVE on Sundays — computed on client to avoid hydration mismatch.
  useEffect(() => {
    setIsLive(new Date().getDay() === 0);
  }, []);

  // Track scroll position.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Shrink / frost the bar on scroll (GSAP).
  useGSAP(
    () => {
      gsap.to(bar.current, {
        paddingTop: scrolled ? 10 : 22,
        paddingBottom: scrolled ? 10 : 22,
        backgroundColor: scrolled ? "rgba(26,26,46,0.72)" : "rgba(26,26,46,0)",
        borderColor: scrolled ? "rgba(212,160,23,0.18)" : "rgba(212,160,23,0)",
        boxShadow: scrolled
          ? "0 16px 40px -24px rgba(0,0,0,0.8)"
          : "0 0 0 rgba(0,0,0,0)",
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(logoWrap.current, {
        scale: scrolled ? 0.88 : 1,
        duration: 0.5,
        ease: "power3.out",
      });
    },
    { dependencies: [scrolled] },
  );

  // Sliding underline under the active link.
  useGSAP(
    () => {
      const move = () => {
        if (!list.current || !underline.current) return;
        const active = list.current.querySelector<HTMLElement>(
          `[data-href="${pathname}"]`,
        );
        if (!active) {
          gsap.to(underline.current, { opacity: 0, duration: 0.2 });
          return;
        }
        gsap.to(underline.current, {
          x: active.offsetLeft,
          width: active.offsetWidth,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
        });
      };
      move();
      window.addEventListener("resize", move);
      return () => window.removeEventListener("resize", move);
    },
    { dependencies: [pathname] },
  );

  return (
    <>
      <header ref={header} className="fixed inset-x-0 top-0 z-[100]">
        <div
          ref={bar}
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 ${
            scrolled ? "backdrop-blur-xl" : ""
          }`}
          style={{
            borderBottom: "1px solid rgba(212,160,23,0)",
            paddingTop: 22,
            paddingBottom: 22,
          }}
        >
          <div ref={logoWrap} className="origin-left">
            <Logo dark />
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:block">
            <ul ref={list} className="relative flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      data-href={link.href}
                      className={`relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                        active ? "text-gold" : "text-cream/85 hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <span
                ref={underline}
                className="pointer-events-none absolute -bottom-2 left-0 h-0.5 rounded-full bg-gold opacity-0"
                style={{ width: 0 }}
              />
            </ul>
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            {isLive && (
              <a
                href="#watch"
                className="hidden items-center gap-2 rounded-full border border-red-500/40 bg-red-500/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-300 sm:inline-flex"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-red-500" />
                </span>
                Live
              </a>
            )}
            <Button href="/give" size="sm" className="hidden sm:inline-flex">
              Give
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              icon={Radio}
              className="hidden xl:inline-flex"
            >
              Join Us Sunday
            </Button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
