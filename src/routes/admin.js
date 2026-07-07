import { Router } from 'express';
import { requireAdmin, requireAdminApi, loginAdmin } from '../middleware/auth.js';
import {
  getAllBookings,
  getBookingDetail,
  confirmBooking,
  rejectBooking,
  markEmailSent,
} from '../services/bookings.js';
import { buildConfirmationEmail, buildRejectionEmail, sendEmail } from '../services/email.js';

const router = Router();

router.get('/login', (req, res) => {
  if (req.session?.adminId) return res.redirect('/admin/bookings');
  res.render('admin/login', { title: 'Admin Giriş', error: null });
});

router.post('/login', (req, res) => {
  const user = loginAdmin(req.body.username, req.body.password);
  if (!user) {
    return res.status(401).render('admin/login', { title: 'Admin Giriş', error: 'Geçersiz kullanıcı adı veya şifre' });
  }
  req.session.adminId = user.id;
  req.session.adminUsername = user.username;
  res.redirect('/admin/bookings');
});

router.post('/logout', requireAdmin, (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
});

router.get('/bookings', requireAdmin, (req, res) => {
  const status = req.query.status || '';
  const bookings = getAllBookings(status || null);
  res.render('admin/bookings', {
    title: 'Rezervasyonlar',
    bookings,
    filter: status,
    roomNameTr: (b) => b.room_names?.tr || b.room_slug,
  });
});

router.get('/bookings/:id', requireAdmin, (req, res) => {
  const booking = getBookingDetail(Number(req.params.id));
  if (!booking) return res.status(404).send('Not found');
  res.render('admin/booking-detail', {
    title: `Rezervasyon #${booking.id}`,
    booking,
    roomNameTr: booking.room_names?.tr || booking.room_slug,
  });
});

const apiRouter = Router();

apiRouter.patch('/bookings/:id/confirm', requireAdminApi, async (req, res) => {
  const id = Number(req.params.id);
  const booking = getBookingDetail(id);
  if (!booking) return res.status(404).json({ error: 'Not found' });
  if (booking.status !== 'pending') return res.status(400).json({ error: 'Not pending' });
  if (!booking.guest_email) return res.status(400).json({ error: 'Guest email required' });

  const confirmed = confirmBooking(id);
  const roomName = confirmed.room_names?.tr || confirmed.room_slug;
  const { subject, text, html } = buildConfirmationEmail({ booking: confirmed, roomName });

  try {
    await sendEmail({ to: confirmed.guest_email, subject, text, html });
    markEmailSent(id);
  } catch (err) {
    markEmailSent(id, err.message);
    return res.json({ ok: true, status: 'confirmed', emailWarning: err.message });
  }

  res.json({ ok: true, status: 'confirmed' });
});

apiRouter.patch('/bookings/:id/reject', requireAdminApi, async (req, res) => {
  const id = Number(req.params.id);
  const booking = getBookingDetail(id);
  if (!booking) return res.status(404).json({ error: 'Not found' });
  if (booking.status !== 'pending') return res.status(400).json({ error: 'Not pending' });

  const rejected = rejectBooking(id, req.body.note);
  const roomName = rejected.room_names?.tr || rejected.room_slug;

  if (rejected.guest_email) {
    const { subject, text, html } = buildRejectionEmail({ booking: rejected, roomName });
    try {
      await sendEmail({ to: rejected.guest_email, subject, text, html });
      markEmailSent(id);
    } catch (err) {
      markEmailSent(id, err.message);
    }
  }

  res.json({ ok: true, status: 'rejected' });
});

router.use('/api', apiRouter);

export default router;
