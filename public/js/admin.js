document.getElementById('btn-confirm')?.addEventListener('click', async () => {
  const id = document.querySelector('.admin-detail')?.dataset.bookingId;
  const msg = document.getElementById('action-msg');
  if (!confirm('Rezervasyonu onaylamak istediğinize emin misiniz?')) return;

  const res = await fetch(`/admin/api/bookings/${id}/confirm`, { method: 'PATCH', credentials: 'same-origin' });
  const json = await res.json();
  msg.hidden = false;
  if (res.ok) {
    msg.textContent = json.emailWarning
      ? 'Onaylandı (e-posta uyarısı: SMTP yapılandırın)'
      : 'Onaylandı. E-posta gönderildi.';
    msg.className = 'action-msg success';
    setTimeout(() => location.reload(), 1200);
  } else {
    msg.textContent = json.error || json.detail || 'Hata';
    msg.className = 'action-msg error';
  }
});

document.getElementById('btn-reject')?.addEventListener('click', async () => {
  const id = document.querySelector('.admin-detail')?.dataset.bookingId;
  const msg = document.getElementById('action-msg');
  if (!confirm('Rezervasyonu reddetmek istediğinize emin misiniz?')) return;

  const res = await fetch(`/admin/api/bookings/${id}/reject`, {
    method: 'PATCH',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  const json = await res.json();
  msg.hidden = false;
  if (res.ok) {
    msg.textContent = 'Reddedildi.';
    msg.className = 'action-msg success';
    setTimeout(() => location.reload(), 1200);
  } else {
    msg.textContent = json.error || 'Hata';
    msg.className = 'action-msg error';
  }
});
