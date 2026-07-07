import { Router } from 'express';
import { createBooking, updateBookingEmail, getBookingById } from '../services/bookings.js';

const router = Router();

function validateBooking(body) {
  const errors = [];
  if (!body.room_id) errors.push('room_id');
  if (!body.check_in) errors.push('check_in');
  if (!body.check_out) errors.push('check_out');
  if (!body.guest_name?.trim()) errors.push('guest_name');
  if (body.check_in && body.check_out && body.check_in >= body.check_out) errors.push('dates');
  const guests = Number(body.guests);
  if (!guests || guests < 1 || guests > 6) errors.push('guests');
  return errors;
}

router.post('/bookings', (req, res) => {
  const errors = validateBooking(req.body);
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', fields: errors });
  }

  const booking = createBooking({
    room_id: Number(req.body.room_id),
    check_in: req.body.check_in,
    check_out: req.body.check_out,
    guests: Number(req.body.guests),
    guest_name: req.body.guest_name.trim(),
    guest_email: req.body.guest_email?.trim() || null,
    guest_phone: req.body.guest_phone?.trim() || null,
    locale: req.body.locale || 'tr',
  });

  res.status(201).json({ id: booking.id, needsEmail: !booking.guest_email });
});

router.patch('/bookings/:id/email', (req, res) => {
  const email = req.body.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  const booking = getBookingById(Number(req.params.id));
  if (!booking) return res.status(404).json({ error: 'Not found' });
  if (booking.status !== 'pending') {
    return res.status(400).json({ error: 'Booking not pending' });
  }
  const updated = updateBookingEmail(booking.id, email);
  res.json({ ok: true, id: updated.id });
});

export default router;
