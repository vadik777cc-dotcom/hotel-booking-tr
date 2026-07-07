# Architecture — Deniz Konağı

## System Diagram

```mermaid
flowchart TB
  subgraph Public["Public Site"]
    HOME["/tr — Home"]
    ROOMS["/tr/odalar"]
    DETAIL["/tr/odalar/:slug"]
    SUCCESS["/tr/rezervasyon/basarili"]
  end

  subgraph API["API Layer"]
    POST_B["POST /api/bookings"]
    PATCH_E["PATCH /api/bookings/:id/email"]
  end

  subgraph Admin["Admin Panel"]
    LOGIN["/admin/login"]
    LIST["/admin/bookings"]
    DETAIL_A["/admin/bookings/:id"]
    CONFIRM["PATCH /admin/api/bookings/:id/confirm"]
    REJECT["PATCH /admin/api/bookings/:id/reject"]
  end

  subgraph Services["Services"]
    DB[(SQLite)]
    MAIL[Nodemailer SMTP]
  end

  DETAIL --> POST_B
  POST_B --> DB
  POST_B --> SUCCESS
  SUCCESS --> PATCH_E
  PATCH_E --> DB
  LIST --> DB
  DETAIL_A --> CONFIRM
  DETAIL_A --> REJECT
  CONFIRM --> DB
  CONFIRM --> MAIL
  REJECT --> DB
  REJECT --> MAIL
```

## Data Model

```mermaid
erDiagram
  rooms ||--o{ bookings : has
  admin_users ||--o{ admin_sessions : authenticates

  rooms {
    int id PK
    text slug UK
    text names_json
    text descriptions_json
    text amenities_json
    int price_per_night
    text images_json
    int max_guests
    int sort_order
  }

  bookings {
    int id PK
    int room_id FK
    text check_in
    text check_out
    int guests
    text guest_name
    text guest_email
    text guest_phone
    text locale
    text status
    text admin_note
    text created_at
    text confirmed_at
    text rejected_at
    text email_sent_at
  }

  admin_users {
    int id PK
    text username UK
    text password_hash
    text created_at
  }
```

### Status Flow

`pending` → `confirmed` | `rejected`

Email is sent **only** on transition to `confirmed` (and optionally `rejected`).

## Routes

### Public (locale prefix: `tr|en|ru|ar`)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/:locale` | Home |
| GET | `/:locale/odalar` | Room list |
| GET | `/:locale/odalar/:slug` | Room detail + booking form |
| GET | `/:locale/rezervasyon/basarili` | Success + email capture |
| GET | `/:locale/hakkimizda` | About (optional) |

### API

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/bookings` | — | Create pending booking |
| PATCH | `/api/bookings/:id/email` | — | Add/update guest email |

### Admin

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/admin/login` | — | Login form |
| POST | `/admin/login` | — | Session create |
| POST | `/admin/logout` | session | Logout |
| GET | `/admin/bookings` | session | List bookings |
| GET | `/admin/bookings/:id` | session | Detail |
| PATCH | `/admin/api/bookings/:id/confirm` | session | Confirm + email |
| PATCH | `/admin/api/bookings/:id/reject` | session | Reject + optional email |

## i18n Routing

```mermaid
flowchart LR
  REQ[Request] --> MW[i18n middleware]
  MW -->|"/tr/odalar"| TR[locale=tr dir=ltr]
  MW -->|"/en/rooms redirect"| EN[locale=en]
  MW -->|"/ar/..."| AR[locale=ar dir=rtl]
  MW -->|"/"| REDIR[302 → /tr]
  TR --> FALLBACK[Missing key → tr.json]
  AR --> RTL[html dir=rtl + mirrored CSS]
```

Localized path slugs:
- TR: `/odalar`, `/rezervasyon/basarili`
- EN: `/rooms`, `/booking/success`
- RU: `/nomera`, `/bronirovanie/uspeh`
- AR: `/ghurf`, `/hajz/najah`

## Email Flow

1. Admin clicks **Onayla** → `PATCH confirm`
2. Service loads booking + room (TR name for email body)
3. Nodemailer sends Turkish template regardless of `booking.locale`
4. On SMTP failure: log to console + store `email_error` in admin view
5. Simple retry: admin can re-trigger confirm if `email_sent_at` is null

## Security

- `helmet` headers
- Session cookie `httpOnly`, `sameSite: lax`
- Admin routes behind session middleware
- CSRF: same-origin form posts + `Content-Type` checks on API
- Password hashing: bcrypt
- No secrets in repo; `.env` for SMTP

## Directory Layout

```
src/
  server.js          # HTTP listen
  app.js             # Express app factory
  db/                # SQLite init, seed
  middleware/        # i18n, auth, locale paths
  routes/            # public, api, admin
  services/          # email, bookings
  locales/           # tr, en, ru, ar JSON
  views/             # EJS templates
public/
  css/               # tokens, main, admin
  js/                # minimal client JS
tests/e2e/           # Playwright
scripts/agent/       # QA orchestration
docs/                # product docs
design/              # tokens.json
```
