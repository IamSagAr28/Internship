// ============================================
// SELL WITH GURVINDER — Interactions v2.0
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Header scroll state ---- */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navWrap = document.getElementById('navWrap') || document.querySelector('.nav-wrap');
  if (navToggle && navWrap) {
    navToggle.addEventListener('click', () => {
      navWrap.classList.toggle('menu-open');
    });
    document.querySelectorAll('.main-nav a').forEach(link => {
      link.addEventListener('click', () => navWrap.classList.remove('menu-open'));
    });
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---- Animated stat counters ---- */
  const statNums = document.querySelectorAll('.stat-num');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };
  if (statNums.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => countObserver.observe(el));
  }

  /* ---- Why Choose Us Interactive Panel ---- */
  const whyItems = document.querySelectorAll('.why-item');
  const whyPanel = document.getElementById('whyPanel');
  if (whyItems.length && whyPanel) {
    const panelNum   = document.getElementById('whyPanelNum');
    const panelIcon  = document.getElementById('whyPanelIcon');
    const panelTitle = document.getElementById('whyPanelTitle');
    const panelText  = document.getElementById('whyPanelText');

    whyItems.forEach(item => {
      item.addEventListener('click', () => {
        whyItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        if (panelNum)   panelNum.textContent   = item.dataset.num   || '';
        if (panelIcon)  panelIcon.textContent  = item.dataset.icon  || '';
        if (panelTitle) panelTitle.innerHTML   = item.dataset.title || '';
        if (panelText)  panelText.textContent  = item.dataset.text  || '';
      });
    });
  }

  /* ---- FAQ Accordion ---- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      faqItems.forEach(i => i.classList.remove('open'));
      // toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---- Testimonials Carousel ---- */
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.testimonial-card');
    const visibleCount = () => {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    let current = 0;

    const totalSlides = () => Math.ceil(cards.length / visibleCount());

    const updateDots = () => {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides(); i++) {
        const dot = document.createElement('span');
        dot.className = 'carousel-dot' + (i === current ? ' active' : '');
        dot.dataset.idx = i;
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    };

    const goTo = (idx) => {
      const total = totalSlides();
      current = ((idx % total) + total) % total;
      const cardWidth = cards[0] ? cards[0].offsetWidth + 28 : 0;
      track.style.transform = `translateX(-${current * visibleCount() * cardWidth}px)`;
      updateDots();
    };

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Auto-play
    let autoPlay = setInterval(() => goTo(current + 1), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoPlay));
    track.addEventListener('mouseleave', () => { autoPlay = setInterval(() => goTo(current + 1), 5000); });

    updateDots();
    window.addEventListener('resize', () => { current = 0; goTo(0); });
  }

  /* ---- Contact form ---- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fname');
      const nameVal = name ? name.value.trim() : '';
      if (formNote) {
        formNote.textContent = `Thanks${nameVal ? ', ' + nameVal.split(' ')[0] : ''}! Your message has been received. Gurvinder will be in touch within the day.`;
        formNote.style.color = 'var(--teal)';
        formNote.style.fontWeight = '500';
      }
      form.reset();
    });
  }

  /* ---- Smooth anchor scroll (offset for sticky header) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---- Newsletter form ---- */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value) {
        const btn = form.querySelector('button');
        if (btn) { btn.textContent = '✓'; btn.style.background = 'var(--sage)'; }
        setTimeout(() => {
          if (btn) { btn.textContent = '→'; btn.style.background = ''; }
          input.value = '';
        }, 2500);
      }
    });
  });

});
