function adminSure(message) {
  return window.__E2E__ === true || confirm(message);
}

function setAdminBusy(busy) {
  document.querySelectorAll('#btn-confirm, #btn-reject, #admin-login-btn').forEach((btn) => {
    if (!btn) return;
    btn.disabled = busy;
    btn.setAttribute('aria-busy', String(busy));
  });
}

async function adminFetch(url, options = {}) {
  const res = await fetch(url, { credentials: 'same-origin', ...options });
  if (res.status === 401) {
    window.location.href = '/admin/login';
    throw new Error('Unauthorized');
  }
  return res;
}

async function handleConfirm() {
  const id = document.querySelector('.admin-detail')?.dataset.bookingId;
  const msg = document.getElementById('action-msg');
  if (!id) return;
  if (!adminSure('Rezervasyonu onaylamak istediğinize emin misiniz?')) return;

  setAdminBusy(true);
  try {
    const res = await adminFetch(`/admin/api/bookings/${id}/confirm`, { method: 'PATCH' });
    const json = await res.json().catch(() => ({}));
    if (msg) {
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
    } else if (res.ok) {
      location.reload();
    }
  } catch (err) {
    if (msg && err.message !== 'Unauthorized') {
      msg.hidden = false;
      msg.textContent = 'Bağlantı hatası. Tekrar deneyin.';
      msg.className = 'action-msg error';
    }
  } finally {
    setAdminBusy(false);
  }
}

async function handleReject() {
  const id = document.querySelector('.admin-detail')?.dataset.bookingId;
  const msg = document.getElementById('action-msg');
  if (!id) return;
  if (!adminSure('Rezervasyonu reddetmek istediğinize emin misiniz?')) return;

  setAdminBusy(true);
  try {
    const res = await adminFetch(`/admin/api/bookings/${id}/reject`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    const json = await res.json().catch(() => ({}));
    if (msg) {
      msg.hidden = false;
      if (res.ok) {
        msg.textContent = 'Reddedildi.';
        msg.className = 'action-msg success';
        setTimeout(() => location.reload(), 1200);
      } else {
        msg.textContent = json.error || 'Hata';
        msg.className = 'action-msg error';
      }
    } else if (res.ok) {
      location.reload();
    }
  } catch (err) {
    if (msg && err.message !== 'Unauthorized') {
      msg.hidden = false;
      msg.textContent = 'Bağlantı hatası. Tekrar deneyin.';
      msg.className = 'action-msg error';
    }
  } finally {
    setAdminBusy(false);
  }
}

document.addEventListener('click', (event) => {
  if (event.target.closest('#btn-confirm')) {
    event.preventDefault();
    handleConfirm();
  }
  if (event.target.closest('#btn-reject')) {
    event.preventDefault();
    handleReject();
  }
});

document.querySelector('.admin-login form')?.addEventListener('submit', () => {
  setAdminBusy(true);
});

document.body.dataset.adminReady = 'true';
