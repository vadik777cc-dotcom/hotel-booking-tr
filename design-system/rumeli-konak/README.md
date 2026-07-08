# Rumeli Konak Design System

**Canonical source** for Istanbul rebrand (Direction C). Overrides `istanbul-hotel/MASTER.md` (rejected navy-gold reflex).

## Structure

| Path | Purpose |
|------|---------|
| `tokens.css` | OKLCH primitives + semantic aliases — import from `public/css/tokens.css` in production |
| `tokens.md` | Token reference with roles and contrast notes |
| `components/` | Reusable UI patterns extracted from `rk-home.css` + `rk-shared.css` |
| `patterns.md` | Layout and interaction patterns (book flow, reveals, z-index) |

## Consumption

```html
<link rel="stylesheet" href="/css/tokens.css?v=20">
<link rel="stylesheet" href="/css/rk-shared.css?v=20">
<!-- page-specific: rk-home.css -->
```

Apply `.page-rk` on `<body>` for Rumeli surfaces.

## Components index

- `components/buttons.md` — primary copper, ghost strait, bar submit
- `components/booking.md` — book island, sticky bar, 2-step modal
- `components/navigation.md` — floating header, lang switch
- `components/typography.md` — Source Serif 4 + Figtree scale

## Verification

```bash
node .cursor/skills/impeccable/scripts/detect.mjs "http://localhost:3847/tr"
npm run test:e2e
```
