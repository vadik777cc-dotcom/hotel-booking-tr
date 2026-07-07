document.getElementById('booking-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const errorEl = document.getElementById('form-error');
  errorEl.hidden = true;

  const data = Object.fromEntries(new FormData(form));
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  if (data.check_in < minDate) {
    errorEl.textContent = 'Check-in must be in the future';
    errorEl.hidden = false;
    return;
  }

  try {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed');

    const base = window.SUCCESS_URL || '/tr/rezervasyon/basarili';
    const sep = base.includes('?') ? '&' : '?';
    window.location.href = `${base}${sep}id=${json.id}${json.needsEmail ? '&email=1' : ''}`;
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
});
