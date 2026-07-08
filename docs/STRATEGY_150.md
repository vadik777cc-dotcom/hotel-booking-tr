# Deniz Konağı — 150-Point Strategy (Q/A/Solutions/Recommendations)

## A. 50 вопросов × ответы (продукт и ЦА)

1. **Кто ЦА?** — Пары 35–55, доход выше среднего, EU/TR/RU/GCC, ищут boutique Aegean, не all-inclusive.
2. **Зачем приходят?** — Спокойствие, вид на море, «только для нас», прямое бронирование.
3. **Что боятся?** — Обман ценой, плохие фото, сложная форма, отсутствие подтверждения.
4. **Что хотят видеть первым?** — Реальное море/камень, не stock lobby.
5. **Язык?** — TR основа; EN/RU/AR для иностранцев.
6. **Устройство?** — 60% mobile; desktop = «мечта перед поездкой».
7. **Конкурент?** — Booking.com, не другие boutique-сайты.
8. **Отличие?** — 8 номеров, adults-calm, direct rate, Bodrum authenticity.
9. **Tone of voice?** — Тихая уверенность, не крик «LUXURY!!!».
10. **Доверие?** — Since 2018, прямой контакт, прозрачная заявка без оплаты сейчас.
11. **Соцдоказательство?** — Рейтинг 4.9, отзывы (можно добавить позже).
12. **Hero message?** — Эmotion: «Ege'de sadece sizin için ayrılmış 8 oda».
13. **Primary CTA?** — Müsaitlik kontrol / Rezervasyon talebi.
14. **Secondary CTA?** — Odaları incele.
15. **Сколько кликов до заявки?** — ≤3 с любой страницы.
16. **Нужен ли каталог?** — Да, 3 номера с чёткими фото и ценой.
17. **Нужен ли about?** — Да, коротко: камень, семья, Bodrum.
18. **Email flow?** — После заявки → admin onay → TR email.
19. **Оплата онлайн?** — Нет в v1 (снижает барьер заявки).
20. **RTL?** — AR обязателен.
21. **SEO?** — Bodrum butik otel, Ege manzaralı oda.
22. **Скорость?** — LCP < 2.5s, без тяжёлых JS.
23. **Accessibility?** — Конtrast 4.5:1, focus states, reduced motion.
24. **Brand name?** — Deniz Konağı = sea + konak (Turkish soul).
25. **Фото стиль?** — Material: stone, linen, olive, sea at dusk.
26. **Избегать?** — Purple mesh, gaming fonts, scroll-snap circus.
27. **Референс tier?** — Alura Alaçatı, Museum Hotel calm, Aman restraint.
28. **Цена показывать?** — Да, «₺X gecelik» early (filters tire-kickers fairly).
29. **Calendar UX?** — Native date + min stay hint optional.
30. **Guest count?** — 1–2 per room type.
31. **Phone optional?** — Да, email важнее для confirm.
32. **Admin?** — Minimalist panel (уже есть).
33. **Urgency?** — Честное «8 oda» не fake countdown.
34. **Return visitors?** — Direct book bar remembers locale.
35. **WhatsApp?** — Optional link footer (TR market).
36. **Map?** — Bodrum pin (static, phase 2).
37. **Gallery?** — Per room 3+ images.
38. **Amenities?** — Icons/text chips, not paragraphs.
39. **Mobile book bar?** — Sticky bottom strip.
40. **Desktop book bar?** — In hero + sticky on scroll.
41. **404?** — Branded, link home/rooms.
42. **Loading?** — Skeleton none; fast SSR EJS.
43. **Analytics?** — Phase 2.
44. **Legal?** — Footer rights, privacy phase 2.
45. **Conversion metric?** — Completed booking request.
46. **Drop-off fix?** — Price preview + fewer fields first step.
47. **Post-submit?** — Success + email capture if missing.
48. **Rejection email?** — TR polite (optional).
49. **Multi-room?** — One request per room (simple).
50. **North star?** — Guest thinks: «This feels like a €500/night property» before seeing price.

## B. 50 решений реализации × инструмент

1. Stack Express+EJS+SQLite — сохранить. **Tool:** existing codebase.
2. Design register: brand not app. **Tool:** impeccable `reference/brand.md`.
3. PRODUCT.md — обновить. **Tool:** docs/.
4. Firecrawl Alura/Museum refs. **Tool:** firecrawl MCP/CLI.
5. Palette: stone + teal + terracotta OKLCH. **Tool:** impeccable `palette.mjs`.
6. Typography: Instrument Serif + DM Sans. **Tool:** Google Fonts.
7. Hero: 55/45 split editorial. **Tool:** `/impeccable craft home`.
8. Sticky book strip component. **Tool:** EJS partial + JS.
9. 2-step book modal (dates→details). **Tool:** dk-book.js.
10. Price calc live. **Tool:** booking-form.js.
11. Room rows alternating. **Tool:** CSS Grid.
12. Motion subtle 400ms ease-out-quart. **Tool:** emil-design-eng.
13. No scroll-snap. **Tool:** design-taste dials VARIANCE 7 MOTION 5.
14. preToolUse hook. **Tool:** impeccable hook.
15. Browser verify desktop+mobile. **Tool:** cursor-ide-browser.
16. i18n 4 locales. **Tool:** tr.json etc.
17. RTL AR. **Tool:** dir=rtl CSS logical props.
18. Admin unchanged. **Tool:** minimalist-ui skill ref.
19. Email TR on confirm. **Tool:** nodemailer existing.
20. Playwright full flow. **Tool:** test:e2e.
21. agent:eval smoke. **Tool:** npm scripts.
22. review-animations pass. **Tool:** review-animations skill.
23. Anti-slop audit before ship. **Tool:** `/impeccable audit`.
24. Cache bust ?v=7. **Tool:** head-public.
25. Image Unsplash Aegean curated. **Tool:** seed + hero URLs.
26. Semantic HTML sections. **Tool:** craft accessibility.
27. Focus visible on all buttons. **Tool:** CSS :focus-visible.
28. prefers-reduced-motion. **Tool:** CSS media query.
29. Book bar on all public pages. **Tool:** partial book-strip.ejs.
30. URL prefill check_in/out. **Tool:** URLSearchParams.
31. Success email step. **Tool:** success.js existing.
32. Quick path: strip → room detail form. **Tool:** route + hash #book.
33. GitHub PR when ready. **Tool:** user-github MCP.
34. .impeccable.md v7 Taş & Deniz. **Tool:** project rule.
35. design-agent-skills rule. **Tool:** .cursor/rules if synced.
36. excalidraw booking flow diagram. **Tool:** excalidraw MCP (optional).
37. SECURITY review admin. **Tool:** review-security.
38. Parallel QA. **Tool:** agent:routine:parallel-qa.
39. docs/DESIGN_DECISION v7. **Tool:** markdown.
40. Remove mesh/morph CSS entirely. **Tool:** delete old classes.
41. Footer contact + book CTA. **Tool:** footer.ejs.
42. Room cards: one featured large. **Tool:** bento asymmetric calm.
43. Form validation TR messages. **Tool:** locales booking.errors.*
44. Structured data Hotel (phase 2). **Tool:** JSON-LD later.
45. Service worker skip. **Tool:** none v1.
46. Compress CSS single file. **Tool:** main.css.
47. Playwright mobile 390. **Tool:** playwright config.
48. stop-eval-followup if tests fail. **Tool:** hooks if synced.
49. STRATEGY_150 this file. **Tool:** docs.
50. Ship v7 «Taş & Deniz Editorial». **Tool:** implement now.

## C. 50 дизайн-вопросов × ответы

1. **Hero высота?** — 92vh, не 100vh (не режет navbar).
2. **Hero layout?** — Текст слева, фото справа bleed.
3. **Hero фон?** — Фото + лёгкий gradient снизу, не mesh.
4. **Hero заголовок?** — Serif 48–64px, sentence case, не ALL CAPS.
5. **Hero подзаголовок?** — 18px, max 42ch, muted teal-gray.
6. **Кнопки форма?** — Pill 48px height, terracotta fill primary.
7. **Кнопки вторичные?** — Outline teal 1px, transparent bg.
8. **Hover кнопок?** — translateY(-1px) + shadow tinted terracotta.
9. **Font display?** — Instrument Serif.
10. **Font body?** — DM Sans 400/500.
11. **Body bg?** — #F6F4EF stone (chroma near 0).
12. **Text color?** — #1B2B34 deep blue-gray.
13. **Accent?** — #B85C38 terracotta один.
14. **Links?** — Teal underline offset.
15. **Nav?** — Fixed, white blur on scroll, minimal links.
16. **Lang switch?** — Small caps pills.
17. **Room list?** — Zig-zag full bleed alternating.
18. **Room card shadow?** — Soft teal-tinted, not black 0.2.
19. **Images?** — radius 0 or 4px max (editorial sharp).
20. **Spacing scale?** — 8px base, sections 96–128px.
21. **Grid max?** — 1140px.
22. **Book strip?** — White bar, shadow up, 4 fields inline desktop.
23. **Book strip mobile?** — Collapsed «Rezervasyon» expands sheet.
24. **Modal?** — Center sheet, not bottom (premium calm).
25. **Inputs?** — 44px, border #D8D4CC, focus terracotta ring.
26. **Date pickers?** — Native, min tomorrow.
27. **Price display?** — Tabular nums, gold-teal accent line.
28. **Trust badges?** — «8 oda · 2018 · Doğrudan rezervasyon» under hero.
29. **Marquee?** — NO (cheap).
30. **Parallax?** — NO mouse parallax.
31. **Animation hero?** — Fade up 24px once, stagger 80ms.
32. **Section dividers?** — Hairline #E8E4DC.
33. **Quote block?** — Serif italic one line, centered, lots of air.
34. **Footer?** — Dark teal #1B3A4B, gold text links.
35. **Icons?** — None or minimal unicode, no icon soup.
36. **Photos count hero?** — 1 strong, not carousel.
37. **Carousel rooms?** — NO horizontal scroll gimmick.
38. **Video hero?** — Phase 2; static photo v7.
39. **Dark mode?** — NO split; light editorial only public.
40. **Admin?** — Stay neutral gray (existing).
41. **Success page?** — Split calm, checkmark terracotta circle.
42. **404?** — Simple serif headline.
43. **Loading submit?** — Button text «Gönderiliyor…» disabled.
44. **Error states?** — Inline red below field.
45. **Empty states?** — N/A 3 rooms always.
46. **Microcopy TR?** — Warm formal «siz», not robotic.
47. **CTA copy?** — «Müsaitlik Talep Et» not «Submit».
48. **Contrast?** — Audit 4.5:1 body text.
49. **Surprise delight?** — Subtle photo zoom on room hover 1.03 scale.
50. **«Дорого» test?** — Whitespace + serif + real photo + book strip = premium.

## D. 50 дополнительных рекомендаций (инструменты)

1. `/impeccable teach` — обновить .impeccable.md
2. `/impeccable craft home` — hero + strip
3. `/impeccable layout rooms` — zig-zag
4. `/impeccable polish` — final pass
5. `/impeccable audit` — anti-slop gate
6. `design-taste-frontend` — VARIANCE 7 calm premium
7. `high-end-visual-design` — whitespace
8. `emil-design-eng` — easing
9. `review-animations` — checklist
10. `redesign-existing-projects` — audit old mesh
11. `brand` skill — voice TR
12. `design-system` — tokens.json sync
13. firecrawl — monthly ref scrape
14. excalidraw — booking flow diagram
15. cursor-ide-browser — screenshot proof
16. Playwright — regression
17. review-security — admin routes
18. review-bugbot — before PR
19. npm agent:eval
20. npm qa:security:max
21. hooks impeccable preToolUse
22. require-root-cause rule
23. stop-eval-followup
24. /babysit PR CI
25. /automate night QA
26. /loop dynamic fix tests
27. create-rule hotel-premium.mdc
28. stitch mockup (if key) — hero reference
29. image-to-code — from mock only
30. ui-ux-pro-max — form UX
31. minimalist-ui — admin only
32. banner-design — OG image later
33. Real guest photos replace Unsplash — prod
34. Professional copywriter TR — later
35. JSON-LD Hotel — SEO
36. WhatsApp float — TR guests
37. Google Maps embed — trust
38. TripAdvisor widget — social proof
39. Lighthouse CI — performance
40. WebP images Sharp pipeline — pamyat pattern
41. A/B CTA copy — later
42. Heatmap Hotjar — later
43. Email template HTML design — nodemailer
44. SMS confirm optional — later
45. Multi-currency display EUR — later
46. Seasonal pricing — admin
47. Calendar blocked dates — admin phase 2
48. Instagram feed strip — brand
49. Press «Condé Nast» quotes — if real
50. Never ship without browser screenshot approval

## E. Pipeline v7 (execution order)

1. Tokens + fonts (Instrument Serif, DM Sans)
2. `book-strip.ejs` global sticky booking
3. `home.ejs` editorial split hero
4. `main.css` full rewrite Taş & Deniz
5. `rooms.ejs` zig-zag
6. `room-detail.ejs` + 2-step feel in one panel
7. Locales CTA copy update
8. `dk-book.js` strip logic
9. Remove v6 mesh/book-pill
10. Playwright + browser verify
11. Update .impeccable.md
