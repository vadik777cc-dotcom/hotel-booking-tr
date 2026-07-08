document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');

  const setMobileNav = (open) => {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    mobileNav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle?.addEventListener('click', () => {
    setMobileNav(toggle.getAttribute('aria-expanded') !== 'true');
  });
  closeBtn?.addEventListener('click', () => setMobileNav(false));
  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileNav(false));
  });

  const heroBg = document.getElementById('room-hero-bg');
  document.querySelectorAll('.room-gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const url = thumb.dataset.image;
      if (!url || !heroBg) return;
      heroBg.style.backgroundImage = `url('${url}')`;
      document.querySelectorAll('.room-gallery-thumb').forEach((t) => {
        t.classList.toggle('is-active', t === thumb);
        t.setAttribute('aria-selected', t === thumb ? 'true' : 'false');
      });
    });
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (!prefersReduced && reveals.length) {
    reveals.forEach((el) => el.classList.add('reveal-pending'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0) * 80;
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const bookingPanel = document.getElementById('booking-panel');
  if (bookingPanel && !prefersReduced) {
    const stickyObserver = new IntersectionObserver(
      ([entry]) => bookingPanel.classList.toggle('is-stuck', entry.intersectionRatio < 1),
      { threshold: [1], rootMargin: '-80px 0px 0px 0px' }
    );
    stickyObserver.observe(bookingPanel);
  }
});
