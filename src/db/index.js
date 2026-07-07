import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'hotel.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    names_json TEXT NOT NULL,
    descriptions_json TEXT NOT NULL,
    amenities_json TEXT NOT NULL,
    price_per_night INTEGER NOT NULL,
    images_json TEXT NOT NULL,
    max_guests INTEGER NOT NULL DEFAULT 2,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_id INTEGER NOT NULL REFERENCES rooms(id),
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    guest_name TEXT NOT NULL,
    guest_email TEXT,
    guest_phone TEXT,
    locale TEXT NOT NULL DEFAULT 'tr',
    status TEXT NOT NULL DEFAULT 'pending',
    admin_note TEXT,
    email_error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    confirmed_at TEXT,
    rejected_at TEXT,
    email_sent_at TEXT
  );

  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
  CREATE INDEX IF NOT EXISTS idx_bookings_created ON bookings(created_at DESC);
`);

export default db;

export function parseJsonField(value, fallback = {}) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function hydrateRoom(row) {
  if (!row) return null;
  return {
    ...row,
    names: parseJsonField(row.names_json),
    descriptions: parseJsonField(row.descriptions_json),
    amenities: parseJsonField(row.amenities_json),
    images: parseJsonField(row.images_json, []),
  };
}

export function hydrateBooking(row) {
  if (!row) return null;
  return { ...row };
}
