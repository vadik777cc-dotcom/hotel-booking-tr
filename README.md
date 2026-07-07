# Deniz Konağı — Boutique Hotel Booking

Production-ready hotel booking platform with admin panel, 4-locale i18n (TR default), and Turkish confirmation emails.

## Quick Start

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

- Public: http://localhost:3847/tr
- Admin: http://localhost:3847/admin/login (`admin` / `deniz2026!`)

## Docs

- [PRODUCT.md](docs/PRODUCT.md)
- [ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [I18N.md](docs/I18N.md)
- [DESIGN.md](docs/DESIGN.md)
- [DEPLOY.md](docs/DEPLOY.md)

## Scripts

| Script | Description |
|--------|-------------|
| `npm run check` | Locale parity + docs validation |
| `npm run test:e2e` | Playwright full flow |
| `npm run qa:security:max` | Security audit |
| `npm run agent:orchestrate` | Parallel QA agents |

## Stack

Express 5 + EJS + SQLite + Nodemailer + Playwright
