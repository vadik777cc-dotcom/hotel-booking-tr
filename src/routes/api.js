import { Router } from 'express';
import { createBooking, updateBookingEmail, getBookingById } from '../services/bookings.js';
import { validateBookingPayload } from '../lib/validateBooking.js';
import { rateLimit } from '../middleware/rateLimit.js';

const router = Router();

const bookingRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  message: 'Too many booking requests',
});

router.post('/bookings', bookingRateLimit, (req, res) => {
  const { errors, data } = validateBookingPayload(req.body);
  if (errors.length) {
    return res.status(400).json({ error: 'Validation failed', fields: errors });
  }

  const booking = createBooking(data);
  res.status(201).json({ id: booking.id, needsEmail: !booking.guest_email });
});

router.patch('/bookings/:id/email', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }), (req, res) => {
  const email = req.body.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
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
