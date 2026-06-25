import Link from "next/link";
import Image from "next/image";
import { CHURCH } from "@/lib/constants";

interface LogoProps {
  /** Show wordmark text alongside the monogram. */
  showText?: boolean;
  /** Light text for dark backgrounds. */
  dark?: boolean;
  className?: string;
  /** Render as a plain element (no link) — used inside the page-transition curtain. */
  asLink?: boolean;
}

function Mark() {
  return (
    <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-[0_6px_20px_-6px_rgba(212,160,23,0.7)] ring-1 ring-gold/40">
      <Image
        src="/logo.jpg"
        alt={`${CHURCH.aka} logo`}
        fill
        sizes="44px"
        className="object-cover"
        priority
      />
    </span>
  );
}

export default function Logo({
  showText = true,
  dark = true,
  className = "",
  asLink = true,
}: LogoProps) {
  const inner = (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-bold tracking-tight ${
              dark ? "text-cream" : "text-charcoal"
            }`}
          >
            {CHURCH.shortName}
          </span>
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.25em] text-gold">
            {CHURCH.aka}
          </span>
        </span>
      )}
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link href="/" aria-label={`${CHURCH.shortName} home`} className="shrink-0">
      {inner}
    </Link>
  );
}
