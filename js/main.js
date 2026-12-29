(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Hamburger Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    if (open) {
      mobileNav.removeAttribute('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'मेनू बंद करा');
      if (menuIconOpen) menuIconOpen.setAttribute('hidden', '');
      if (menuIconClose) menuIconClose.removeAttribute('hidden');
    } else {
      mobileNav.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'मेनू उघडा');
      if (menuIconOpen) menuIconOpen.removeAttribute('hidden');
      if (menuIconClose) menuIconClose.setAttribute('hidden', '');
    }
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(mobileNav.hasAttribute('hidden'));
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // 2. Sticky Header Shrink & Back-to-Top
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');

  function handleScroll() {
    const scrolled = window.scrollY > 40;
    if (header) header.classList.toggle('is-scrolled', scrolled);
    if (backToTop) {
      if (scrolled) backToTop.removeAttribute('hidden');
      else backToTop.setAttribute('hidden', '');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // 3. Active Navigation Highlighting on Scroll
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 4. Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach((el) => el.classList.add('reveal-pending'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // 5. Animated Counters
  const counters = document.querySelectorAll('.counter');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-target')) || 0;
          const suffix = el.getAttribute('data-suffix') || '';
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 24));
          const timer = setInterval(() => {
            current = Math.min(target, current + step);
            el.textContent = current + suffix;
            if (current >= target) clearInterval(timer);
          }, 25);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  // 6. Project Gallery Filter
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');

      projectCards.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // 7. Keyboard-Accessible Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastTriggerEl = null;

  function closeLightbox() {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    lightbox.setAttribute('hidden', '');
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  if (lightbox && lightboxImg && lightboxTitle && lightboxCat && lightboxClose) {
    projectCards.forEach((card) => {
      const openBox = () => {
        lastTriggerEl = card;
        lightboxImg.src = card.getAttribute('data-img') || '';
        lightboxImg.alt = card.getAttribute('data-title') || '';
        lightboxTitle.textContent = card.getAttribute('data-title') || '';
        lightboxCat.textContent = card.getAttribute('data-cat-label') || '';
        lightbox.removeAttribute('hidden');
        document.body.classList.add('modal-open');
        lightboxClose.focus();
      };

      card.addEventListener('click', openBox);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openBox();
        }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      if (mobileNav && !mobileNav.hasAttribute('hidden')) {
        setMenuOpen(false);
        if (menuToggle) menuToggle.focus();
      }
    }
  });

  // 8. Before/After Slider
  const baRange = document.getElementById('before-after-range');
  const baOverlay = document.getElementById('before-overlay');
  const baDivider = document.getElementById('slider-divider');

  if (baRange && baOverlay && baDivider) {
    const updateSlider = () => {
      const val = baRange.value;
      baOverlay.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      baDivider.style.left = `${val}%`;
    };
    baRange.addEventListener('input', updateSlider);
    updateSlider();
  }

  // 9. Cost-Estimate Calculator
  const calcArea = document.getElementById('calc-area');
  const calcRate = document.getElementById('calc-rate');
  const calcResult = document.getElementById('calc-result');

  if (calcArea && calcRate && calcResult) {
    const updateCalc = () => {
      const area = Math.max(0, Number(calcArea.value) || 0);
      const rate = Number(calcRate.value) || 0;
      const total = area * rate;
      calcResult.textContent = '₹' + total.toLocaleString('en-IN');
    };
    calcArea.addEventListener('input', updateCalc);
    calcRate.addEventListener('change', updateCalc);
    updateCalc();
  }

  // 10. Testimonials Carousel (Buttons, Dots & Touch Swipe)
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('#testimonial-dots .dot');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const testimonialCard = document.getElementById('testimonial-card');
  let currentSlide = 0;

  function showSlide(idx) {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      if (i === currentSlide) s.removeAttribute('hidden');
      else s.setAttribute('hidden', '');
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === currentSlide);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

  if (testimonialCard) {
    let touchStartX = 0;
    testimonialCard.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    testimonialCard.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 40) {
          showSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
        }
      },
      { passive: true }
    );
  }

  // 11. Contact Form Validation & WhatsApp Pre-filled Submit
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    const nameInput = document.getElementById('form-name');
    const phoneInput = document.getElementById('form-phone');
    const serviceInput = document.getElementById('form-service');
    const messageInput = document.getElementById('form-message');
    const errName = document.getElementById('err-name');
    const errPhone = document.getElementById('err-phone');
    const errService = document.getElementById('err-service');
    const successBox = document.getElementById('form-success');

    const setFieldError = (input, errEl, hasError) => {
      if (input) input.classList.toggle('is-invalid', hasError);
      if (errEl) {
        if (hasError) errEl.removeAttribute('hidden');
        else errEl.setAttribute('hidden', '');
      }
    };

    quoteForm.addEventListener('submit', (e) => {
      const whatsappNumber = quoteForm.getAttribute('data-whatsapp-submit');
      if (whatsappNumber) {
        e.preventDefault();
      }

      const name = (nameInput?.value || '').trim();
      const phone = (phoneInput?.value || '').trim();
      const service = serviceInput?.value || '';
      const message = (messageInput?.value || '').trim();

      const badName = !name;
      const badPhone = !/^[6-9]\d{9}$/.test(phone);
      const badService = !service;

      setFieldError(nameInput, errName, badName);
      setFieldError(phoneInput, errPhone, badPhone);
      setFieldError(serviceInput, errService, badService);

      if (badName || badPhone || badService) {
        e.preventDefault();
        if (successBox) successBox.setAttribute('hidden', '');
        if (badName && nameInput) nameInput.focus();
        else if (badPhone && phoneInput) phoneInput.focus();
        else if (badService && serviceInput) serviceInput.focus();
        return;
      }

      if (whatsappNumber) {
        if (successBox) successBox.removeAttribute('hidden');
        const textLines = [
          'नमस्कार श्रीपद्म कन्स्ट्रक्शन,',
          `नाव: ${name}`,
          `मोबाईल: ${phone}`,
          `सेवा: ${service}`,
        ];
        if (message) textLines.push(`संदेश: ${message}`);
        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textLines.join('\n'))}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        quoteForm.reset();
      }
    });
  }
})();
