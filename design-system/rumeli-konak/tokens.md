# Tokens — Rumeli Konak

Source of truth: `public/css/tokens.css`. Do not duplicate values in components — reference `var(--rk-*)`.

## Color primitives

| Token | OKLCH | Role |
|-------|-------|------|
| `--rk-bg` | `oklch(1 0 0)` | Page background — pure white |
| `--rk-surface` | `oklch(0.97 0.006 250)` | Panels, book island |
| `--rk-ink` | `oklch(0.22 0.04 250)` | Body text (≥7:1 on bg) |
| `--rk-muted` | `oklch(0.48 0.025 250)` | Secondary copy (≥4.5:1) |
| `--rk-strait` | `oklch(0.42 0.12 250)` | Primary brand — Bosphorus deep blue |
| `--rk-strait-light` | `oklch(0.88 0.015 240)` | Mist panels, borders |
| `--rk-copper` | `oklch(0.52 0.14 45)` | CTA fills |
| `--rk-copper-hover` | `oklch(0.46 0.13 45)` | CTA hover |
| `--rk-patina` | `oklch(0.45 0.086 170)` | Links, price, badges |
| `--rk-line` | `oklch(0.88 0.012 250 / 0.35)` | Hairlines |
| `--rk-on-fill` | `oklch(0.99 0 0)` | Text on saturated fills |

## Semantic aliases

```css
--bg: var(--rk-bg);
--primary: var(--rk-strait);
--accent: var(--rk-copper);
--text-muted: var(--rk-muted);
```

## Elevation

| Token | Value |
|-------|-------|
| `--rk-shadow` | `0 24px 64px oklch(0.22 0.04 250 / 0.12)` |
| `--rk-shadow-soft` | `0 8px 28px oklch(0.22 0.04 250 / 0.08)` |

## Typography

| Token | Value |
|-------|-------|
| `--font-display` | `'Source Serif 4', Georgia, serif` |
| `--font-body` | `'Figtree', system-ui, sans-serif` |

## Layout & motion

| Token | Value |
|-------|-------|
| `--max` | `1240px` |
| `--header-h` | `4.75rem` |
| `--rk-radius` | `1rem` |
| `--rk-radius-pill` | `999px` |
| `--ease-out-quart` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |

## Z-index scale

`--z-dropdown: 10` · `--z-sticky: 20` · `--z-book-island: 30` · `--z-modal-backdrop: 40` · `--z-modal: 50` · `--z-toast: 60`

## Legacy (migrate off)

`--riad-*` tokens in `tokens.css` serve unmigrated inner pages. New work uses `--rk-*` only.
