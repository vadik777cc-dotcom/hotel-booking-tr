# Booking components

Partials: `book-bar.ejs`, `book-modal.ejs`, `hero-search.ejs`, `guest-options.ejs`  
JS: `public/js/dk-book.js`

## Hero book island

- Class: `.rk-book-island` (in `rk-home.css`)
- Surface bg, `--rk-shadow`, copper submit
- Fields: room select, check-in/out, guests
- Live price via `aria-live` region

## Sticky book bar

- `#book-bar.rk-book-bar` — fixed bottom, slides up when hero island leaves viewport
- IntersectionObserver in `dk-book.js`
- Compact grid: room · dates · guests · price · submit
- Mobile: separate `.rk-mobile-book-cta` full-width copper button

## 2-step modal (`<dialog>`)

- `#book-modal.rk-book-modal` — native dialog, not clipped by overflow
- Step 1: dates + guests + price
- Step 2: guest contact form
- `role="progressbar"` on step indicator
- Backdrop: `oklch(0.22 0.04 250 / 0.35)`

## Patterns

- Open via `[data-open-book-modal]` — header, hero, mobile CTA
- Double-submit lock on POST
- Rate limit: 12 req/15min per IP (`src/middleware/rateLimit.js`)

## Reduced motion

`@media (prefers-reduced-motion: reduce)` — bar/modal transitions instant, no transform slide.
