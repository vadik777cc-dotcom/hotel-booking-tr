document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const i18n = window.DK_I18N || {};
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach((input) => { input.min = minDate; });

  const hero = document.querySelector('.rk-hero') || document.querySelector('.rk-page-hero') || document.querySelector('.rk-room-hero');
  const bookBar = document.getElementById('book-bar');
  const mobileCta = document.getElementById('mobile-book-cta');
  const modal = document.getElementById('book-modal');
  const modalForm = document.getElementById('book-modal-form');
  const stripForm = document.getElementById('book-strip-form');
  const barForm = document.getElementById('book-bar-form');

  const priceTargets = {
    strip: document.getElementById('strip-price-estimate'),
    bar: document.getElementById('bar-price-estimate'),
    modal: document.getElementById('modal-price-estimate'),
    modalSummary: document.getElementById('modal-price-summary'),
    panel: document.getElementById('booking-total'),
  };

  const formatPrice = (nights, total) => {
    const nightsLabel = i18n.nights || 'gece';
    const totalLabel = i18n.total || 'Toplam';
    return `${nights} ${nightsLabel} · ${totalLabel}: ₺${total.toLocaleString('tr-TR')}`;
  };

  const getRoomPrice = (slug) => window.DK_ROOMS?.find((r) => r.slug === slug)?.price;

  const calcNights = (inD, outD) => {
    if (!inD || !outD) return 0;
    return Math.ceil((new Date(outD) - new Date(inD)) / 86400000);
  };

  const updatePriceForForm = (form, el) => {
    if (!form || !el) return;
    const slug = form.room_slug?.value;
    const price = slug ? getRoomPrice(slug) : Number(document.getElementById('price-per-night')?.value);
    const nights = calcNights(form.check_in?.value, form.check_out?.value);
    if (!price || nights <= 0) { el.hidden = true; return; }
    el.textContent = formatPrice(nights, nights * price);
    el.hidden = false;
  };

  const syncPriceAll = (sourceForm) => {
    const data = sourceForm ? new FormData(sourceForm) : null;
    [stripForm, barForm, modalForm].forEach((f) => {
      if (!f || f === sourceForm) return;
      if (data) {
        ['room_slug', 'check_in', 'check_out', 'guests'].forEach((k) => {
          const field = f.querySelector(`[name="${k}"]`);
          if (field && data.get(k)) field.value = data.get(k);
        });
      }
    });
    if (stripForm) updatePriceForForm(stripForm, priceTargets.strip);
    if (barForm) updatePriceForForm(barForm, priceTargets.bar);
    if (modalForm) {
      updatePriceForForm(modalForm, priceTargets.modal);
      updatePriceForForm(modalForm, priceTargets.modalSummary);
    }
    const panelForm = document.getElementById('booking-form');
    if (panelForm) updatePriceForForm(panelForm, priceTargets.panel);
  };

  ['input', 'change'].forEach((evt) => {
    [stripForm, barForm, modalForm, document.getElementById('booking-form')].forEach((form) => {
      form?.addEventListener(evt, () => {
        syncPriceAll(form);
      });
    });
  });

  const setBarVisible = (visible) => {
    if (!bookBar) return;
    bookBar.hidden = false;
    bookBar.setAttribute('aria-hidden', String(!visible));
    bookBar.classList.toggle('is-visible', visible);
    if (mobileCta) {
      const showMobile = visible && window.innerWidth <= 960;
      mobileCta.hidden = !showMobile;
      mobileCta.setAttribute('aria-hidden', String(!showMobile));
      mobileCta.classList.toggle('is-visible', showMobile);
    }
  };

  const header = document.getElementById('site-header');
  let headerSolid = false;
  const updateHeader = () => {
    if (!header) return;
    const solid = window.scrollY > 24;
    if (solid === headerSolid) return;
    headerSolid = solid;
    header.classList.toggle('is-solid', solid);
  };

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateHeader();
      if (!hero && bookBar) setBarVisible(window.scrollY > 120);
      scrollTicking = false;
    });
  };

  if (hero && bookBar) {
    const barObs = new IntersectionObserver(
      ([entry]) => setBarVisible(!entry.isIntersecting),
      { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
    );
    barObs.observe(hero);
  }

  updateHeader();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (bookBar?.classList.contains('is-visible')) setBarVisible(true);
  }, { passive: true });

  /* Hero gallery pills */
  const slides = window.DK_RIAD_SLIDES || [];
  let slideIndex = 0;
  const thumbs = document.querySelectorAll('.rk-pill');
  const setSlide = (index) => {
    if (!slides.length || !thumbs.length) return;
    slideIndex = (index + slides.length) % slides.length;
    thumbs.forEach((thumb, i) => {
      const active = i === slideIndex;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-pressed', String(active));
    });
  };
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => setSlide(Number(thumb.dataset.rkIndex)));
  });

  /* Mobile nav */
  const menuToggle = document.querySelector('.rk-menu-toggle, .nav-toggle');
  const mobileNav = document.getElementById('rk-mobile-nav') || document.getElementById('mobile-nav');
  const mobileClose = document.querySelector('.rk-mobile-close, .mobile-nav-close');
  const setMobile = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuToggle?.addEventListener('click', () => {
    setMobile(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  mobileClose?.addEventListener('click', () => setMobile(false));
  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobile(false));
  });

  /* Room gallery */
  const heroBg = document.getElementById('room-hero-bg');
  document.querySelectorAll('.rk-gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const url = thumb.dataset.image;
      if (!url || !heroBg) return;
      heroBg.style.backgroundImage = `url('${url}')`;
      document.querySelectorAll('.rk-gallery-thumb').forEach((t) => {
        t.classList.toggle('is-active', t === thumb);
        t.setAttribute('aria-selected', t === thumb ? 'true' : 'false');
      });
    });
  });

  /* Modal 2-step */
  let modalStep = 1;
  const stepEls = modalForm?.querySelectorAll('.rk-modal-step') || [];
  const stepDots = document.querySelectorAll('[data-step-dot]');
  const modalError = document.getElementById('modal-form-error');

  const showModalStep = (step) => {
    modalStep = step;
    stepEls.forEach((el) => {
      el.hidden = Number(el.dataset.step) !== step;
    });
    stepDots.forEach((dot) => {
      dot.classList.toggle('is-active', Number(dot.dataset.stepDot) <= step);
    });
    const progress = document.getElementById('book-modal-progress');
    if (progress) progress.setAttribute('aria-valuenow', String(step));
    if (step === 2) syncPriceAll(modalForm);
  };

  const openModal = (fromForm, startStep = 1) => {
    if (!modal) return;
    if (fromForm) syncPriceAll(fromForm);
    if (window.DK_PREFILL_ROOM && modalForm?.room_slug) {
      modalForm.room_slug.value = window.DK_PREFILL_ROOM;
    }
    showModalStep(startStep);
    modal.showModal();
    modal.querySelector('[data-step="' + startStep + '"] input, [data-step="' + startStep + '"] select')?.focus();
  };

  const closeModal = () => {
    modal?.close();
    modalError && (modalError.hidden = true);
    showModalStep(1);
  };

  document.querySelectorAll('[data-open-book-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(barForm || stripForm, 1);
    });
  });
  document.querySelectorAll('[data-book-close]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });
  modal?.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModal();
  });
  modal?.querySelector('[data-book-back]')?.addEventListener('click', () => showModalStep(1));
  modal?.querySelector('[data-book-next]')?.addEventListener('click', () => {
    if (!validateDates(modalForm)) return;
    showModalStep(2);
  });

  const validateDates = (form) => {
    if (!form) return false;
    const errEl = modalError || document.getElementById('form-error');
    const inD = form.check_in?.value;
    const outD = form.check_out?.value;
    if (!inD || !outD) {
      if (errEl) { errEl.textContent = i18n.errRequired || 'Required'; errEl.hidden = false; }
      return false;
    }
    if (inD < minDate) {
      if (errEl) { errEl.textContent = i18n.errFuture || 'Future date required'; errEl.hidden = false; }
      return false;
    }
    if (outD <= inD) {
      if (errEl) { errEl.textContent = i18n.errCheckout || 'Check-out after check-in'; errEl.hidden = false; }
      return false;
    }
    if (errEl) errEl.hidden = true;
    return true;
  };

  const handleStep1Submit = (e, form) => {
    e.preventDefault();
    if (!validateDates(form)) return;
    syncPriceAll(form);
    openModal(form, 2);
  };

  stripForm?.addEventListener('submit', (e) => handleStep1Submit(e, stripForm));
  barForm?.addEventListener('submit', (e) => handleStep1Submit(e, barForm));

  let submitting = false;

  document.querySelectorAll('[type="submit"][data-submit-label]').forEach((btn) => {
    btn.dataset.submitLabel = btn.dataset.submitLabel || btn.textContent.trim();
  });

  const setSubmitting = (form, loading) => {
    const btn = form?.querySelector('[type="submit"]');
    if (!btn) return;
    btn.disabled = loading;
    btn.classList.toggle('is-loading', loading);
    btn.setAttribute('aria-busy', String(loading));
    const label = btn.dataset.submitLabel;
    if (label) btn.textContent = loading ? (i18n.submitting || '…') : label;
  };

  const showFormError = (el, message) => {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    el.setAttribute('role', 'alert');
  };

  const parseApiError = async (res) => {
    const json = await res.json().catch(() => ({}));
    if (res.status === 429) return i18n.errRateLimit || json.error || 'Too many requests';
    if (res.status === 400) return i18n.errRequired || json.error || 'Validation failed';
    return json.error || i18n.errServer || 'Request failed';
  };

  const postBooking = async (data) => {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const message = await parseApiError(res);
      throw new Error(message);
    }
    return res.json();
  };

  const submitBooking = async (form, errorEl) => {
    if (submitting) return;
    if (!validateDates(form)) return;
    if (!form.guest_name?.value.trim()) {
      showFormError(errorEl, i18n.errRequired || 'Name required');
      return;
    }
    errorEl && (errorEl.hidden = true);
    submitting = true;
    setSubmitting(form, true);
    try {
      const data = Object.fromEntries(new FormData(form));
      const json = await postBooking(data);
      const base = window.DK_URLS?.success || '/tr/rezervasyon/basarili';
      const sep = base.includes('?') ? '&' : '?';
      window.location.href = `${base}${sep}id=${json.id}${json.needsEmail ? '&email=1' : ''}`;
    } catch (err) {
      const msg = err.name === 'TypeError' ? (i18n.errNetwork || err.message) : err.message;
      showFormError(errorEl, msg);
    } finally {
      submitting = false;
      setSubmitting(form, false);
    }
  };

  modalForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateDates(modalForm)) { showModalStep(1); return; }
    const select = modalForm.room_slug;
    const option = select?.selectedOptions[0];
    const roomId = option?.dataset.roomId;
    if (!roomId) {
      showFormError(modalError, i18n.errRequired || 'Room required');
      showModalStep(1);
      return;
    }
    if (!modalForm.guest_name?.value.trim()) {
      showFormError(modalError, i18n.errRequired || 'Name required');
      return;
    }
    if (submitting) return;
    submitting = true;
    setSubmitting(modalForm, true);
    modalError && (modalError.hidden = true);
    const data = Object.fromEntries(new FormData(modalForm));
    data.room_id = roomId;
    data.locale = window.DK_LOCALE || 'tr';
    try {
      const json = await postBooking(data);
      const base = window.DK_URLS?.success || '/tr/rezervasyon/basarili';
      const sep = base.includes('?') ? '&' : '?';
      window.location.href = `${base}${sep}id=${json.id}${json.needsEmail ? '&email=1' : ''}`;
    } catch (err) {
      const msg = err.name === 'TypeError' ? (i18n.errNetwork || err.message) : err.message;
      showFormError(modalError, msg);
    } finally {
      submitting = false;
      setSubmitting(modalForm, false);
    }
  });

  /* Inline room panel form */
  const bookingForm = document.getElementById('booking-form');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBooking(bookingForm, document.getElementById('form-error'));
  });

  const params = new URLSearchParams(window.location.search);
  if (bookingForm) {
    ['check_in', 'check_out', 'guests'].forEach((key) => {
      const val = params.get(key);
      const field = bookingForm.querySelector(`[name="${key}"]`);
      if (val && field) field.value = val;
    });
    updatePriceForForm(bookingForm, priceTargets.panel);
  }

  /* Reveal animations — enhance visible defaults */
  const revealEls = document.querySelectorAll('.reveal, .rk-reveal');
  const revealOne = (el) => {
    el.style.transitionDelay = `${Number(el.dataset.delay || 0) * 80}ms`;
    el.classList.add('is-in');
  };
  revealEls.forEach((el) => {
    if (prefersReduced) { revealOne(el); return; }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) revealOne(el);
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      revealOne(el);
      obs.unobserve(el);
    }, { threshold: 0.08, rootMargin: '0px 0px -2% 0px' });
    obs.observe(el);
  });

  syncPriceAll(stripForm || barForm);
});
