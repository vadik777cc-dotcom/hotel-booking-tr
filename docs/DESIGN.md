---
name: Rumeli Konak
description: Istanbul Bosphorus boutique — editorial light, stone white, strait blue + copper CTA
colors:
  bg: "oklch(1 0 0)"
  surface: "oklch(0.97 0.006 250)"
  ink: "oklch(0.22 0.04 250)"
  muted: "oklch(0.48 0.025 250)"
  strait: "oklch(0.42 0.12 250)"
  strait-light: "oklch(0.88 0.015 240)"
  copper: "oklch(0.52 0.14 45)"
  copper-hover: "oklch(0.46 0.13 45)"
  patina: "oklch(0.45 0.086 170)"
  on-fill: "oklch(0.99 0 0)"
typography:
  display:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0"
rounded:
  sm: "0.5rem"
  md: "1rem"
  pill: "999px"
spacing:
  section-y: "clamp(4rem, 8vw, 7rem)"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.on-fill}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.copper-hover}"
    textColor: "{colors.on-fill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.strait}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
  book-island:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.25rem"
---

# Design System: Rumeli Konak

## Overview

**Creative North Star: "The Rumeli Quay"**

Afternoon on the European Bosphorus shore — stone quay, linen shade, ferry at a murmur. The site is editorial light: pure white body, photography carries warmth, type and UI stay quiet until the copper CTA asks for a talep. Design serves direct booking as relationship, not OTA discount panic.

**Key Characteristics:**
- Full palette — white body, strait blue identity, copper conversion, patina accents
- Source Serif 4 + Figtree pairing (reflex-reject passed)
- Book path ≤3 clicks: hero island, sticky bar, 2-step modal
- Motion 6/10 — transform + opacity only, reduced-motion respected
- Four locales with first-class AR RTL

**Rejected:** navy-gold fintech luxury · cream/sand AI body · section eyebrows · hero metrics · identical card grids · Liquid Glass defaults · ui-ux-pro-max palette

## Colors

Stone white field with Bosphorus depth in type accents and copper for action.

### Primary
- **Bosphorus Strait** (oklch(0.42 0.12 250)): Logo, headlines, ghost button borders, active gallery ring. The water at distance — not a navy SaaS primary.

### Secondary
- **Ferry Deck Copper** (oklch(0.52 0.14 45)): All primary CTAs — book, submit, mobile sticky. Hover deepens to oklch(0.46 0.13 45). White label on fill.

### Tertiary
- **Oxidized Patina** (oklch(0.45 0.086 170)): Live price, links, WhatsApp chip outline. Seed-185 accent — ≤10% of surface.

### Neutral
- **Pure Quay** (oklch(1 0 0)): Page background — never cream-tinted warm neutral.
- **Mist Panel** (oklch(0.97 0.006 250)): Book island, subtle panels.
- **Strait Ink** (oklch(0.22 0.04 250)): Body text — ≥7:1 on white.
- **Shore Muted** (oklch(0.48 0.025 250)): Secondary copy — ≥4.5:1.
- **Hairline** (oklch(0.88 0.012 250 / 0.35)): Dividers, modal border.

**The No-Cream Rule.** Warmth lives in photography and copper — never in a sand/beige body background.

## Typography

**Display Font:** Source Serif 4 (Georgia fallback)  
**Body Font:** Figtree (system-ui fallback)

**Character:** Editorial serif headlines with humanist sans UI — museum caption meets harbour signage.

### Hierarchy
- **Display** (400, clamp 2.25–3.75rem, 1.12): Hero h1 only. `text-wrap: balance`. Letter-spacing ≥ -0.03em.
- **Headline** (400–600, clamp 1.75–2.5rem, 1.2): Section titles.
- **Body** (400, 1.0625rem, 1.55): Prose max 70ch. `text-wrap: pretty`.
- **Label** (600, 0.8125rem): Form labels, bar price — sentence case, no tracked eyebrows.

**The One Voice Rule.** Uppercase tracked kickers appear nowhere per-section — nav and one brand system only.

## Elevation

Tonal layering first; shadows on floating affordances only (book island, sticky bar, modal). No decorative glass cards.

### Shadow Vocabulary
- **Island lift** (`0 24px 64px oklch(0.22 0.04 250 / 0.12)`): Book island, modal.
- **Soft hover** (`0 8px 28px oklch(0.22 0.04 250 / 0.08)`): Image pills, header when solid.

**The Flat-By-Default Rule.** Room panels and editorial sections stay flat; depth signals interactivity (book, modal, sticky).

## Components

### Buttons
- **Shape:** Gently rounded (0.5rem)
- **Primary:** Copper fill, white label, weight 600, no uppercase
- **Hover / Focus:** Background shift + subtle scale(0.97) on active
- **Ghost:** Strait border, strait text — secondary actions

### Book island & sticky bar
- **Shape:** Pill radius on hero island; bar full-width fixed bottom
- **Background:** Surface / white 96% + blur on sticky only
- **Fields:** Room, dates, guests — live price in patina
- **Modal:** Native `<dialog>`, 2 steps, progressbar semantics

### Navigation
- Sticky header, translucent white, hairline bottom
- Logo serif strait; links muted → ink on hover
- Book CTA copper sm button opens modal

### Room panels
- Full-bleed asymmetric image + overlapping title — no nested cards
- Experience tiles: photo + solid scrim caption bar (contrast-safe)

### Image pills (hero gallery)
- 4:5 ratio, 1rem radius, 2px strait ring when active
- Decorative group — no broken tablist pattern

## Do's and Don'ts

### Do:
- **Do** use `--rk-*` tokens from `public/css/tokens.css` on all new surfaces.
- **Do** keep body background pure white — warmth via imagery and copper.
- **Do** animate transform and opacity only; provide reduced-motion fallbacks.
- **Do** use native `<dialog>` for booking modal — escapes overflow clipping.
- **Do** verify contrast ≥4.5:1 on all body and placeholder text.

### Don't:
- **Don't** use navy-gold fintech luxury or ui-ux-pro-max Calistoga/Inter palette.
- **Don't** use cream/sand/beige body backgrounds — the 2026 AI warm-neutral tell.
- **Don't** add section eyebrows or numbered 01/02/03 markers on every block.
- **Don't** use hero metrics, identical icon-card grids, or side-stripe borders.
- **Don't** use gradient text, glassmorphism as default, or bounce/elastic motion.
- **Don't** gate content visibility on reveal animations — sections must render without JS.

---

**Extracted:** `design-system/rumeli-konak/` · **Wireframes:** `docs/wireframes/` · **Screenshots:** `docs/screenshots/`
