# Shape Brief — Istanbul Bosphorus (Draft)

**Status:** **Direction C locked** · 2026-07-08 · craft next  
**Research:** `docs/REFERENCES_ISTANBUL.md` · `.firecrawl/*`  
**Brand lock:** Bosphorus · direct booking talep · TR/EN/RU/AR

---

## Design Read

**Reading this as:** boutique hotel landing for design-conscious Bosphorus travelers (TR/EN/RU/AR), with a *strait-at-dusk* sensory language — ferry light, stone quay, window glow — leaning toward photography-led calm luxury, not Ottoman costume and not Aegean Riad clone.

## Dials

| Dial | Value | Rationale |
|------|-------|-----------|
| **VARIANCE** | **7** | Premium asymmetric splits; not chaotic Awwwards, not symmetric template |
| **MOTION** | **6** | Crossfade hero, scroll reveals, sticky book bar — ease-out-quart; no bounce |
| **DENSITY** | **3** | Gallery air; booking fields compact but never cockpit |

---

## Direction A — **Boğaz Sis** (Strait mist · restrained light)

**Scene sentence:** Guest opens a cumbalı window at first light — grey-blue mist on the water, ferry horn far off, tea steam inside, city still asleep.

| Axis | Spec |
|------|------|
| **Color strategy** | Restrained — cool mist neutral body (chroma 0 or slight blue-green tint), ink text, **one** copper CTA |
| **Theme** | Light — true off-white / cool grey, **not** cream/warm sand |
| **Hero** | Full-bleed Bosphorus photograph; transparent minimal nav; 2-line title max |
| **Layout** | Aman / Hoshinoya calm — vertical rhythm, wide margins, room stories as full-width panels |
| **Type direction** | Humanist sans display + narrow serif for quotes only (reflex-reject check in shape) |
| **Booking** | Inline strip below hero + sticky bar; live estimate |
| **Refs** | Witt (skyline copy), Elias/Aman minimal, Upper House conversion clarity |
| **Risk** | Can feel “quiet hotel template” if photography weak — needs commissioned strait shots |

---

## Direction B — **Boğaz Gece** (Night strait · committed dark card)

**Scene sentence:** Guest arrives after dinner — dark water below, golden interior light through bay windows, minaret lights pricking the ridge, conversation low.

| Axis | Spec |
|------|------|
| **Color strategy** | Committed — **30–50%** dark strait surface (oklch ~0.16 0.035 245), bronze/copper accent ≤15% |
| **Theme** | Dark card on cool mist page **or** full-viewport dark hero card (Dribbble #8 **structure**, Bosphorus **palette**) |
| **Hero** | Split 58/42: thumbs + 2-line title + BOOK \| inset portrait (waterfront / room) + CONTACT on image |
| **Layout** | Pill nav center; below-fold booking card in same card language |
| **Type direction** | Geometric sans 200–400 weight for hero; no gradient text; no hero metrics |
| **Booking** | Gradient/solid copper CTA; quick-book → prefilled room detail |
| **Refs** | Dribbble #26585471 structure, Havenwood palette shift, existing repo Riad Card implementation |
| **Risk** | Second-order reflex = “dark hotel card” — must win on **strait hue + copy**, not Moroccan taupe |

---

## Direction C — **Rumeli Kıyısı** (European shore · editorial motion)

**Scene sentence:** Afternoon on the Rumeli shore — stone quay, seagull distance, linen, strong sun cut by balcony shade, book in hand.

| Axis | Spec |
|------|------|
| **Color strategy** | Full palette — stone white, strait blue accent, terracotta/copper CTA, deep ink |
| **Theme** | Light editorial — white/chroma-0 body, color in photography + CTAs only |
| **Hero** | Editorial split: wide headline left (~55%), horizontal scroll or stacked image pills right |
| **Layout** | Pin title / scroll gallery (lightweight IO, not heavy GSAP); experience tiles photo-backed |
| **Type direction** | Contrast pair on axis serif + sans (non-reflex); `text-wrap: balance` on h1–h2 |
| **Booking** | Book bar as floating island pill; WhatsApp secondary for RU/AR |
| **Refs** | The Calile lifestyle, La Réserve immersion, Bank Hotel story (not their dated chrome) |
| **Risk** | Editorial-magazine lane (impeccable reflex-reject) — only if typography stays **hotel**, not magazine |

---

## Decision matrix

| Criterion | A Sis | B Gece | C Rumeli |
|-----------|-------|--------|----------|
| Bosphorus specificity | ●●● | ●●● | ●● |
| i18n / RTL friendliness | ●●● | ●●● | ●● |
| Reuse existing Riad code | ● | ●●● | ●● |
| Photography dependency | ●●● | ●● | ●●● |
| “Best in Turkey” craft bar | ●● | ●●● | ●●● |
| Anti-slop confidence | ●●● | ●● | ●● |

---

## Locked decision

**Direction C — Rumeli Kıyısı** · Brand name **Rumeli Konak** · See `docs/PRODUCT.md` + `docs/DESIGN.md`.

## Next step

`/impeccable craft Istanbul home` → detect → e2e → security.
