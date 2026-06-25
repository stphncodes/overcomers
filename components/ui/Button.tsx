import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const BASE =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide transition-all duration-300 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:opacity-50 disabled:pointer-events-none";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-charcoal shadow-[0_10px_30px_-8px_rgba(212,160,23,0.6)] hover:shadow-[0_14px_40px_-6px_rgba(212,160,23,0.75)] hover:-translate-y-0.5",
  secondary:
    "border border-gold/60 text-gold hover:border-gold hover:bg-gold/10 hover:-translate-y-0.5",
  light:
    "bg-cream text-purple shadow-lg shadow-black/10 hover:bg-white hover:-translate-y-0.5",
  ghost: "text-white/90 hover:text-gold",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}

type AsLink = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">;

type AsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = AsLink | AsButton;

function Inner({
  icon: Icon,
  iconPosition = "right",
  children,
}: Pick<BaseProps, "icon" | "iconPosition" | "children">) {
  return (
    <>
      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {Icon && iconPosition === "left" && (
        <Icon className="size-[1.1em] transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      <span className="relative z-10">{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon className="size-[1.1em] transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );
}

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...rest } = props as AsLink;
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <Link href={href} className={classes} {...externalProps} {...rest}>
        <Inner icon={icon} iconPosition={iconPosition}>
          {children}
        </Inner>
      </Link>
    );
  }

  const { ...rest } = props as AsButton;
  return (
    <button className={classes} {...rest}>
      <Inner icon={icon} iconPosition={iconPosition}>
        {children}
      </Inner>
    </button>
  );
}
