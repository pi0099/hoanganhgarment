# Project Blueprint

This project is a production-ready Next.js website starter that you can quickly customize using your real client brief.

## 1) Website structure

- `src/app`: App Router entry (`layout.tsx`, `page.tsx`, global styles)
- `src/components/ui`: Reusable UI primitives (`Container`, `FadeIn`, `SectionHeading`)
- `src/components/sections`: Homepage sections (Hero, Features, Process, CTA, Footer)
- `src/data`: Single source of truth for website content (`site-content.ts`)
- `src/types`: Type-safe content contracts (`site.ts`)
- `docs`: Delivery docs and implementation strategy

## 2) Component structure

- `HeroSection`: positioning, value proposition, CTA, trust metrics
- `FeaturesSection`: core value blocks with reusable card pattern
- `ProcessSection`: timeline/roadmap blocks for delivery process
- `CtaSection`: conversion-focused bottom section
- `SiteFooter`: legal and launch status area

Shared components:
- `Container`: keeps consistent max-width and horizontal spacing
- `FadeIn`: standardized animation wrapper using Framer Motion
- `SectionHeading`: unified heading + description pattern

## 3) Design direction

- Visual style: modern premium with clean white surfaces and soft indigo accent gradients
- Typography: strong hierarchy, high contrast, readable line length
- Spacing: 4/6/8-based rhythm for visual consistency
- Interaction: subtle motion (fade/slide) with restrained timing
- Accessibility: semantic sectioning, focus-visible states, scalable typography
- Performance: minimal dependencies, server-first rendering, small animation footprint

## 4) Homepage layout

1. Hero (value proposition + CTA + social proof)
2. Features (3 key capability cards)
3. Process (4-step delivery roadmap)
4. Final CTA (conversion-focused action area)
5. Footer (project status + brand text)

## 5) Full implementation plan

### Phase 1 — Discovery and content
- Replace placeholder content in `src/data/site-content.ts` with real client information.
- Define audience, conversion goal, and key messaging hierarchy.
- Confirm final sitemap and sections needed beyond homepage.

### Phase 2 — Visual system
- Build color roles, spacing scale, and typography tokens.
- Expand UI primitives (`Button`, `Badge`, `Card`, `Input`) from existing base.
- Validate responsive behavior from mobile-first breakpoints upward.

### Phase 3 — Page and feature implementation
- Add remaining pages (About, Services, Contact, Blog if needed).
- Convert content blocks into reusable, data-driven sections.
- Add forms, analytics events, and success state UX.

### Phase 4 — SEO and performance hardening
- Add structured data (JSON-LD) and complete metadata per route.
- Optimize images with `next/image`, lazy loading, and proper sizes.
- Run Lighthouse and Web Vitals checks and tune bottlenecks.

### Phase 5 — QA and release
- Accessibility pass (keyboard navigation, focus order, contrast).
- Cross-browser/device verification.
- CI checks: lint, type-check, build.
- Deploy to Vercel and monitor post-launch metrics.

## Client project info template

Copy this template and replace placeholders:

```txt
Client Name:
Industry:
Target Audience:
Primary Goal:
Secondary Goals:
Core Services/Products:
Tone of Voice:
Brand Colors:
Key Competitors:
Required Pages:
Conversion Actions (CTA):
SEO Keywords:
Deadline:
```
