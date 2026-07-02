
# ANEXAS Premium Corporate Website — Build Plan

This is a very large scope (25+ unique pages, Arabic RTL, 9 ad landing pages, blog system, corporate lead funnel). I'll ship it in phases so each phase is reviewable and deployable, rather than dumping everything in one turn (which produces shallow, look-alike pages).

## Phase 1 — Foundation & Homepage (this turn if approved)

**Design system**
- Premium enterprise tokens in `src/styles.css`: deep navy primary, slate neutrals, gold accent, medical blue variant for healthcare pages, generous spacing scale, soft shadows, rounded-2xl radii.
- Typography: Inter/Geist-style modern sans via `<link>` in `__root.tsx`.
- Reusable primitives: `TrustBar`, `StatCounter`, `SectionHeader`, `CtaBand`, `StickyCta`, `WhatsAppWidget`, `LeadForm`, `ExitIntentModal`, `LogoCloud`.
- SEO helpers: per-route `head()` with title/desc/OG, Organization + Course JSON-LD helpers.

**Homepage** (`/`) with the exact section flow you specified:
Hero → trust bar (500K+, 20+ yrs, global) → trusted-by logo cloud → global reach → awards strip → featured courses → why ANEXAS → corporate solutions → career growth → learning journey → success stories → trainer spotlight → upcoming workshops → free certifications tripwire → testimonials → blog teaser → CTA band → footer. Sticky CTA + WhatsApp widget + exit-intent.

**Global chrome**
- Header with mega-menu (Courses, Corporate, Resources, About), language switcher (EN/AR placeholder).
- Footer with full sitemap, offices (India + GCC), accreditations.
- `robots.txt` + dynamic `sitemap.xml` route.

## Phase 2 — Core institutional pages
About, Awards & Recognition, Corporate Training (LinkedIn-ad optimized, discovery-call CTA), Corporate Consulting, Contact, Careers, Testimonials, Success Stories.

## Phase 3 — Course ad landing pages (independent SEO + conversion)
Six Sigma, CPHQ, PMP, Power BI, Python, AI, ML, Data Science, Cloud. Each with its own hero, roadmap, curriculum, trainer, FAQs, lead form, sticky CTA, exit intent, Course schema.

## Phase 4 — All Courses index + Blog + Resources
Course catalog with filters, blog list + article template with Article schema, downloadable resources gate.

## Phase 5 — Arabic RTL
`/ar/six-sigma`, `/ar/cphq` with full RTL layout, Arabic typography (IBM Plex Sans Arabic), translated content, RTL forms, Arabic meta.

## Phase 6 — Integrations & polish
Lead form wiring (Lovable Cloud table + email), Calendly embed, WhatsApp deep links, analytics/GTM hooks, exit-intent, Lighthouse pass.

## Technical notes
- TanStack Start file-based routes under `src/routes/`; leaf-only `og:image`, canonical, JSON-LD per page.
- Lead capture: Lovable Cloud (Supabase) table `leads` with RLS + `service_role` insert via server function; enable in Phase 2 when the first form ships.
- No LMS aesthetic: editorial hero, magazine-grade section rhythm, executive photography style placeholders generated via imagegen.
- Content is extracted from anexas.net (offerings, trust factors you listed, trainer credentials) — not scraped design.

## Questions before I start Phase 1
1. **Scope of this turn** — confirm you want me to start with Phase 1 (foundation + homepage) and iterate, rather than attempt everything at once (which will produce lower quality).
2. **Design direction** — should I generate 3 rendered design directions for the homepage first so you can pick the visual language, or proceed with my recommended direction (deep navy + gold, editorial/Deloitte-Academy feel)?
3. **Lead form destination** — enable Lovable Cloud now to persist leads + email notifications, or stub the forms until Phase 2?
4. **WhatsApp / Calendly** — do you have the WhatsApp business number and Calendly link to wire in, or use placeholders?

Reply with answers (or just "go, start Phase 1 with directions") and I'll begin.
