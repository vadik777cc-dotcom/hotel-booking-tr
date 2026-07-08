import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER) {
    console.warn('[email] SMTP not configured (need SMTP_HOST + SMTP_USER) — emails will be logged only');
    return null;
  }
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: false,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

function formatDateTR(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function buildConfirmationEmail({ booking, roomName }) {
  const hotel = process.env.HOTEL_NAME || 'Deniz Konağı';
  const subject = `Rezervasyonunuz Onaylandı — ${hotel}`;
  const text = `Merhaba ${booking.guest_name},

${formatDateTR(booking.check_in)} - ${formatDateTR(booking.check_out)} tarihleri arasında ${roomName} odanız onaylandı.

Rezervasyon No: #${booking.id}
Misafir sayısı: ${booking.guests}

Sorularınız için: ${process.env.HOTEL_EMAIL || 'info@denizkonagi.com'} | ${process.env.HOTEL_PHONE || ''}

Saygılarımızla,
${hotel}`;

  const html = `
<!DOCTYPE html>
<html lang="tr">
<body style="font-family: Georgia, serif; color: #2C2825; line-height: 1.6; max-width: 560px;">
  <h1 style="color: #1B4D5C; font-weight: normal;">Rezervasyonunuz Onaylandı</h1>
  <p>Merhaba <strong>${booking.guest_name}</strong>,</p>
  <p><strong>${formatDateTR(booking.check_in)}</strong> – <strong>${formatDateTR(booking.check_out)}</strong> tarihleri arasında <em>${roomName}</em> odanız onaylandı.</p>
  <table style="margin: 24px 0; border-collapse: collapse;">
    <tr><td style="padding: 4px 16px 4px 0; color: #6B6560;">Rezervasyon No</td><td>#${booking.id}</td></tr>
    <tr><td style="padding: 4px 16px 4px 0; color: #6B6560;">Misafir</td><td>${booking.guests} kişi</td></tr>
  </table>
  <p style="color: #6B6560; font-size: 14px;">Sorularınız için: ${process.env.HOTEL_EMAIL || 'info@denizkonagi.com'}</p>
  <p>Saygılarımızla,<br><strong>${hotel}</strong></p>
</body>
</html>`;

  return { subject, text, html };
}

export function buildRejectionEmail({ booking, roomName }) {
  const hotel = process.env.HOTEL_NAME || 'Deniz Konağı';
  const subject = `Rezervasyon Talebiniz — ${hotel}`;
  const text = `Merhaba ${booking.guest_name},

${formatDateTR(booking.check_in)} - ${formatDateTR(booking.check_out)} tarihleri için ${roomName} odasına ilişkin talebiniz maalesef bu sefer karşılanamamaktadır.

Başka tarihler için bizimle iletişime geçmekten çekinmeyin.

Saygılarımızla,
${hotel}`;

  const html = `
<!DOCTYPE html>
<html lang="tr">
<body style="font-family: Georgia, serif; color: #2C2825; line-height: 1.6; max-width: 560px;">
  <h1 style="color: #1B4D5C; font-weight: normal;">Rezervasyon Talebi</h1>
  <p>Merhaba <strong>${booking.guest_name}</strong>,</p>
  <p>${formatDateTR(booking.check_in)} – ${formatDateTR(booking.check_out)} tarihleri için <em>${roomName}</em> odasına ilişkin talebiniz maalesef bu sefer karşılanamamaktadır.</p>
  <p>Başka tarihler için bizimle iletişime geçmekten çekinmeyin.</p>
  <p>Saygılarımızla,<br><strong>${hotel}</strong></p>
</body>
</html>`;

  return { subject, text, html };
}

export async function sendEmail({ to, subject, text, html }) {
  const transport = getTransporter();
  const from = process.env.MAIL_FROM || 'Deniz Konağı <noreply@denizkonagi.com>';

  if (!transport) {
    console.log('[email:mock]', { to, subject, text: text.slice(0, 120) + '...' });
    return { messageId: 'mock-' + Date.now(), preview: true };
  }

  const info = await transport.sendMail({ from, to, subject, text, html });
  return info;
}
