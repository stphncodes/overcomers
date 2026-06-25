"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees on each axis. */
  tilt?: number;
  /** Visual style. */
  variant?: "glass" | "solid" | "bare";
}

export default function Card({
  children,
  className = "",
  tilt = 8,
  variant = "glass",
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useRef<((v: number) => void) | null>(null);
  const rotY = useRef<((v: number) => void) | null>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      rotX.current = gsap.quickTo(ref.current, "rotateX", {
        duration: 0.5,
        ease: "power3.out",
      });
      rotY.current = gsap.quickTo(ref.current, "rotateY", {
        duration: 0.5,
        ease: "power3.out",
      });
    },
    { scope: ref },
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !rotX.current || !rotY.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.current(px * tilt * 2);
    rotX.current(-py * tilt * 2);
  };

  const handleEnter = () => {
    if (!ref.current || prefersReducedMotion()) return;
    gsap.to(ref.current, { scale: 1.03, duration: 0.4, ease: "power3.out" });
  };

  const handleLeave = () => {
    if (!ref.current || !rotX.current || !rotY.current) return;
    rotX.current(0);
    rotY.current(0);
    gsap.to(ref.current, { scale: 1, duration: 0.5, ease: "power3.out" });
  };

  const variantClass =
    variant === "glass"
      ? "glass"
      : variant === "solid"
        ? "bg-white shadow-xl shadow-purple/5 border border-purple/5"
        : "";

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={`rounded-card ${variantClass} ${className}`}
    >
      {children}
    </div>
  );
}
