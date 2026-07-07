document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (header) {
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 24);
      if (hero) header.classList.toggle('site-header--hero', y < hero.offsetHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (!prefersReduced) {
    document.querySelectorAll('.hero .reveal').forEach((el) => {
      const delay = Number(el.dataset.delay || 0) * 120;
      el.style.animationDelay = `${delay}ms`;
      el.classList.add('is-visible');
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0) * 100;
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal:not(.hero .reveal)').forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }
});
