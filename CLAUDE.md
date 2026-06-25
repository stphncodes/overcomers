# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing/brochure website for **JCFOLOM — Overcomers Assembly** (a church in
Jalingo, Taraba State, Nigeria). Static, content-driven, animation-heavy. There
is no backend, database, or auth — forms (newsletter, give, contact) are
demo-only and not wired to a provider.

## Commands

```bash
npm run dev      # dev server (Turbopack) at :3000
npm run build    # production build (Turbopack)
npm run start    # serve the production build
npm run lint     # ESLint — NOT run by `next build`, so run it explicitly
npx tsc --noEmit # typecheck (build also runs tsc; this is the standalone check)
```

There is **no test suite**. Verify changes by running the app and observing the
page. `next build` does its own TypeScript pass but does **not** gate on ESLint.

Stack: Next.js **16** (App Router) / React 19 / TypeScript strict / Tailwind
CSS **v4** / GSAP 3.15. (Spec said Next 15; the scaffold installs 16, a clean
App-Router superset.)

## Architecture

### Content is centralized — `lib/constants.ts`
Single source of truth for **all** site copy and data: church identity, nav
links, service times, socials, sermons, ministries, events, testimonials, core
values, history timeline, leadership, giving tiers, bank details, locations,
stats. Pages and sections import from here; **edit content here, not in JSX.**
`lib/types.ts` holds the matching interfaces; `lib/format.ts` has date/currency
helpers (dates are parsed as **UTC** to avoid timezone drift).

### Rendering pattern — server pages compose client sections
- `app/*/page.tsx` are **server components** that export page `metadata` and
  render section components. Keep them server-side.
- Anything with animation or interactivity is a `"use client"` component under
  `components/sections/` or `components/ui/`.
- Interactive pages (sermons, events, give, contact) split into a server
  `page.tsx` (metadata) + a client `*View.tsx` (state/filtering), so metadata
  stays on the server. Follow this split when adding interactive pages.
- `components/layout/*` (Navbar, MobileMenu, Footer, PageTransition,
  WhatsAppFab) are rendered once in `app/layout.tsx`.

### GSAP system — `lib/animations.ts`
This module registers **all** plugins (ScrollTrigger, TextPlugin, SplitText,
DrawSVGPlugin, useGSAP) once on import and re-exports `gsap`, `useGSAP`, the
plugins, and presets (`EASE`, `DUR`, `fadeUp`, `staggerUp`, `splitChars`,
`drawSvg`, `countUp`, `prefersReducedMotion`, `revealTrigger`).

Rules when touching animation:
- **Only import `lib/animations.ts` from `"use client"` components.** GSAP
  imports are SSR-safe (no DOM access at import), but the helpers must run in
  the browser.
- Run all animation inside `useGSAP(() => { ... }, { scope: ref })` — it
  auto-reverts tweens/ScrollTriggers on unmount. Re-run on prop/state change via
  the `dependencies` array.
- Every animation is gated by `prefersReducedMotion()`; preserve that.
- `SplitText` instances must be `.revert()`-ed in the cleanup function returned
  from the `useGSAP` callback (DOM splitting isn't auto-reverted).
- The pinned horizontal Ministries scroll (`MinistriesScroll.tsx`) uses
  `gsap.matchMedia` — pinned on ≥1024px, native swipe fallback below.
- `PageTransition.tsx` keys the curtain wipe off `usePathname()`.

GSAP ≥ 3.13 ships SplitText and DrawSVGPlugin for free (no Club license).

### Design system — `app/globals.css` (Tailwind v4)
Brand tokens live in the `@theme` block → utilities like `bg-purple`,
`text-gold`, `bg-cream`, `bg-charcoal`. Fonts: `font-display` (Playfair) and
`font-body` (Inter), wired via next/font CSS variables in `app/layout.tsx`.
Custom classes: `.glass` / `.glass-strong` (glassmorphism), `.grain` (hero
noise), `.text-gold-gradient`, `.radial-purple`, `.section-pad`, `.gold-rule`.
Visual rhythm = alternating dark (charcoal/purple) and light (cream/white)
sections.

### Icons & images
- **lucide-react 1.x removed brand icons.** Use `components/ui/SocialIcon.tsx`
  (custom SVGs) for facebook/youtube/instagram/whatsapp. Before importing any
  lucide icon, confirm it exists — a missing named export breaks the build.
- No real photos exist. `components/ui/ImagePlaceholder.tsx` stands in
  everywhere a photo goes; `public/images/README.md` lists the expected assets.
  `next.config.ts` already allows YouTube thumbnail hosts.

### SEO
Root `layout.tsx` defines the title template, Open Graph/Twitter, and JSON-LD
`Church` schema. Each page exports its own `metadata`. `app/sitemap.ts` and
`app/robots.ts` derive from `lib/constants.ts` — they use `CHURCH.url`, so set
that to the production domain before launch.

## Conventions
- ESLint config (`eslint.config.mjs`) intentionally disables
  `react/no-unescaped-entities` (church copy is full of apostrophes) and
  downgrades `react-hooks/exhaustive-deps` + `react-hooks/set-state-in-effect`
  to warnings (the latter for the deliberate client-mount "LIVE on Sunday"
  badge in `Navbar.tsx`).
- Client-only `new Date()` usage (e.g. the Sunday LIVE badge) goes in a
  `useEffect` to avoid hydration mismatch — keep date-dependent rendering off
  the server render path.

## Before going live
Replace placeholders in `lib/constants.ts` (phone, WhatsApp, email, `CHURCH.url`,
bank details, building-fund figures, sermon `youtubeId`s, social URLs), add real
WebP images, and connect the demo forms to a payment/email provider. See
`README.md` for the full checklist.
