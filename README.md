# SBT Websites & Services — Agency Website

A premium, single-page marketing site for **SBT Websites & Services**, positioning SBT as a
complete digital branding, marketing, advertising and business setup agency.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**
and **React Three Fiber**. No backend, database, or environment variables required — the
entire site is statically exported (`output: "export"`), so it deploys on Vercel with zero
configuration.

## Tech stack

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS
- Framer Motion (scroll reveals, magnetic buttons, animated counters, parallax process line)
- React Three Fiber + drei (3D wireframe hero visual)
- Lucide icons

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

```bash
npm run build      # static export written to /out
```

## Deploying to Vercel

1. Push this repository to GitHub (already done on the `claude/sbt-agency-website-8a57lm` branch).
2. Import the repo in Vercel. No environment variables are required.
3. Vercel will detect Next.js automatically and deploy the static export. Done.

## ⚠️ Before going live — replace placeholder content

Real business details were not provided, so the following are clearly marked
**placeholders** in `lib/constants.ts` (`SITE` object) and must be replaced:

| Field | Location |
| --- | --- |
| Phone number | `SITE.phone` / `SITE.phoneHref` |
| WhatsApp number | `SITE.whatsappNumber` (E.164 digits only, no `+` or spaces) |
| Email address | `SITE.email` |
| Address / service area | `SITE.address` |
| Production domain | `SITE.url` (used for canonical URL, sitemap, Open Graph, JSON-LD) |
| Social links | `SITE.social` (Instagram, Facebook, LinkedIn, X, TikTok) |

Also replace before launch:

- **Testimonials** — `TESTIMONIALS` in `lib/constants.ts` currently holds clearly-labelled
  placeholder quotes. Swap in real client testimonials (with permission).
- **Portfolio / Our Work** — `PORTFOLIO_ITEMS` in `lib/constants.ts` are labelled
  "Sample Concept" placeholder projects (no real client work was supplied). Replace with
  real case studies, screenshots and links once available.
- **Package pricing** — `PACKAGES` intentionally show "Pricing available on request" per
  the brief (no prices were supplied). Add real pricing if/when you want it public.

## Project structure

```
app/                Route, layout, metadata, sitemap.ts, robots.ts, OG/icon image routes
components/          One component per homepage section
components/ui/       Shared primitives (Button, Reveal, SectionHeading, SpotlightCard, Counter)
components/three/    React Three Fiber hero scene
lib/constants.ts     All copy, nav links, services, packages, contact placeholders in one place
lib/utils.ts         cn() class-merge helper
```

## Notes

- The contact form has no backend: "Request a Quote" opens a pre-filled `mailto:` draft and
  "Chat on WhatsApp" opens a pre-filled WhatsApp conversation — both fully functional without
  a server.
- SEO: per-page metadata, Open Graph/Twitter images generated at build time, JSON-LD
  `ProfessionalService` schema, `sitemap.xml` and `robots.txt` are all included.
