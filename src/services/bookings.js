import db, { hydrateRoom, hydrateBooking } from '../db/index.js';

export function getAllRooms() {
  const rows = db.prepare('SELECT * FROM rooms ORDER BY sort_order').all();
  return rows.map(hydrateRoom);
}

export function getRoomBySlug(slug) {
  const row = db.prepare('SELECT * FROM rooms WHERE slug = ?').get(slug);
  return hydrateRoom(row);
}

export function getRoomById(id) {
  const row = db.prepare('SELECT * FROM rooms WHERE id = ?').get(id);
  return hydrateRoom(row);
}

export function createBooking(data) {
  const result = db.prepare(`
    INSERT INTO bookings (room_id, check_in, check_out, guests, guest_name, guest_email, guest_phone, locale, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
  `).run(
    data.room_id,
    data.check_in,
    data.check_out,
    data.guests,
    data.guest_name,
    data.guest_email || null,
    data.guest_phone || null,
    data.locale || 'tr'
  );
  return getBookingById(result.lastInsertRowid);
}

export function getBookingById(id) {
  const row = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
  return hydrateBooking(row);
}

export function updateBookingEmail(id, email) {
  db.prepare('UPDATE bookings SET guest_email = ? WHERE id = ?').run(email, id);
  return getBookingById(id);
}

export function getAllBookings(status) {
  const base = `
    SELECT b.*, r.slug as room_slug, r.names_json as room_names_json
    FROM bookings b
    JOIN rooms r ON r.id = b.room_id
  `;
  if (status) {
    return db.prepare(base + ' WHERE b.status = ? ORDER BY b.created_at DESC').all(status).map(enrichBookingRow);
  }
  return db.prepare(base + ' ORDER BY b.created_at DESC').all().map(enrichBookingRow);
}

function enrichBookingRow(row) {
  const booking = hydrateBooking(row);
  booking.room_slug = row.room_slug;
  booking.room_names = JSON.parse(row.room_names_json || '{}');
  return booking;
}

export function getBookingDetail(id) {
  const row = db.prepare(`
    SELECT b.*, r.slug as room_slug, r.names_json as room_names_json, r.price_per_night
    FROM bookings b
    JOIN rooms r ON r.id = b.room_id
    WHERE b.id = ?
  `).get(id);
  if (!row) return null;
  return enrichBookingRow(row);
}

export function confirmBooking(id) {
  db.prepare(`
    UPDATE bookings SET status = 'confirmed', confirmed_at = datetime('now'), rejected_at = NULL
    WHERE id = ? AND status = 'pending'
  `).run(id);
  return getBookingDetail(id);
}

export function rejectBooking(id, note) {
  db.prepare(`
    UPDATE bookings SET status = 'rejected', rejected_at = datetime('now'), admin_note = ?
    WHERE id = ? AND status = 'pending'
  `).run(note || null, id);
  return getBookingDetail(id);
}

export function markEmailSent(id, error = null) {
  if (error) {
    db.prepare('UPDATE bookings SET email_error = ? WHERE id = ?').run(error, id);
  } else {
    db.prepare("UPDATE bookings SET email_sent_at = datetime('now'), email_error = NULL WHERE id = ?").run(id);
  }
}

export function countBookingsByStatus() {
  const rows = db.prepare('SELECT status, COUNT(*) as count FROM bookings GROUP BY status').all();
  return Object.fromEntries(rows.map(r => [r.status, r.count]));
}
