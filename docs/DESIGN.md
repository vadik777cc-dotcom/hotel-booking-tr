# Design System — Deniz Konağı

## Reference Patterns (from boutique TR/EU hotels)

1. **Editorial hero** — full-bleed photography, minimal overlay text, no carousel spam (Melanippe, Carpe Diem)
2. **Material warmth** — natural plaster, stone, rattan; avoid cold SaaS blues (Carpe Diem Side, KestelINN)
3. **Restrained palette** — Aegean white + terracotta + deep sea blue; no purple gradients (Alura Alaçatı)
4. **Intimate scale** — small room counts highlighted; whitespace over card grids
5. **Direct booking CTA** — single primary action per viewport; form inline on room detail

## Brand

| Token | Value |
|-------|-------|
| Hotel name | Deniz Konağı |
| Tagline TR | Ege'nin sakin köşesinde, denizle iç içe |
| Voice | Calm, warm, Mediterranean — never corporate |

## Typography

- **Display:** `Cormorant Garamond` — editorial headlines
- **Body:** `Source Sans 3` — readable, neutral
- **Admin:** `Inter` — Notion-like clarity

## Color (see `design/tokens.json` + `public/css/tokens.css`)

- Surface: warm off-white `#FAF7F2`
- Accent: terracotta `#C4704B`
- Sea: deep teal `#1B4D5C`
- Text: warm charcoal `#2C2825`

## Motion

- `--motion-duration: 280ms`
- `--motion-ease: cubic-bezier(0.22, 1, 0.36, 1)`
- Hero fade-in, CTA hover lift — no bounce, no parallax abuse

## Density

- Public: generous (`--space-section: 6rem`)
- Admin: compact (`--space-section: 2rem`)

## Anti-patterns (impeccable audit)

- ❌ Purple/indigo gradients
- ❌ Generic card soup on homepage
- ❌ Stock "luxury hotel" cliché copy
- ❌ More than 2 font families on public pages
- ❌ Auto-playing video heroes

## Pages

| Page | Design mode |
|------|-------------|
| Public | `@high-end-visual-design` — editorial, whitespace |
| Admin | `@minimalist-ui` — table-first, neutral |
