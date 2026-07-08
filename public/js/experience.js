document.addEventListener('DOMContentLoaded', () => {
  const scrollRoot = document.getElementById('immersive-scroll');
  const sections = document.querySelectorAll('.im[data-section]');
  const dots = document.querySelectorAll('.section-rail-dot');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (scrollRoot && sections.length && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.45) return;
          const id = entry.target.dataset.section;
          dots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.section === id);
          });
        });
      },
      { root: scrollRoot, threshold: [0.45, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
  }

  document.querySelectorAll('[data-open-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById('quick-book');
      if (panel) {
        panel.hidden = false;
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('[data-close-book]').forEach((btn) => {
    btn.addEventListener('click', closeQuickBook);
  });

  function closeQuickBook() {
    const panel = document.getElementById('quick-book');
    if (panel) {
      panel.hidden = true;
      document.body.style.overflow = '';
    }
  }

  const quickForm = document.getElementById('quick-book-form');
  const priceEl = document.getElementById('quick-price-estimate');

  function updateQuickPrice() {
    if (!quickForm || !priceEl || !window.DK_ROOMS) return;
    const slug = quickForm.room_slug?.value;
    const checkIn = quickForm.check_in?.value;
    const checkOut = quickForm.check_out?.value;
    const room = window.DK_ROOMS.find((r) => r.slug === slug);
    if (!room || !checkIn || !checkOut) {
      priceEl.hidden = true;
      return;
    }
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000);
    if (nights <= 0) {
      priceEl.hidden = true;
      return;
    }
    const total = nights * room.price;
    priceEl.textContent = `${nights} gece · ₺${total.toLocaleString('tr-TR')}`;
    priceEl.hidden = false;
  }

  quickForm?.addEventListener('change', updateQuickPrice);
  quickForm?.addEventListener('input', updateQuickPrice);

  quickForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const slug = quickForm.room_slug.value;
    const params = new URLSearchParams({
      check_in: quickForm.check_in.value,
      check_out: quickForm.check_out.value,
      guests: quickForm.guests.value,
    });
    const base = window.DK_URLS?.room?.(slug) || `/tr/odalar/${slug}`;
    window.location.href = `${base}?${params.toString()}#book`;
  });

  document.documentElement.classList.toggle('page-immersive-root', !!scrollRoot);
});
