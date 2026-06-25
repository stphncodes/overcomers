/* ============================================================
   Reusable GSAP presets & helpers for JCFOLOM.
   IMPORTANT: only import this module from "use client" components.
   GSAP itself is SSR-import-safe (it guards all window access),
   but the helpers that touch the DOM must run inside useGSAP/useEffect.
   ============================================================ */

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

let registered = false;

/** Register every GSAP plugin used across the site. Idempotent + SSR-safe. */
export function registerGsap() {
  if (registered) return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin, SplitText, DrawSVGPlugin);
  gsap.config({ nullTargetWarn: false });
  registered = true;
}

// Register on import (safe on server — no DOM access happens here).
registerGsap();

export { gsap, ScrollTrigger, TextPlugin, SplitText, DrawSVGPlugin, useGSAP };

/* ---------------------------- Tokens ---------------------------- */

export const EASE = {
  /** Smooth deceleration — default for reveals. */
  smooth: "power2.out",
  /** Stronger ease for hero/emphasis. */
  expo: "expo.out",
  /** Springy overshoot for CTAs / pop-ins. */
  spring: "back.out(1.6)",
  /** Big elastic bounce — use sparingly. */
  elastic: "elastic.out(1, 0.55)",
  /** Linear for scrubbed scroll. */
  none: "none",
} as const;

export const DUR = {
  fast: 0.4,
  base: 0.75,
  slow: 1.15,
  hero: 1.4,
} as const;

/* ---------------------------- Guards ---------------------------- */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* --------------------------- Presets ---------------------------- */

/** Fade + rise in. Returns the tween so callers can compose timelines. */
export function fadeUp(
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
): gsap.core.Tween {
  return gsap.from(targets, {
    y: 48,
    opacity: 0,
    duration: DUR.base,
    ease: EASE.smooth,
    ...vars,
  });
}

/** Staggered reveal of a group of elements (cards, list items, etc.). */
export function staggerUp(
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
): gsap.core.Tween {
  return gsap.from(targets, {
    y: 60,
    opacity: 0,
    duration: DUR.base,
    ease: EASE.smooth,
    stagger: 0.12,
    ...vars,
  });
}

/**
 * Split an element into chars (and words) for letter-by-letter reveals.
 * Caller is responsible for calling `.revert()` in the GSAP cleanup.
 */
export function splitChars(
  target: Element,
  type: "chars" | "words" | "chars,words" | "lines" = "chars",
): SplitText {
  return new SplitText(target, {
    type,
    // wrap each line in a masking element so letters slide up cleanly
    linesClass: "split-line",
  });
}

/** DrawSVG a stroke from 0% to 100%. */
export function drawSvg(
  target: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
): gsap.core.Tween {
  return gsap.fromTo(
    target,
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: DUR.slow, ease: EASE.smooth, ...vars },
  );
}

/**
 * Count a number up to `end`, writing into `el.textContent` each frame.
 * Returns the tween (often attached to a ScrollTrigger by the caller).
 */
export function countUp(
  el: HTMLElement,
  end: number,
  opts: {
    duration?: number;
    prefix?: string;
    suffix?: string;
    separators?: boolean;
  } & gsap.TweenVars = {},
): gsap.core.Tween {
  const { duration = 2, prefix = "", suffix = "", separators = true, ...rest } = opts;
  const counter = { value: 0 };
  const format = (n: number) => {
    const rounded = Math.round(n);
    const str = separators ? rounded.toLocaleString("en-US") : String(rounded);
    return `${prefix}${str}${suffix}`;
  };
  el.textContent = format(0);
  return gsap.to(counter, {
    value: end,
    duration,
    ease: EASE.smooth,
    onUpdate: () => {
      el.textContent = format(counter.value);
    },
    ...rest,
  });
}

/** Standard ScrollTrigger config for "reveal when it enters the viewport". */
export function revealTrigger(
  trigger: Element,
  overrides: ScrollTrigger.Vars = {},
): ScrollTrigger.Vars {
  return {
    trigger,
    start: "top 80%",
    toggleActions: "play none none none",
    ...overrides,
  };
}

/** Refresh ScrollTrigger after fonts load + on resize (prevents offset bugs). */
export function refreshOnReady(): () => void {
  if (typeof window === "undefined") return () => {};
  const refresh = () => ScrollTrigger.refresh();

  // After web fonts settle, positions can shift — recompute.
  if (typeof document !== "undefined" && "fonts" in document) {
    document.fonts.ready.then(refresh).catch(() => {});
  }

  const ro = new ResizeObserver(() => refresh());
  ro.observe(document.body);

  return () => ro.disconnect();
}
