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
    errorEl.textContent = form.dataset.errFuture || 'Check-in must be in the future';
    errorEl.hidden = false;
    return;
  }

  if (data.check_out <= data.check_in) {
    errorEl.textContent = form.dataset.errCheckout || 'Check-out must be after check-in';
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

function initBookingCalc() {
  const form = document.getElementById('booking-form');
  const totalEl = document.getElementById('booking-total');
  const priceInput = document.getElementById('price-per-night');
  if (!form || !totalEl || !priceInput) return;

  const price = Number(priceInput.value);
  const nightsLabel = form.dataset.nightsLabel || 'gece';
  const totalLabel = form.dataset.totalLabel || 'Toplam';

  const update = () => {
    const checkIn = form.check_in?.value;
    const checkOut = form.check_out?.value;
    if (!checkIn || !checkOut) {
      totalEl.hidden = true;
      return;
    }
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000);
    if (nights <= 0) {
      totalEl.hidden = true;
      return;
    }
    totalEl.textContent = `${nights} ${nightsLabel} · ${totalLabel}: ₺${(nights * price).toLocaleString('tr-TR')}`;
    totalEl.hidden = false;
  };

  form.addEventListener('change', update);
  form.addEventListener('input', update);

  const params = new URLSearchParams(window.location.search);
  if (params.get('check_in')) form.check_in.value = params.get('check_in');
  if (params.get('check_out')) form.check_out.value = params.get('check_out');
  if (params.get('guests')) form.guests.value = params.get('guests');
  update();
}

document.addEventListener('DOMContentLoaded', initBookingCalc);
