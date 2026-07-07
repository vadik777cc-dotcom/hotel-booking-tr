document.getElementById('email-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const step = document.getElementById('email-step');
  const id = step?.dataset.bookingId;
  if (!id) return;

  const email = new FormData(e.target).get('email');
  const res = await fetch(`/api/bookings/${id}/email`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  if (res.ok) {
    e.target.hidden = true;
    document.getElementById('email-done').hidden = false;
  }
});

// Show email capture when booking needs email (?email=1)
const params = new URLSearchParams(location.search);
const emailStep = document.getElementById('email-step');
if (emailStep && !params.get('email') && !params.get('id')) {
  emailStep.remove();
} else if (emailStep && params.get('id') && !params.get('email')) {
  // Email was provided during booking — hide capture
  emailStep.remove();
}
