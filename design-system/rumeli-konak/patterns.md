# Layout & interaction patterns

## Page shell

```html
<body class="page-rk page-home">
```

- `tokens.css` → `rk-shared.css` → page CSS (`rk-home.css` for home)
- Legacy `main.css` still loaded for unmigrated routes — migrate to `.page-rk`

## Hero (Direction C)

- Editorial split ~55/45: copy left, image pills right
- No `100vh` lock — content-driven height
- Gallery pills: decorative `role="group"`, `aria-pressed` on active thumb

## Rooms list

- Asymmetric panels — full-bleed image + offset title block
- **Not** identical card grid

## Reveals

- Class `.rk-reveal` — transform + opacity only
- Content visible by default; animation enhances
- Stagger ≤90ms between siblings

## Book flow z-index

```
dropdown(10) → sticky header(20) → book island/bar(30) → modal backdrop(40) → modal(50) → toast(60)
```

## Spacing rhythm

- Section padding: `clamp(4rem, 8vw, 7rem)`
- Container: `min(100% - 2rem, 1180px)` or `--max` 1240px

## Banned patterns

Side-stripe borders · gradient text · glassmorphism default · hero metrics · identical card grids · section eyebrows · cream body · navy-gold palette
