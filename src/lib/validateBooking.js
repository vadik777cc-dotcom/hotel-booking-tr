import { getRoomById } from '../services/bookings.js';

const SUPPORTED_LOCALES = new Set(['tr', 'en', 'ru', 'ar']);
const MAX_NAME = 120;
const MAX_PHONE = 32;
const MAX_EMAIL = 254;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function tomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function validateBookingPayload(body) {
  const errors = [];
  const minCheckIn = tomorrowIso();

  const roomId = Number(body.room_id);
  const room = roomId ? getRoomById(roomId) : null;
  if (!room) errors.push('room_id');

  const checkIn = String(body.check_in || '').trim();
  const checkOut = String(body.check_out || '').trim();
  if (!DATE_RE.test(checkIn)) errors.push('check_in');
  if (!DATE_RE.test(checkOut)) errors.push('check_out');
  if (DATE_RE.test(checkIn) && checkIn < minCheckIn) errors.push('check_in');
  if (DATE_RE.test(checkIn) && DATE_RE.test(checkOut) && checkOut <= checkIn) errors.push('dates');

  const name = String(body.guest_name || '').trim();
  if (!name) errors.push('guest_name');
  else if (name.length > MAX_NAME) errors.push('guest_name');

  const guests = Number(body.guests);
  if (!Number.isInteger(guests) || guests < 1) errors.push('guests');
  else if (room && guests > room.max_guests) errors.push('guests');

  const email = body.guest_email?.trim();
  if (email) {
    if (email.length > MAX_EMAIL || !EMAIL_RE.test(email)) errors.push('guest_email');
  }

  const phone = body.guest_phone?.trim();
  if (phone && phone.length > MAX_PHONE) errors.push('guest_phone');

  const locale = String(body.locale || 'tr').trim();
  if (!SUPPORTED_LOCALES.has(locale)) errors.push('locale');

  return {
    errors,
    data: errors.length ? null : {
      room_id: roomId,
      check_in: checkIn,
      check_out: checkOut,
      guests,
      guest_name: name,
      guest_email: email || null,
      guest_phone: phone || null,
      locale,
    },
  };
}
