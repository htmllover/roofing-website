/* ============================================================
   Summit Roofing Co. — Main JavaScript
   Handles: sticky header, mobile nav, scroll animations, smooth scroll
   ============================================================ */

(function () {
  'use strict';

  // Mark body as JS-ready so fade-in animations activate.
  // Without this class, all content remains visible (graceful degradation).
  document.body.classList.add('js-ready');
  const header = document.getElementById('site-header');
  const SCROLL_THRESHOLD = 40;

  function updateHeader() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // run on load

  // ---------- Mobile hamburger menu ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Prevent body scroll when nav is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ---------- Scroll-triggered fade-in animations ----------
  const fadeElements = document.querySelectorAll('.fade-in');

  // Check for reduced-motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Immediately show all elements if reduced motion is preferred
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  } else {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    };

    const fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target); // Only animate once
        }
      });
    }, observerOptions);

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  }

  // ---------- Smooth scroll for anchor links ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Mobile Dropdowns ----------
  // Allow clicking parent links on mobile to toggle dropdowns instead of navigating
  document.querySelectorAll('.nav-item > a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 1023) {
        const parent = this.parentElement;
        if (parent.querySelector('.dropdown')) {
          e.preventDefault();
          parent.classList.toggle('open');
        }
      }
    });
  });

  // ---------- Accordion / FAQ Toggle ----------
  document.querySelectorAll('.accordion-trigger').forEach(function(trigger) {
    trigger.addEventListener('click', function() {
      const item = this.parentElement;
      const isOpen = item.classList.contains('open');
      
      // Close all others
      document.querySelectorAll('.accordion-item').forEach(function(other) {
        other.classList.remove('open');
        other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ---------- Simple form handling (prevent default, show feedback) ----------
  const form = document.getElementById('cta-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = document.getElementById('cta-submit');
      const originalText = btn.textContent;

      btn.textContent = 'Sending…';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      // Simulate form submission
      setTimeout(function () {
        btn.textContent = '✓ Request Sent — We\'ll Call You Soon';
        btn.style.background = 'var(--color-pine)';
        btn.style.borderColor = 'var(--color-pine)';
        btn.style.color = '#fff';
        btn.style.opacity = '1';

        // Reset after a few seconds
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.style.color = '';
          form.reset();
        }, 4000);
      }, 1200);
    });
  }

})();
