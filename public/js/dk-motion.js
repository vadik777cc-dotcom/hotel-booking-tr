document.addEventListener('DOMContentLoaded', () => {
  const mesh = document.querySelector('.mesh-bg');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (mesh && !prefersReduced) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      mesh.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    });
  }

  document.querySelectorAll('[data-open-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById('quick-book');
      if (!panel) return;
      panel.hidden = false;
      document.body.classList.add('book-open');
    });
  });

  document.querySelectorAll('[data-close-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById('quick-book');
      if (!panel) return;
      panel.hidden = true;
      document.body.classList.remove('book-open');
    });
  });

  const quickForm = document.getElementById('quick-book-form');
  const priceEl = document.getElementById('quick-price-estimate');

  const updatePrice = () => {
    if (!quickForm || !priceEl || !window.DK_ROOMS) return;
    const room = window.DK_ROOMS.find((r) => r.slug === quickForm.room_slug?.value);
    const inD = quickForm.check_in?.value;
    const outD = quickForm.check_out?.value;
    if (!room || !inD || !outD) { priceEl.hidden = true; return; }
    const nights = Math.ceil((new Date(outD) - new Date(inD)) / 86400000);
    if (nights <= 0) { priceEl.hidden = true; return; }
    priceEl.textContent = `${nights} · ₺${(nights * room.price).toLocaleString('tr-TR')}`;
    priceEl.hidden = false;
  };
  quickForm?.addEventListener('input', updatePrice);
  quickForm?.addEventListener('change', updatePrice);

  quickForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const slug = quickForm.room_slug.value;
    const q = new URLSearchParams({
      check_in: quickForm.check_in.value,
      check_out: quickForm.check_out.value,
      guests: quickForm.guests.value,
    });
    const base = window.DK_URLS?.room?.(slug) || `/tr/odalar/${slug}`;
    window.location.href = `${base}?${q}#book`;
  });

  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');
  toggle?.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    mobileNav.classList.toggle('is-open', open);
  });
  closeBtn?.addEventListener('click', () => { mobileNav.hidden = true; mobileNav.classList.remove('is-open'); });

  document.querySelectorAll('.reveal').forEach((el) => {
    if (prefersReduced) { el.classList.add('is-in'); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const d = Number(el.dataset.delay || 0) * 90;
      el.style.transitionDelay = `${d}ms`;
      el.classList.add('is-in');
      obs.unobserve(el);
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    obs.observe(el);
  });

  const heroBg = document.getElementById('room-hero-bg');
  document.querySelectorAll('.room-gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      if (!heroBg) return;
      heroBg.style.backgroundImage = `url('${thumb.dataset.image}')`;
      document.querySelectorAll('.room-gallery-thumb').forEach((t) => t.classList.toggle('is-active', t === thumb));
    });
  });

  const bookingPanel = document.getElementById('booking-panel');
  if (bookingPanel && !prefersReduced) {
    new IntersectionObserver(([e]) => {
      bookingPanel.classList.toggle('is-stuck', e.intersectionRatio < 1);
    }, { threshold: [1], rootMargin: '-60px 0px 0px 0px' }).observe(bookingPanel);
  }
});
