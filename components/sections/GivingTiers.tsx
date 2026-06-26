"use client";

import { useRef, useState } from "react";
import { Heart, Copy, Check, CheckCircle2, Landmark } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/animations";
import { GIVING_TIERS, BANK_DETAILS } from "@/lib/constants";
import { formatNaira } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";

type Frequency = "one-time" | "monthly";

export default function GivingTiers() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string>(GIVING_TIERS[1].id);
  const [amount, setAmount] = useState<number>(GIVING_TIERS[1].amount);
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (!root.current || prefersReducedMotion()) return;
      gsap.from("[data-tier]", {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.6,
        ease: EASE.spring,
        stagger: 0.08,
        immediateRender: false,
        scrollTrigger: { trigger: "[data-tier-grid]", start: "top 82%" },
      });
    },
    { scope: root },
  );

  const burst = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (let i = 0; i < 3; i++) {
      const circle = document.createElement("span");
      circle.className = "pointer-events-none absolute z-0 rounded-full bg-gold/40";
      Object.assign(circle.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: "12px",
        height: "12px",
        transform: "translate(-50%, -50%)",
      });
      btn.appendChild(circle);
      gsap.to(circle, {
        scale: 16 + i * 6,
        opacity: 0,
        duration: 0.8 + i * 0.12,
        ease: "power2.out",
        onComplete: () => circle.remove(),
      });
    }
  };

  const pickTier = (e: React.MouseEvent<HTMLButtonElement>, id: string, amt: number) => {
    burst(e);
    setSelected(id);
    setAmount(amt);
  };

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section ref={root} className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Partner With Us"
          title="Sow into the"
          highlight="kingdom"
          subtitle="Your generosity fuels worship, outreach, discipleship, and the building of God's house. Every gift matters."
        />

        {/* Tiers */}
        <div
          data-tier-grid
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {GIVING_TIERS.map((tier) => {
            const active = selected === tier.id;
            return (
              <button
                key={tier.id}
                data-tier
                onClick={(e) => pickTier(e, tier.id, tier.amount)}
                className={`relative overflow-hidden rounded-[1.5rem] border p-7 text-left transition-all duration-300 ${
                  active
                    ? "border-gold bg-gradient-to-br from-purple to-purple-deep text-cream shadow-2xl shadow-purple/30"
                    : "border-purple/10 bg-white text-charcoal hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl"
                }`}
              >
                <span
                  className={`relative z-10 text-xs font-semibold uppercase tracking-[0.2em] ${
                    active ? "text-gold" : "text-gold-deep"
                  }`}
                >
                  {tier.label}
                </span>
                <span className="relative z-10 mt-3 block font-display text-3xl font-black">
                  {formatNaira(tier.amount)}
                </span>
                <span
                  className={`relative z-10 mt-3 block text-sm leading-relaxed ${
                    active ? "text-cream/75" : "text-charcoal/60"
                  }`}
                >
                  {tier.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Form + bank details */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[1.75rem] border border-purple/10 bg-white p-7 shadow-xl shadow-purple/5 sm:p-9">
            {done ? (
              <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                <CheckCircle2 className="size-14 text-gold" />
                <h3 className="mt-5 font-display text-2xl font-bold text-charcoal">
                  Thank you for your generosity!
                </h3>
                <p className="mt-3 max-w-sm text-charcoal/65">
                  Your {frequency === "monthly" ? "monthly " : ""}gift of{" "}
                  {formatNaira(amount)} helps advance God&apos;s kingdom. A
                  confirmation will follow shortly.
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="mt-6 text-sm font-medium text-gold-deep underline-offset-4 hover:underline"
                >
                  Give again
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
                className="space-y-6"
              >
                <h3 className="font-display text-2xl font-bold text-charcoal">
                  Give online
                </h3>

                {/* Frequency */}
                <div className="inline-flex rounded-full border border-purple/15 p-1">
                  {(["one-time", "monthly"] as Frequency[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFrequency(f)}
                      className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors ${
                        frequency === f
                          ? "bg-purple text-cream"
                          : "text-charcoal/60 hover:text-charcoal"
                      }`}
                    >
                      {f.replace("-", " ")}
                    </button>
                  ))}
                </div>

                {/* Amount */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-charcoal/70">
                    Amount (₦)
                  </label>
                  <input
                    type="number"
                    min={100}
                    value={amount}
                    onChange={(e) => {
                      setAmount(Number(e.target.value));
                      setSelected("");
                    }}
                    className="w-full rounded-xl border border-purple/15 bg-cream px-4 py-3 text-lg font-semibold text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    aria-label="Full name"
                    className="w-full rounded-xl border border-purple/15 bg-cream px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full rounded-xl border border-purple/15 bg-cream px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-7 py-4 font-medium text-charcoal shadow-[0_10px_30px_-8px_rgba(212,160,23,0.6)] transition-transform hover:-translate-y-0.5"
                >
                  <Heart className="size-5 fill-charcoal" />
                  Give {formatNaira(amount || 0)}
                </button>
                <p className="text-center text-xs text-charcoal/45">
                  Demo form — connect your payment provider to go live.
                </p>
              </form>
            )}
          </div>

          {/* Bank details */}
          <div className="rounded-[1.75rem] border border-purple/10 bg-gradient-to-br from-charcoal to-ink p-7 text-cream sm:p-9">
            <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/25">
              <Landmark className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">
              Bank transfer
            </h3>
            <p className="mt-2 text-sm text-cream/60">
              Prefer to give directly? Use the details below.
            </p>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-cream/50">Bank</dt>
                <dd className="mt-1 font-medium text-cream">
                  {BANK_DETAILS.bankName}
                </dd>
              </div>
              <div>
                <dt className="text-cream/50">Account name</dt>
                <dd className="mt-1 font-medium text-cream">
                  {BANK_DETAILS.accountName}
                </dd>
              </div>
              <div>
                <dt className="text-cream/50">Account number</dt>
                <dd className="mt-1 flex items-center gap-3">
                  <span className="font-display text-lg font-bold tracking-wider text-gold">
                    {BANK_DETAILS.accountNumber}
                  </span>
                  <button
                    onClick={copyAccount}
                    aria-label="Copy account number"
                    className="grid size-8 place-items-center rounded-lg border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    {copied ? (
                      <Check className="size-4 text-gold" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
