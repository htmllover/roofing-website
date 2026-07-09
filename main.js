/* ============================================================
   USA Home Roofing — main.js
   Landing page interactions: nav, booking modal, animations
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Header scroll effect ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile hamburger ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Booking Modal ---------- */
  const modal       = document.getElementById('booking-modal');
  const modalClose  = document.getElementById('modal-close');
  const mService    = document.getElementById('m-service');
  const modalForm   = document.getElementById('modal-booking-form');
  const modalSuccess = document.getElementById('modal-success');
  const modalSuccessClose = document.getElementById('modal-success-close');

  function openModal(serviceValue) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Pre-select service in the modal
    if (serviceValue && mService) {
      const opt = [...mService.options].find(o => o.value === serviceValue);
      if (opt) mService.value = serviceValue;
    }
    // Focus first input after animation
    setTimeout(() => {
      const first = modal.querySelector('input, select');
      if (first) first.focus();
    }, 350);
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    // Reset success state after close animation
    setTimeout(() => {
      modalForm.hidden = false;
      modalSuccess.hidden = true;
      modalForm.reset();
    }, 300);
  }

  // All "open booking" triggers
  document.querySelectorAll('.open-booking').forEach(el => {
    el.addEventListener('click', () => {
      const service = el.dataset.service || '';
      openModal(service);
    });
  });

  // Close via button
  modalClose.addEventListener('click', closeModal);

  // Close via overlay click
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  // Close via Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Modal form submit
  modalForm.addEventListener('submit', e => {
    e.preventDefault();
    modalForm.hidden = true;
    modalSuccess.hidden = false;
  });

  // Modal success close
  if (modalSuccessClose) {
    modalSuccessClose.addEventListener('click', closeModal);
  }

  /* ---------- Main booking form submit ---------- */
  const mainForm = document.getElementById('main-booking-form');
  if (mainForm) {
    mainForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = mainForm.querySelector('[type=submit]');
      btn.textContent = '✓ Request Received!';
      btn.disabled = true;
      btn.style.background = '#16a34a';
      btn.style.borderColor = '#16a34a';
      // Sync service selection to modal select if visitor scrolls back
      const svc = document.getElementById('bf-service');
      if (svc && mService) mService.value = svc.value;
    });
  }

  /* ---------- Intersection Observer — fade in ---------- */
  const fadeEls = document.querySelectorAll(
    '.service-card, .review-card, .process-step, .gallery-item, .location-card, .stat-item, .feature-item'
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity .5s ease ${i * 0.06}s, transform .5s ease ${i * 0.06}s`;
    io.observe(el);
  });

  /* ---------- Smooth number counter (stats) ---------- */
  const statNums = document.querySelectorAll('.stat-number[data-target]');
  const statsIo  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const plus   = target >= 100 ? '+' : '+';
      const duration = 1600;
      const start    = performance.now();
      const tick = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current  = Math.round(eased * target);
        el.textContent = (current >= 1000
          ? current.toLocaleString()
          : current) + (progress >= 1 ? plus : '');
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      statsIo.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsIo.observe(el));

  /* ---------- Smooth anchor scrolling for nav links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

})();
