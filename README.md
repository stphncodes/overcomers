# JCFOLOM — Overcomers Assembly

A modern, cinematic website for **Jesus Christ For Our Land Outreach Ministries
(JCFOLOM)** — also known as **Overcomers Assembly / Streams of Life**, Jalingo,
Taraba State, Nigeria. _A home for all · Advancing God's kingdom since 1995._

## Tech stack

- **Next.js 16** (App Router, React 19) — the project requested Next 15; the
  latest scaffold installs 16, which is a clean, fully App-Router-compatible
  superset. Everything is on the App Router as specified.
- **TypeScript** (strict) · **Tailwind CSS v4**
- **GSAP 3.15** + ScrollTrigger, TextPlugin, SplitText, DrawSVGPlugin
  (all free in GSAP ≥ 3.13) via the **`useGSAP()`** hook from `@gsap/react`
- **lucide-react** icons (brand icons are custom SVGs — lucide 1.x dropped them)
- **React Hook Form + Zod** for forms
- SEO: Metadata API, Open Graph, Twitter cards, JSON-LD `Church` schema,
  `sitemap.xml`, `robots.txt`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Project structure

```
app/
  layout.tsx            Root layout: fonts, metadata, JSON-LD, Navbar, Footer,
                        PageTransition curtain, WhatsApp FAB
  page.tsx              Home
  about|sermons|ministries|events|give|contact/page.tsx
  sitemap.ts · robots.ts · globals.css
components/
  layout/   Navbar, MobileMenu, Footer, PageTransition, WhatsAppFab
  sections/ Hero, QuickInfo, WelcomeSection, StatsBar, SermonFeature,
            MinistriesScroll, EventsSection, TestimonialsSlider,
            NewsletterSection, PageHero, HistoryTimeline, VisionMission,
            CoreValuesGrid, LeadershipGrid, SermonsView, EventsView,
            ScriptureBanner, GivingTiers, BuildingFund, ContactView, CallToAction
  ui/       Button, Card (3D tilt), SectionHeading, ParticleField,
            CrossSilhouette, Logo, SocialIcon, ImagePlaceholder
lib/
  constants.ts   Single source of truth for ALL church content
  animations.ts  Reusable GSAP presets + plugin registration
  types.ts · format.ts
public/images/   Drop real photos here (see images/README.md)
```

## Animation system

All scroll/entrance animation runs through `useGSAP()` (auto-cleanup) and is
gated by `prefers-reduced-motion`. Plugins are registered once in
`lib/animations.ts`. Highlights: SplitText hero reveal, Ken-Burns + gold-dust
particles, DrawSVG lines & stat rings, count-ups, pinned horizontal Ministries
scroll (desktop) with mobile swipe fallback, deck-of-cards Events fan-out,
crossfade testimonials, ripple giving tiers, Malachi typewriter, animated
floating form labels, page-transition curtain, and the WhatsApp heartbeat FAB.

## ⚠️ Placeholders to replace before going live

Edit `lib/constants.ts`:

- `CHURCH.phone` / `CHURCH.whatsapp` — real phone & WhatsApp number
- `CHURCH.email`, `CHURCH.url` — real email and production domain
- `BANK_DETAILS` — real bank name / account name / number
- `BUILDING_FUND` — real raised/goal figures
- `SERMONS[].youtubeId` — set to enable the embedded YouTube player
- `SOCIAL_LINKS` — real YouTube / Instagram URLs (Facebook is set)
- `TIMELINE`, `LEADERSHIP` — confirm dates/names with the church

Then add real **WebP** images to `public/images/` (see `public/images/README.md`)
and swap `<ImagePlaceholder />` for `next/image`. Wire the giving + contact +
newsletter forms to your payment/email provider (they are demo-only today).

## Deployment

Vercel-ready. Push to a Git repo, import into Vercel — no extra config needed.
Set the production domain on `CHURCH.url` so canonical URLs, OG tags, sitemap,
and robots point at the right host.
