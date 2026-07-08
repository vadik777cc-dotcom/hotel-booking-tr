# Rumeli Konak — PRODUCT

**Register:** brand  
**Status:** Canonical · Istanbul rebrand · 2026-07-08  
**Design direction:** **C — Rumeli Kıyısı** (European shore · editorial light)  
**Geographic anchor:** Bosphorus · Rumeli shore  
**Stack:** Express, EJS, SQLite, SMTP admin — unchanged  
**Locales:** TR (default), EN, RU, AR (RTL)

---

## Users

### Primary — Design-led international couple
28–45, DACH / UK / US / EU; Design Hotels / Monocle reader. 2–4 nights, city + food. Needs character, silence, **direct best rate**, human confirmation. Anti: OTA anonymity, Instagram-rooftop factories.

### Secondary — Gulf & Russian luxury leisure
Couple or small family; AR/RU primary. 4–7 nights. Needs clear room facts, WhatsApp, dignified RTL. Anti: vague policies, English-only fine print.

### Tertiary — Turkish creative class & diaspora
Istanbul weekender, anniversary. TR voice that respects intelligence. Anti: tourist-trap tone, performative Ottoman.

**Job to be done:** Book a real boutique on the Bosphorus in ≤3 clicks — know the price, submit a talep, get confirmed by a person.

---

## Product Purpose

Direct booking site for an **8–20 room** Istanbul boutique on the **Rumeli Bosphorus shore**. v1: **booking request** → admin confirm/reject → email. No online payment.

**Success:** Best-in-class boutique hotel web experience in Turkey — design, motion, copy, booking UX, perf, security — verified by detect + e2e + security pass.

---

## Brand Personality

**Name:** **Rumeli Konak** *(working — Rumeli = European shore; Konak = guesthouse, not palace)*

| | |
|---|---|
| **3 words** | stone · linen · murmur |
| **TR** | taş · keten · fısıltı |
| **Voice** | Warm **siz**, short sentences, concrete place (quay, ferry, cumbalı light) |
| **Emotion** | Calm arrival — shade on stone, water at a distance, host remembers your name |
| **Promise** | *Doğrudan bizden — en iyi fiyat, gerçek insan onayı.* |

### Anti-references
Sultan · Pasha · Palace · navy-gold fintech luxury · cream/sand AI body · Ottoman costume · Aegean/Bodrum copy · OTA widget · hero metrics · section eyebrows · Liquid Glass / generic navy from ui-ux-pro-max (rejected)

### Design principles
1. **Photography is the design** — type and UI serve the strait, not the reverse  
2. **Direct booking = relationship** — talep, not discount panic  
3. **≤3 clicks to talep** — quick-book + sticky bar non-negotiable  
4. **Four locales, one dignity** — AR RTL is first-class, not mirrored EN  
5. **Prove it ships** — screenshot, detect, e2e, security before “done”

---

## Conversion goals

| Step | Action |
|------|--------|
| 0 | Land `/tr` — hero + book path ≤2s LCP |
| 1 | Intent — hero CTA / quick-book / room card |
| 2 | Room detail — prefilled dates from quick-book |
| 3 | Submit `#booking-form` → success |

**Fast path:** home quick-book → submit → guest form → submit (**2 nav clicks**).  
**Browse max:** home → odalar → room → submit (**3 clicks**).

Secondary: live price estimate · sticky book bar after scroll · WhatsApp for RU/AR.

---

## Accessibility & Inclusion

- WCAG **2.1 AA** target; body text ≥4.5:1, large text ≥3:1  
- `prefers-reduced-motion: reduce` — crossfade, no parallax/marquee  
- RTL: `[dir="rtl"]` mirrors nav, forms, book bar  
- Focus visible on all interactive elements  
- Date inputs and selects keyboard-accessible

---

## Agent workflow

1. Read `docs/PRODUCT.md` + `docs/DESIGN.md`  
2. `/impeccable craft` before UI code  
3. Browser screenshot after each surface  
4. `node .cursor/skills/impeccable/scripts/detect.mjs "http://localhost:3847/tr"`  
5. `npm run test:e2e` + `npm run agent:night`

**Research:** `docs/REFERENCES_ISTANBUL.md` · `docs/SHAPE_ISTANBUL.md` · `.firecrawl/*`
