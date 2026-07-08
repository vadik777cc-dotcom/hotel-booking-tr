# Typography scale

Fonts loaded in `head-public.ejs`: Source Serif 4 (400, 600) + Figtree (400, 500, 600).

| Role | Family | Size | Weight | Notes |
|------|--------|------|--------|-------|
| Hero h1 | Display | `clamp(2.25rem, 4.5vw, 3.75rem)` | 400 | `text-wrap: balance`, tracking ≥ -0.03em |
| Section h2 | Display | `clamp(1.75rem, 3vw, 2.5rem)` | 400–600 | balance |
| Page hero h1 | Display | `clamp(2rem, 4vw, 3rem)` | 400 | inner pages |
| Body | Figtree | `1.0625rem` (17px) | 400 | line-height 1.55, max 70ch |
| Nav | Figtree | `0.875rem` | 500 | sentence case |
| Labels | Figtree | `0.8125rem` | 500–600 | form fields |
| Small / legal | Figtree | `0.75rem` | 400 | |

## Rules

- **The Pairing Rule.** Serif headlines + humanist sans UI — never two geometric sans pairings.
- **The Ceiling Rule.** Display clamp max ≤ 3.75rem (~60px) on hero; never exceed 6rem.
- Prose: `text-wrap: pretty` on long copy blocks.
