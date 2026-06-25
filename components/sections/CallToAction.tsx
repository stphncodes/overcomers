import Image from "next/image";
import Button from "@/components/ui/Button";

interface CallToActionProps {
  title: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export default function CallToAction({
  title,
  subtitle,
  primary = { label: "Join Us Sunday", href: "/contact" },
  secondary = { label: "Give", href: "/give" },
}: CallToActionProps) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink py-20 text-center text-cream lg:py-24">
      {/* Atmospheric worship backdrop */}
      <Image
        src="/phone.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center opacity-30"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/70 to-ink/90" />
      <div className="radial-purple pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/75">
            {subtitle}
          </p>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href={primary.href} size="lg">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="secondary" size="lg">
            {secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
