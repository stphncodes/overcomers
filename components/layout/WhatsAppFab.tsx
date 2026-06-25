"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";
import { CHURCH } from "@/lib/constants";
import SocialIcon from "@/components/ui/SocialIcon";

export default function WhatsAppFab() {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.to(ref.current, {
        keyframes: { scale: [1, 1.14, 1, 1.14, 1] },
        duration: 1.4,
        ease: "power1.inOut",
        repeat: -1,
        repeatDelay: 1.6,
      });
    },
    { scope: ref },
  );

  return (
    <a
      ref={ref}
      href={`https://wa.me/${CHURCH.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[90] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition-transform hover:scale-110"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366] opacity-40 blur-md" />
      <SocialIcon name="whatsapp" className="size-7" />
    </a>
  );
}
