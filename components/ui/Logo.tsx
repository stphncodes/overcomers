import Link from "next/link";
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
    <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold-soft via-gold to-gold-deep shadow-[0_6px_20px_-6px_rgba(212,160,23,0.7)]">
      {/* monogram cross */}
      <svg viewBox="0 0 24 24" className="size-6 text-purple-deep" fill="currentColor">
        <rect x="10" y="3" width="4" height="18" rx="1" />
        <rect x="5" y="8" width="14" height="4" rx="1" />
      </svg>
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
