import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label?: string;
  icon?: LucideIcon;
  className?: string;
  /** Light cream placeholder instead of the default purple. */
  tone?: "purple" | "cream";
}

/**
 * Intentional gradient placeholder used wherever a real photo will go.
 * Drop final WebP images into /public/images and swap these for <Image />.
 */
export default function ImagePlaceholder({
  label = "Photo",
  icon: Icon = ImageIcon,
  className = "",
  tone = "purple",
}: ImagePlaceholderProps) {
  const toneClass =
    tone === "purple"
      ? "from-purple-deep via-purple to-charcoal text-cream/70"
      : "from-cream via-white to-cream text-purple/50";
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${toneClass} ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative flex flex-col items-center gap-3">
        <Icon className="size-10 opacity-60" />
        <span className="text-xs font-medium uppercase tracking-[0.25em] opacity-70">
          {label}
        </span>
      </div>
    </div>
  );
}
