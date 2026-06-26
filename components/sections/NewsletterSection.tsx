"use client";

import { useRef, useState } from "react";
import { useForm, type SubmitErrorHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, Mail } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/animations";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
});
type FormValues = z.infer<typeof schema>;

export default function NewsletterSection() {
  const root = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-news]", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root },
  );

  // Reads the form element from the submit event (not a render-time ref).
  const shake: SubmitErrorHandler<FormValues> = (_errors, event) => {
    if (prefersReducedMotion()) return;
    const form = event?.target as HTMLFormElement | undefined;
    if (!form) return;
    gsap.fromTo(
      form,
      { x: 0 },
      {
        keyframes: { x: [-12, 12, -9, 9, -5, 5, 0] },
        duration: 0.5,
        ease: "power2.out",
      },
    );
  };

  const onValid = () => {
    setDone(true);
    reset();
  };

  return (
    <section
      ref={root}
      className="grain relative overflow-hidden bg-gradient-to-br from-purple via-purple-deep to-charcoal py-20 text-cream lg:py-24"
    >
      <div className="radial-purple pointer-events-none absolute -bottom-40 right-0 size-[500px] opacity-50" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span
          data-news
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
        >
          <span className="h-px w-6 bg-gold/70" /> Stay Connected
        </span>
        <h2
          data-news
          className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
        >
          Never miss a moment of what God is doing
        </h2>
        <p data-news className="mx-auto mt-5 max-w-xl text-cream/75">
          Join our family newsletter for sermons, events, and encouragement
          delivered straight to your inbox.
        </p>

        {done ? (
          <div
            data-news
            className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 rounded-2xl border border-gold/30 bg-gold/10 px-6 py-5 text-cream"
          >
            <CheckCircle2 className="size-6 text-gold" />
            <span>You&apos;re in! Welcome to the family.</span>
          </div>
        ) : (
          <form
            data-news
            noValidate
            onSubmit={handleSubmit(onValid, shake)}
            className="mx-auto mt-10 max-w-md"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-cream/40" />
                <input
                  type="email"
                  placeholder="your@email.com"
                  aria-label="Email address"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                  className="w-full rounded-full border border-white/15 bg-white/5 py-4 pl-12 pr-4 text-cream placeholder:text-cream/40 outline-none transition-colors focus:border-gold focus:bg-white/10"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-7 py-4 font-medium text-charcoal shadow-[0_10px_30px_-8px_rgba(212,160,23,0.6)] transition-transform hover:-translate-y-0.5"
              >
                Subscribe
                <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
            {errors.email && (
              <p className="mt-3 text-left text-sm text-red-300 sm:pl-4">
                {errors.email.message}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
