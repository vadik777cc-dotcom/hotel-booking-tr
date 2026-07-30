# AGENTS.md

## Cursor Cloud specific instructions

Single Node.js service: **Deniz Konağı**, an Express 5 + EJS + SQLite hotel booking site with an admin panel. Standard commands live in `README.md` and `package.json` scripts.

### Services
- One web app only. Dev: `npm run dev` (auto-restart via `node --watch`). It listens on port `3847` (`/` redirects to `/tr`; admin at `/admin/login`, seeded creds `admin` / `deniz2026!`).

### Non-obvious caveats
- **Runtime requires Node >= 22.5**, not `>=20` as `engines` in `package.json` claims. The DB layer (`src/db/index.js`) uses the built-in `node:sqlite` (`DatabaseSync`), which only exists in newer Node. The VM's Node 22.x works and prints a harmless `ExperimentalWarning: SQLite is an experimental feature`. There is no `better-sqlite3`/native compile step.
- **No `.env` is required to run.** All settings have in-code defaults (port 3847, `data/hotel.db`, admin `admin`/`deniz2026!`). Copy `.env.example` to `.env` only if you want to override them.
- **DB auto-seeds.** `createApp()` calls `seed()` on startup and `src/db/seed.js` also seeds on import, so the server creates `data/hotel.db` and seeds 3 rooms + the admin user automatically. `npm run seed` is optional. The DB file is gitignored.
- **Confirmation emails fail in dev and that is expected.** `.env.example` ships empty SMTP creds, so confirming a booking records an `email_error` (e.g. `530 authentication Required`) on the booking, but the booking still transitions to `confirmed`. To exercise real email, set `SMTP_USER`/`SMTP_PASS` (Ethereal works: https://ethereal.email).
- **e2e tests manage their own server.** `npm run test:e2e` (Playwright) starts/reuses the server on 3847 with `SMTP_HOST=''` so no mail is attempted. Requires the Chromium browser binary (`npx playwright install chromium`).

### Lint / test / run
- Lint/validation: `npm run check` (locale-parity + required-docs check).
- e2e tests: `npm run test:e2e`.
- Run dev server: `npm run dev`.
