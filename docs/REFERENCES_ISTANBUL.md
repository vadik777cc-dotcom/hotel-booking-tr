# Design References — Istanbul / Bosphorus Boutique

**Purpose:** Pattern library for Istanbul rebrand — layout, booking UX, motion, typography. **Not** competitor clones.  
**Geographic anchor:** Bosphorus (user lock · 2026-07-08)  
**Legal:** Original brand, copy, photography. Patterns only.

---

## Research sources (Firecrawl MCP + CLI · 2026-07-08)

| Tool | Query / URL | Saved |
|------|-------------|-------|
| MCP `search` | Istanbul boutique hotel website awwwards | `.firecrawl/search-awwwards-istanbul.md` |
| MCP `search` | luxury hotel landing page dribbble 2025 | `.firecrawl/search-dribbble-luxury-2025.md` |
| CLI `search` | Istanbul boutique hotel web design | `.firecrawl/search-cli-istanbul-design.md` |
| MCP `map` | wittistanbul.com (28 URLs) | `.firecrawl/witt-istanbul-map.md` |
| MCP + CLI `scrape` | wittistanbul.com | `.firecrawl/witt-istanbul.md` |
| MCP + CLI `scrape` | thebankhotelistanbul.com/en | `.firecrawl/bank-hotel-istanbul.md` |
| MCP `scrape` | awwwards.com/sites/boutique-hotels | `.firecrawl/scrape-awwwards-boutique-hotels.md` |
| MCP `scrape` | dribbble #27265893 Havenwood | `.firecrawl/scrape-dribbble-havenwood.md` |
| MCP `scrape` | dribbble #26585471 Riad Card | `.firecrawl/scrape-dribbble-riad-card.md` |
| MCP `scrape` | elias.studio top 30 hotels | `.firecrawl/scrape-elias-top30-hotels.md` |
| CLI `scrape` | designhotels.com/istanbul | `.firecrawl/designhotels-istanbul.md` |

---

## Istanbul live sites — patterns to borrow

### 1. [Witt Istanbul](https://www.wittistanbul.com/) — neighborhood boutique

| Pattern | Borrow | Skip |
|---------|--------|------|
| **IA** | Home → Rooms (per-type URLs) → Gallery → Location → Book (SynXis external) | External OTA engine for v1 |
| **Hero** | Full-bleed image carousel, skyline + Bosphorus in copy | Long prose block above fold |
| **Type** | Brandon Grotesque single family | Generic sans default |
| **Color** | Light grey `#F2F2F2`, gold accent `#D6AA26` | Gold-on-grey OTA feel |
| **Booking** | Persistent “Book Your Stay” in header | — |
| **Scale** | 17 suites — proves 8–20 room site IA | — |

**Site map (mapped):** `/guest-rooms`, `/king`, `/king-panoramic`, `/penthouse`, `/food-and-drink`, `/location`, `/gallery`, `/your-istanbul-experience`, `/contact`, `/faq`

### 2. [The Bank Hotel Istanbul](https://www.thebankhotelistanbul.com/en) — heritage + peninsula view

| Pattern | Borrow | Skip |
|---------|--------|------|
| **Story** | “Treasure of history” — building narrative, Karaköy | Quote-heavy hero typography |
| **Rooms** | Horizontal carousel of room types on home | Duplicate carousel items (buggy UX) |
| **Sections** | Hero slider → Rooms → Facilities → Activities → Photos | Heavy decorative PNG frames |
| **Type** | Minion Pro + Montserrat pairing | Small 14px body |
| **Color** | Deep ink `#0E0F38`, teal accent `#00514A` | — |
| **Trust** | Michelin Key, TripAdvisor badges in footer | Badge wall above fold |

### 3. [Design Hotels — Istanbul index](https://www.designhotels.com/hotels/turkey/istanbul/)

| Pattern | Borrow | Skip |
|---------|--------|------|
| **Listing UX** | Image stack hover, “Check Availability” dual CTA | Aggregator model |
| **Copy tone** | “Crossroads of East and West” — one line, not essay | Category cliché if used alone |
| **Peers** | Casa Foscolo, Gezi Bosphorus, Witt — all cite **district** in first sentence | — |

---

## Portfolio / Awwwards / Dribbble — patterns (not hotels)

| # | Link | Type | What to borrow |
|---|------|------|----------------|
| I1 | [Awwwards — Boutique Hotels collection](https://www.awwwards.com/sites/boutique-hotels) | Honorable Mention | Fullscreen, clean B&W, scrolling discovery — **hotel picker UX** not visual clone |
| I2 | [Dribbble #26585471 — Riad Card](https://dribbble.com/shots/26585471-Hotel-Website-Design-Luxury-Landing-Page-UI-UX) | UI concept | Taupe + dark card, pill nav, split 58/42, thumbs — **structure only**; recolor for Bosphorus |
| I3 | [Dribbble #27265893 — Havenwood](https://dribbble.com/shots/27265893-Havenwood-Luxury-Hotel-Landing-Page) | UI concept | Near-black `#080806`, warm bronze `#956E4B`, inline search — dark luxury without navy-gold |
| I4 | [Dribbble #26412871 — Luxury Hotel LP](https://dribbble.com/shots/26412871-Luxury-Hotel-Landing-Page-Design) | UI concept | Full-bleed hero, conversion hierarchy |
| I5 | [Elias — Top 30 hotel websites 2025](https://www.elias.studio/en/blog/post/top-30-des-meilleurs-site-internet-dhotels) | Article | Booking engine visible on entry; mobile-first; trust signals; brand coherence |

### Dribbble palette notes (Bosphorus-adjacent)

**Havenwood:** `#080806` · `#473F36` · `#956E4B` · `#C1BAB9`  
**Riad Card:** `#1C140E` · `#49362C` · `#384837` · `#887265`  
→ Both are **warm-dark + bronze/olive**, not Istanbul navy-gold. For Bosphorus, shift hue toward **strait blue-green** (oklch ~230–250), keep bronze as accent not body.

---

## Cross-cutting UX patterns (Elias + repo)

1. **Booking visible on entry** — header CTA + inline quick-book (keep `dk-book.js` pattern)
2. **≤3 clicks to talep** — home quick-book → room detail prefilled → submit
3. **Mobile-first** — sticky book bar after hero scroll
4. **Trust without badge wall** — one rating line + direct-booking guarantee
5. **i18n** — TR/EN/RU/AR; AR RTL; no English-only fine print
6. **Motion** — ease-out-quart reveals; reduced-motion crossfade; no blank-on-load gates

---

## Anti-patterns for Istanbul / Bosphorus

| Reflex | Why reject |
|--------|------------|
| Sultan · Palace · Pasha · Ottoman gold filigree | Costume, not craft |
| Aegean / Bodrum / olive-terrace copy | Wrong city |
| Cream/sand body bg (impeccable 2026 default) | AI slop |
| Navy + gold “fintech luxury” | Category guess |
| Moroccan riad palette clone | Dribbble #8 structure OK, palette must change |
| Hero metrics (8 rooms · 4.9 · since 2018) | SaaS template |
| Section eyebrows on every block | AI grammar |
| SynXis / OTA redirect for v1 | Direct talep is product goal |

---

## How we use these

1. User picks design direction **A / B / C** (see shape brief below)
2. Pick **2–3 reference numbers** from table above
3. `/impeccable shape Istanbul` → scene sentence + OKLCH tokens
4. `/impeccable craft` — patterns only, original Bosphorus brand
5. `detect` + `test:e2e` before ship

---

## Discovery boards

- [Awwwards — Hotel / Restaurant](https://www.awwwards.com/websites/hotel-restaurant/)
- [Dribbble — boutique hotel website](https://dribbble.com/search/boutique-hotel-website)
- [Dribbble — hotel landing page](https://dribbble.com/tags/hotel-landing-page)
- [Behance — luxury hotel website](https://www.behance.net/search/projects/luxury%20hotel%20website)
