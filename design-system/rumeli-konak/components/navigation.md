# Navigation

Partial: `src/views/partials/header.ejs`  
Styles: `.page-rk .site-header` in `rk-shared.css`

## Header

- Sticky, `var(--z-sticky)`
- Background `oklch(1 0 0 / 0.92)` + `backdrop-filter: blur(10px)` — **only** on fixed nav
- Border bottom `var(--rk-line)`
- Logo: Source Serif 4, `var(--rk-strait)`, `-0.03em` tracking

## Nav links

- Figtree 0.875rem, weight 500
- Default `var(--rk-muted)`, hover `var(--rk-ink)`
- **No** per-section uppercase eyebrows

## Lang switch

- `.lang-link` 0.6875rem
- Active: `var(--rk-strait)`

## Book CTA in nav

- `.btn.btn-primary.btn-sm` — opens book modal
- Same copper primary as page CTAs

## RTL

`[dir="rtl"]` mirrors flex order; book bar grid flips in `rk-shared.css`.
