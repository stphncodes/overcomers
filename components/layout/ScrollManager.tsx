"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/animations";

/**
 * Keeps ScrollTrigger positions accurate after layout settles. The pinned
 * Ministries section and web fonts change the document height after the
 * initial triggers are created, so we recompute a few times once things land.
 * (Deliberately not a tight ResizeObserver loop — that would fight the pin.)
 */
export default function ScrollManager() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    window.addEventListener("load", refresh);
    const timers = [
      window.setTimeout(refresh, 400),
      window.setTimeout(refresh, 1200),
    ];

    return () => {
      window.removeEventListener("load", refresh);
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
