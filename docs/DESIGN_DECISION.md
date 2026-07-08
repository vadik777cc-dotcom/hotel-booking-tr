# Design Decision — Variant → Production

**Date:** Jul 2026  
**Chosen variant:** `01-midnight-aegean`  
**Dials:** VARIANCE 9 · MOTION 7 · DENSITY 4

## Selection

After reviewing all 10 variants in `public/variants/`, **Midnight Aegean** is the production direction.

## Rationale

Deniz Konağı must read as a boutique Aegean retreat at dusk, not another light sea-tinted hotel template. Midnight Aegean commits to a drenched dark surface (deep Ege navy), Bodoni Moda display type, and molten-gold CTAs — a signature the light terracotta grid cannot deliver. The horizontal room stack replaces the generic card grid with editorial pacing that matches "Yalnızca 8 özel oda" intimacy and direct booking.

## Production mapping

| Variant element | EJS / CSS target |
|-----------------|------------------|
| Dark OKLCH surface | `public/css/tokens.css` |
| Bodoni Moda + Manrope | `partials/head-public.ejs` |
| Ken Burns hero | `.hero-bg` in `main.css` |
| Horizontal room stack | `home.ejs`, `rooms.ejs` |
| Gold CTA | `.btn-primary` tokens |
| Sticky booking panel | `room-detail.ejs` (unchanged structure) |
| Split success + email | `success.ejs` (dark theme pass) |

## Rejected alternatives

- **05 art-deco-riviera** — strong, but geometry competes with photography-led brand
- **08 kinetic-typography** — high variance; risks circus over calm adults-only positioning
- **06 glass-horizon** — glassmorphism banned as default per impeccable audit

## Voice lock

- TR tagline unchanged (i18n)
- "Yalnızca 8 özel oda" as hero chip, not metric stack
- Direct booking CTA primary on room detail
