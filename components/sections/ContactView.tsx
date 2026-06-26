"use client";

import { useRef } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { CHURCH, LOCATIONS, SOCIAL_LINKS, SERVICE_TIMES } from "@/lib/constants";
import SocialIcon from "@/components/ui/SocialIcon";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  message: z.string().min(10, "A little more detail, please"),
});
type FormValues = z.infer<typeof schema>;

/* ---- Floating-label field ---- */
function FloatingField({
  label,
  type = "text",
  textarea = false,
  registration,
  error,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  registration: UseFormRegisterReturn;
  error?: string;
}) {
  const labelRef = useRef<HTMLLabelElement>(null);

  const dur = prefersReducedMotion() ? 0 : 0.25;
  const floatUp = () =>
    gsap.to(labelRef.current, {
      y: -22,
      scale: 0.78,
      color: "#a87d10",
      duration: dur,
      ease: "power2.out",
    });
  const floatDown = () =>
    gsap.to(labelRef.current, {
      y: 0,
      scale: 1,
      color: "rgba(26,26,46,0.45)",
      duration: dur,
      ease: "power2.out",
    });

  const fieldClass =
    "peer w-full rounded-xl border border-purple/15 bg-cream px-4 pt-6 pb-2 text-charcoal outline-none transition-colors focus:border-gold";

  return (
    <div className="relative">
      <label
        ref={labelRef}
        className="pointer-events-none absolute left-4 top-4 origin-left text-charcoal/45"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={5}
          {...registration}
          onFocus={floatUp}
          onBlur={(e) => {
            registration.onBlur(e);
            if (!e.target.value) floatDown();
          }}
          className={`${fieldClass} resize-none`}
        />
      ) : (
        <input
          type={type}
          {...registration}
          onFocus={floatUp}
          onBlur={(e) => {
            registration.onBlur(e);
            if (!e.target.value) floatDown();
          }}
          className={fieldClass}
        />
      )}
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default function ContactView() {
  const root = useRef<HTMLElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-contact-card]", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: EASE.expo,
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    { scope: root },
  );

  const rubberBand = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, {
      keyframes: { scale: [1, 1.4, 0.9, 1.12, 1] },
      duration: 0.6,
      ease: "power1.inOut",
    });
  };

  return (
    <section ref={root} className="section-pad bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Form */}
        <div
          data-contact-card
          className="rounded-[1.75rem] border border-purple/10 bg-cream p-7 shadow-xl shadow-purple/5 sm:p-9"
        >
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">
            Send us a message
          </h2>
          <p className="mt-2 text-charcoal/60">
            We'd love to hear from you. Reach out and a member of our team will
            respond soon.
          </p>

          {isSubmitSuccessful ? (
            <div className="mt-8 flex flex-col items-center justify-center gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-10 text-center">
              <CheckCircle2 className="size-12 text-gold" />
              <p className="font-display text-xl font-bold text-charcoal">
                Message sent!
              </p>
              <p className="max-w-xs text-charcoal/65">
                Thank you for reaching out. We'll be in touch shortly.
              </p>
              <button
                onClick={() => reset()}
                className="text-sm font-medium text-gold-deep underline-offset-4 hover:underline"
              >
                Send another
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit(() => reset({ name: "", email: "", message: "" }, { keepIsSubmitted: true }))}
              className="mt-8 space-y-6"
            >
              <FloatingField
                label="Your name"
                registration={register("name")}
                error={errors.name?.message}
              />
              <FloatingField
                label="Email address"
                type="email"
                registration={register("email")}
                error={errors.email?.message}
              />
              <FloatingField
                label="How can we help?"
                textarea
                registration={register("message")}
                error={errors.message?.message}
              />
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple to-purple-deep px-7 py-4 font-medium text-cream shadow-lg shadow-purple/30 transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Send Message
                <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>

        {/* Contact details + socials */}
        <div data-contact-card className="space-y-6">
          <div className="rounded-[1.75rem] border border-purple/10 bg-cream p-7 sm:p-8">
            <h3 className="font-display text-xl font-bold text-charcoal">
              Reach us directly
            </h3>
            <ul className="mt-5 space-y-4 text-charcoal/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                {CHURCH.address}
              </li>
              <li>
                <a
                  href={CHURCH.phoneHref}
                  className="flex gap-3 transition-colors hover:text-gold-deep"
                >
                  <Phone className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                  {CHURCH.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CHURCH.email}`}
                  className="flex gap-3 transition-colors hover:text-gold-deep"
                >
                  <Mail className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                  {CHURCH.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                <span>
                  {SERVICE_TIMES.map((s) => `${s.day} ${s.time}`).join(" · ")}
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-[1.75rem] border border-purple/10 bg-cream p-7 sm:p-8">
            <h3 className="font-display text-xl font-bold text-charcoal">
              Follow the family
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  onMouseEnter={rubberBand}
                  className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-purple to-purple-deep text-cream transition-colors hover:from-gold hover:to-gold-deep hover:text-charcoal"
                >
                  <SocialIcon name={s.key} className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Location cards + maps */}
      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              data-contact-card
              className="overflow-hidden rounded-[1.75rem] border border-purple/10 bg-cream shadow-lg shadow-purple/5"
            >
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid aspect-[16/7] place-items-center overflow-hidden bg-gradient-to-br from-purple via-purple-deep to-charcoal"
              >
                <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:32px_32px]" />
                <span className="relative flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-purple shadow-lg transition-transform group-hover:scale-105">
                  <MapPin className="size-4" /> View on Google Maps
                  <ExternalLink className="size-3.5" />
                </span>
              </a>
              <div className="p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  {loc.role}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-charcoal">
                  {loc.name}
                </h3>
                <p className="mt-2 text-charcoal/65">
                  {loc.address}
                  <br />
                  {loc.city}, {loc.state}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
