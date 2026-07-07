# Deniz Konağı — Product Brief

## Overview

**Deniz Konağı** is a production-ready boutique hotel booking platform for the Turkish Mediterranean coast. Guests browse rooms, submit booking requests, and receive confirmation only after admin approval. The admin panel manages the full request lifecycle.

## Stack Decision

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Runtime | Node 20 | LTS, stable ecosystem |
| Server | **Express 5 + EJS SSR** | Simple SSR/hybrid model; minimal client JS; fast to ship; no React hydration overhead for a content-heavy hotel site |
| Database | SQLite (`node:sqlite`) | Zero-config MVP; built-in Node 22+ module |
| Email | Nodemailer + SMTP | Standard, `.env`-driven |
| E2E | Playwright | Full booking flow coverage |
| i18n | URL-prefix + JSON locales | `/tr`, `/en`, `/ru`, `/ar` with TR fallback |

**Why not Next.js?** This product is primarily SSR pages + a thin admin CRUD layer. Express + EJS keeps the stack transparent, avoids build complexity, and aligns with SQLite-in-process patterns. A future migration to Next.js is possible without changing the data model.

## Users

| Persona | Goals |
|---------|-------|
| **Guest** | Discover rooms, check availability feel, submit request, provide email, receive TR confirmation |
| **Admin (otel yöneticisi)** | Review pending requests, confirm or reject, trigger guest emails |

## Booking Flow

```
Browse → Select room & dates → Submit (status: pending)
  → Email capture step (if missing)
  → Admin reviews in /admin/bookings
  → Confirm → Turkish confirmation email sent
  → Reject → optional polite TR rejection email
```

## Scope (v1)

- ✅ 4 locales (TR default, AR RTL)
- ✅ 3 room types with i18n content
- ✅ Admin auth + booking management
- ✅ Email on confirm (mandatory TR body)
- ❌ Payment gateway
- ❌ Channel manager / PMS
- ❌ Real-time availability engine

## Brand

**Name:** Deniz Konağı (Sea Mansion)  
**Voice:** Warm, understated Mediterranean hospitality — confident but never corporate  
**Tagline (TR):** *Ege'nin sakin köşesinde, denizle iç içe.*

## Success Criteria

1. Full TR booking → admin confirm → email delivered (Ethereal/Mailhog in dev)
2. EN/RU/AR UI with correct RTL for AR
3. Premium visual design — editorial, calm, not generic SaaS
4. Playwright e2e green; security audit no critical issues
