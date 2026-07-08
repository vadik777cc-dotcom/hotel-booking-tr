# Design Audit — Pre-Redesign (Generic Patterns)

**Scope:** `src/views/pages/*.ejs`, `public/css/main.css`, `public/css/tokens.css`  
**Date:** Jul 2026 · redesign-existing-projects checklist

## Findings (18 items)

| # | Pattern | Location | Severity |
|---|---------|----------|----------|
| 1 | Sea-tinted off-white body bg (cream-adjacent template default) | `tokens.css` `--color-surface` | P0 |
| 2 | Libre Baskerville + Source Sans — safe editorial pair on reflex list | all pages `<head>` | P1 |
| 3 | Light hero + terracotta CTA = generic Mediterranean hotel template | `home.ejs`, `.hero` | P0 |
| 4 | Three-column asymmetric card grid (still card-grid family) | `.room-grid`, `home.ejs` | P0 |
| 5 | Uppercase scroll cue "Scroll" with bob animation | `home.ejs` `.hero-scroll` | P1 |
| 6 | Glassmorphism header blur on light surface | `.site-header` | P2 |
| 7 | Intro split grid with italic accent label (eyebrow-adjacent) | `.intro-label`, `home.ejs` | P1 |
| 8 | Numbered room rows `01`, `02` (section-number tell) | `rooms.ejs` `.room-row-index` | P1 |
| 9 | Light page-hero gradient band on rooms list | `.page-hero` | P2 |
| 10 | White booking panel card on light page (SaaS checkout) | `.booking-panel` | P1 |
| 11 | Centered CTA band with radial terracotta glow (template soup) | `.cta-band` | P2 |
| 12 | Chip pills with backdrop-filter (decorative glass) | `.hero-chips li` | P2 |
| 13 | Room overlay gradient flip to terracotta on hover (predictable) | `.room-card-overlay` | P2 |
| 14 | Success page light gradient bg (theme flip from hero) | `.success-page` | P1 |
| 15 | Footer light alt surface — breaks dark hero narrative | `.site-footer` | P2 |
| 16 | `100vh` fallback before `100dvh` on hero | `.hero` line 170 | P3 |
| 17 | Amenity tags as uniform pill chips (card-adjacent) | `.amenity-tags li` | P2 |
| 18 | `.impeccable.md` dials say VARIANCE Low — contradicts standout brief | `.impeccable.md` | P0 |

## Preserved (do not break)

- i18n via `src/locales/*.json`
- RTL `[dir="rtl"]` rules in CSS
- Booking form fields / IDs (analytics + e2e)
- Admin routes and `admin.css` isolation
- Reveal pattern: visible by default, motion enhances

## Target state

Midnight Aegean drenched dark theme, horizontal room stack, gold accent, no scroll cues, no numbered rows, sticky booking on dark elevated panel.
