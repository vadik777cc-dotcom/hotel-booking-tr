# Istanbul Boutique Hotel — PRODUCT (Draft)

> **Superseded by [`PRODUCT.md`](./PRODUCT.md)** — kept for naming/shape history only.

**Status:** Brainstorming draft · 2026-07-08  
**Branch intent:** `feature/istanbul` (new brand — not Bodrum / Deniz Konağı)  
**Register:** brand (marketing + direct booking)  
**Stack:** unchanged — Express, EJS, SQLite, TR email admin, i18n TR/EN/RU/AR  
**Design:** **TBD** — to be chosen via research + `/impeccable shape` (no pre-committed visual direction)

---

## North star

Build the **best-in-class boutique hotel direct-booking experience in Turkey** for an Istanbul property of **8–20 rooms**: world-class design, motion, copy, booking UX, performance, and security — without online payment in v1 (request → admin confirm → email).

**Bar:** Design Hotels / Awwwards craft — not OTA template, not AI slop, not Ottoman costume.

---

## Research snapshot (Jul 2026)

### Competitive naming landscape

| Hotel | Pattern | Takeaway |
|-------|---------|----------|
| [Witt Istanbul](https://www.designhotels.com/hotels/turkey/istanbul/witt-istanbul/) | Single word + city | Intimate, design-forward; neighborhood as story (Cihangir) |
| [Casa Foscolo](https://www.designhotels.com/hotels/turkey/istanbul/casa-foscolo/) | Romance language + figure | Historic district anchor (Karaköy / old city art scene) |
| [The Bank Hotel](https://www.designhotels.com/hotels/turkey/istanbul/the-bank-hotel-istanbul/) | Building heritage | Adaptive reuse narrative; strong F&B identity |
| [Gezi Hotel Bosphorus](https://www.designhotels.com/hotels/turkey/istanbul/gezi-hotel-bosphorus/) | Place name + geography | “Park / meeting point” — calm inside loud city |
| [Hotel Empress Zoe](https://thehoteljournal.com/hotel-empress-zoe-review-istanbul-turkey/) | Character name | Warm, human, Sultanahmet proximity without “Palace” |
| [Soho House Istanbul](https://www.sohohouse.com/houses/soho-house-istanbul) | Club + district | Different tier (membership); sets craft bar for Beyoğlu |

**Saturated to avoid:** Sultan · Pasha · Palace · Grand · Royal · “Boutique Hotel Istanbul” generic · navy-gold fintech luxury · cream editorial landing · Aegean/coastal copy pasted onto a strait city.

**Whitespace:** Ownable name tied to **Istanbul physical detail** (architecture, threshold, light, sound) — not category label. Direct booking as **relationship**, not discount widget.

### Product constraints (from repo)

- v1 flow: **booking request** → admin confirm/reject → SMTP email (no payment gateway)
- Locales: TR (default), EN, RU, AR (RTL)
- Existing quick-book pattern: home form → room detail with prefilled dates → guest form → success
- Quality gate: impeccable detect + `npm run test:e2e` + security pass before ship

---

## 3 naming directions

Each direction includes candidate names, rationale, and i18n notes. **Pick one direction** before `/impeccable shape`; design follows name + neighborhood story.

### Direction A — **Mahalle** (neighborhood as brand)

*The hotel is an address, not a chain. Insider Istanbul.*

| Candidate | TR | EN | RU | AR | Notes |
|-----------|----|----|----|----|-------|
| **Galata Kapısı** | Galata Kapısı | Galata Gate House | Dom Galaty | Bawabat Galata | Strong landmark; tourist-adjacent — needs craft to avoid souvenir feel |
| **Karaköy Han** | Karaköy Han | Karaköy Han | Karaköy Han | Khan Karakoy | Warehouse / port conversion story; short, ownable |
| **Cihangir 14** | Cihangir 14 | Cihangir 14 | Cihangir 14 | Cihangir 14 | Witt-adjacent; number = intimacy (8–20 rooms); risky if address changes |

**Pros:** Immediate place SEO; aligns with Design Hotels “real Istanbul” positioning.  
**Cons:** Harder to trademark; RU/AR may keep transliteration; design must not become generic “old town postcard.”

**Recommended if:** Property is in **Galata / Karaköy / Cihangir / Pera** and the story is *arrival into a specific street*.

---

### Direction B — **Ses** (single-word sensory mark)

*One memorable word — whisper, echo, melody — carried by visual identity.*

| Candidate | TR | EN | RU | AR | Notes |
|-----------|----|----|----|----|-------|
| **Seda** | Seda | Seda House | Seda | Seda | “Echo / murmur” — call-to-prayer distance, ferry horn, low voice; feminine, soft luxury |
| **Neva** | Neva | Neva | Neva | Neva | “Melody / tune” — musical, international, easy in all four locales |
| **Cumbalı** | Cumbalı | Cumbalı | Kumbali | Kumbali | Ottoman bay window — **most Istanbul-specific** architecturally; bold design assignment |

**Pros:** Trademark-friendly; works on signage and monogram; travels in EN/RU/AR without translation loss.  
**Cons:** Requires strong visual system — word alone doesn’t explain location.

**Recommended if:** Goal is **exportable brand** (future second property) and design-led international audience first.

**Lead candidate:** **Cumbalı** — unmistakable local form, avoids palace cliché, gives shape a concrete physical anchor (windows, light, street gaze).

---

### Direction C — **Eşik** (threshold hospitality)

*Istanbul as passage between continents, day and night, guest and host.*

| Candidate | TR | EN | RU | AR | Notes |
|-----------|----|----|----|----|-------|
| **Eşik** | Eşik Konak | Threshold House | Porog | Al-Astar | Doorway / liminal — on-brand for East–West city; short manifesto word |
| **Selamlık** | Selamlık | Selamlık Salon | Selamlik | Al-Salamlek | Ottoman reception room — hospitality ritual, not “Sultan” |
| **Avlu** | Avlu | The Courtyard | Dvor | Al-Fash | Inner courtyard calm — strong if property has real avlu / light well |

**Pros:** Rich copy territory; differentiates from “view hotel” Bosphorus listings.  
**Cons:** **Eşik** / **Avlu** need glossary for EN; **Selamlık** is longer; design must feel contemporary not heritage museum.

**Recommended if:** Property story is **arrival ritual** — stone entry, courtyard quiet, human welcome before the room.

---

### Naming decision matrix (draft)

| Criterion | A Mahalle | B Ses | C Eşik |
|-----------|-----------|-------|--------|
| Istanbul specificity | ●●● | ●● (Cumbalı ●●●) | ●●● |
| i18n ease (TR/EN/RU/AR) | ●● | ●●● | ●● |
| Trademark / domain | ● | ●●● | ●● |
| Design freedom (shape) | ●● | ●●● | ●● |
| Direct-booking warmth | ●●● | ●● | ●●● |

**Locked (2026-07-08):** **Bosphorus** geographic anchor — working name candidates: **Boğaz Konak** · **Boğaz Evi** · **The Bosphorus House** (final TBD in shape).

**Working recommendation (superseded):** ~~Direction B → Cumbalı~~ — user chose Bosphorus over architecture/neighborhood/single-word axes.

---

## Target audience (ЦА)

### Primary — Design-led international couple

- **Who:** 28–45, DACH / UK / US / EU; creative or senior professional; Design Hotels / Monocle / CNT reader
- **Trip:** 2–4 nights, city + food; avoids mass tourism pace
- **Needs:** Character, silence, walkable neighborhood, **direct best rate**, fast human confirmation
- **Anti:** OTA anonymity, “luxury” buzzwords, crowded rooftop Instagram factories

### Secondary — Gulf & Russian luxury leisure

- **Who:** Couple or small family; Arabic or Russian primary; high spend, privacy-sensitive
- **Trip:** 4–7 nights; shopping + culture + halal-friendly dining
- **Needs:** Clear room facts, WhatsApp / phone, dignified RTL, status without flash
- **Anti:** Payment friction (v1 OK), vague policies, English-only fine print

### Tertiary — Turkish creative class & diaspora

- **Who:** Istanbul weekender, anniversary, “show me my city again”
- **Trip:** 1–2 nights; local F&B partnerships matter
- **Needs:** TR voice that respects intelligence; not performative Ottoman
- **Anti:** Tourist-trap tone, generic “unique experience” copy

### Jobs to be done

1. *“Book a place I trust is real — not a OTA listing with stock photos.”*
2. *“Know total stay cost before I commit attention.”* (live estimate — keep from current stack)
3. *“Get confirmed quickly by a human who remembers my dates.”*

---

## Tone of voice

### Three physical words

**threshold · murmur · craft**

*(eşik · seda · ustalık)*

### Principles

| Do | Don’t |
|----|-------|
| Name the neighborhood, light, material (stone, cumbalı, ferry) | “Unforgettable luxury experience” |
| Short sentences; one idea per line in hero | Long poetic paragraphs in hero |
| Direct booking = relationship (“talebiniz bize ulaşır”) | Fake urgency (“only 1 room left!”) |
| TR: warm **siz** form; confident not subservient | Ottoman costume vocabulary (padişah, harem) |
| EN: understated, specific | Superlatives (world-class, finest) |
| RU: clear facts + quiet prestige | Loud “VIP” tone |
| AR: hospitality idiom, RTL dignity | Literal EN translation that breaks flow |

### Copy samples (placeholder names — swap after naming pick)

**TR hero tagline (max one line):**  
*Galata’nın taş sokaklarında, cumbalı pencerenin ardında sakin bir konak.*

**EN hero tagline:**  
*A house on the hill — bay windows, stone quiet, the city at a murmur.*

**RU:**  
*Бутик-дом в Галате: камень, свет и город на расстоянии шёпота.*

**AR:**  
*بيت boutique في قلب المدينة — هدوء حجري وضوء النافذة العُثمانية.*

*(Final copy in `src/locales/*` after naming + shape approval.)*

---

## Conversion goals

**Definition:** *Conversion = booking **request submitted** (talep), not payment.*

### Primary goal — ≤3 clicks to request

| Step | Interaction | Success |
|------|-------------|---------|
| 0 | Land on `/tr` (or EN/RU/AR) | Hero + quick-book visible ≤2s (LCP) |
| 1 | **Intent click** — hero CTA *or* quick-book submit *or* room card | User commits to a room + dates path |
| 2 | **Detail** — room detail with prefilled dates (from quick-book) *or* one room pick from list | Guest form visible above fold (mobile) |
| 3 | **Submit** — `#booking-form` → `/…/basarili` | Success H1 + optional email step |

**Fast path (target):**  
Home → quick-book (room + dates + guests) → **submit** → room detail `#book` → fill name/email/phone → **submit** = **2 clicks** after form fill (fill = typing, not navigation clicks).

**Browse path (max):**  
Home → Odalar → room card → room detail → submit = **3 clicks** before typing.

### Secondary metrics

| Metric | Target (draft) | Measure |
|--------|----------------|---------|
| Quick-book → room detail landings | ≥55% of booking intents | event / server log |
| Room detail → request submit | ≥40% | funnel |
| Mobile sticky book bar open after hero scroll | ≥25% sessions with scroll | JS event |
| Time to success page | <90s median (returning device) | RUM / e2e |
| Admin confirm within | <4h business hours (ops, not product) | admin SLA doc |

### UX rules (v1)

- **Never** hide booking behind account creation
- **Always** show live night × rate estimate when dates valid (existing `dk-book.js`)
- **Sticky book bar** after hero — keep; Istanbul brand must not regress this
- **WhatsApp / phone** secondary CTA — critical for RU/AR segments
- **Success page:** clear “what happens next” in locale; optional email capture (existing PATCH flow)

### Non-goals (v1)

- Online payment / Stripe
- OTA channel manager
- Loyalty program
- Multi-property switcher

---

## Explicit non-decisions (for `/impeccable shape`)

The following are **intentionally open** — to be resolved in shape + research, not in this doc:

- Visual register (dark card vs light editorial vs drenched color — scene sentence first)
- Typography pair (must pass impeccable reflex-reject)
- Neighborhood / property photo story (Galata vs Karaköy vs Bosphorus — affects Direction A vs B)
- Room count exact (8 vs 12 vs 20) and room naming
- Photography source (commission vs licensed — legal for Turkey hospitality)

---

## Next steps

1. **Stakeholder pick:** naming direction (A / B / C) + one candidate  
2. **`/impeccable shape Istanbul`** — scene sentence, color strategy, layout hypotheses (2–3), no code  
3. **Firecrawl / competitor UX audit** — 3 direct-booking boutique sites (Witt, Casa Foscolo, The Bank) for funnel + motion notes → `docs/SHAPE_ISTANBUL.md`  
4. **`/impeccable craft`** after shape sign-off  
5. Update `docs/PRODUCT.md` or replace with Istanbul canonical once brand locked  

---

## Sources

- [Design Hotels — Istanbul](https://www.designhotels.com/hotels/turkey/istanbul/)
- [The Hotel Journal — Best boutique hotels Istanbul 2026](https://thehoteljournal.com/best-boutique-hotels-istanbul-turkey/)
- [TravelPlusStyle — Luxury city hotels Istanbul 2026](https://www.travelplusstyle.com/magazine/best-boutique-luxury-city-hotels-istanbul-turkey-list-travelplusstyle)
- Internal: `docs/PRODUCT.md`, `docs/SHAPE_BRIEF.md`, `tests/e2e/booking.spec.js`, `public/js/dk-book.js`

---

*Draft — review naming direction before shape. Design not specified by design.*
