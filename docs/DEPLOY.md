# Deployment — Deniz Konağı

## Requirements

- Node.js 20+
- Writable `./data/` for SQLite
- SMTP credentials (production: SendGrid, Mailgun, or hotel provider)

## Environment Variables

Copy `.env.example` → `.env` and set:

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Default 3847 |
| `SESSION_SECRET` | Yes (prod) | Random 32+ chars |
| `DATABASE_PATH` | No | Default `./data/hotel.db` |
| `SMTP_*` | Yes (email) | Nodemailer transport |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Seed only | Override seed credentials |

## Local Development

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
# → http://localhost:3847/tr
# Admin → http://localhost:3847/admin/login
```

## Production (VPS / Railway / Render)

1. Set `NODE_ENV=production`
2. Use persistent volume for `data/hotel.db`
3. Put reverse proxy (nginx/Caddy) with TLS in front
4. Set secure session cookie: `trust proxy` enabled in Express

## CI

GitHub Actions runs on PR:
- `npm run check`
- `npm run test:e2e`
- `npm run qa:security:max`

Nightly: full `npm run agent:night`

## Database Backup

SQLite file at `DATABASE_PATH`. Schedule daily copy:

```bash
sqlite3 data/hotel.db ".backup 'backup-$(date +%F).db'"
```

## Health Check

`GET /health` → `{ "ok": true }`
