# Buttons

Extracted from `.page-rk .btn-primary`, `.rk-cta`, `.rk-submit`, `.rk-bar-submit`.

## Primary (copper)

- **Fill:** `var(--rk-copper)` → hover `var(--rk-copper-hover)`
- **Text:** `var(--rk-on-fill)` white
- **Radius:** `0.5rem`
- **Weight:** 600, no uppercase, no wide tracking
- **Motion:** `background 180ms var(--ease-out-quart)`, active `scale(0.97)`

```css
.page-rk .btn-primary {
  background: var(--rk-copper);
  color: var(--rk-on-fill);
  border-radius: 0.5rem;
  font-weight: 600;
}
```

## Ghost / secondary (strait outline)

- Border `1px solid var(--rk-strait)`
- Text `var(--rk-strait)`
- Transparent background

## Loading state

`.rk-submit.is-loading` — opacity 0.75, `pointer-events: none`, `cursor: wait`

## Usage count

Used 8+ times: header book, hero CTA, book island, sticky bar, modal steps, room cards.
