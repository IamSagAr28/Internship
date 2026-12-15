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

  /* ---- Testimonials Carousel (Single Spotlight Mode) ---- */
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;
    let current = 0;

    const updateDots = () => {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('span');
        dot.className = 'carousel-dot' + (i === current ? ' active' : '');
        dot.dataset.idx = i;
        dot.setAttribute('aria-label', `Go to review ${i + 1} of ${total}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    };

    const goTo = (idx) => {
      current = ((idx % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      updateDots();
    };

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Auto-play (every 6 seconds, pauses when user hovers over testimonials)
    let autoPlay = setInterval(() => goTo(current + 1), 6000);
    const testimonialSection = document.getElementById('testimonials') || track;
    testimonialSection.addEventListener('mouseenter', () => clearInterval(autoPlay));
    testimonialSection.addEventListener('mouseleave', () => {
      clearInterval(autoPlay);
      autoPlay = setInterval(() => goTo(current + 1), 6000);
    });

    // Touch swipe support for mobile/tablet
    let startX = 0;
    track.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].screenX;
      const diff = startX - endX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goTo(current + 1);
        else goTo(current - 1);
      }
    }, { passive: true });

    updateDots();
    window.addEventListener('resize', () => {
      track.style.transform = `translateX(-${current * 100}%)`;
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

  /* ---- Language Switcher (Fail-Safe Dynamic Google Translation Engine) ---- */
  window.doGTranslate = function(langPair) {
    if (!langPair) return;
    var lang = langPair.split('|')[1] || 'en';
    var domain = location.hostname;
    var cookieVal = '/en/' + lang;

    if (lang === 'en') {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + domain;
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=." + domain;
    } else {
      document.cookie = "googtrans=" + cookieVal + "; path=/;";
      document.cookie = "googtrans=" + cookieVal + "; path=/; domain=" + domain;
      document.cookie = "googtrans=" + cookieVal + "; path=/; domain=." + domain;
    }

    localStorage.setItem('swg_selected_lang_pair', langPair);

    // Sync all dropdowns on page (Desktop header, Top-bar, Mobile drawer)
    document.querySelectorAll('.lang-switcher').forEach(function(el) {
      el.value = langPair;
    });

    var teCombo = document.querySelector('.goog-te-combo');
    if (teCombo) {
      teCombo.value = lang;
      var event;
      if (typeof(Event) === 'function') {
        event = new Event('change', { bubbles: true });
      } else if (document.createEvent) {
        event = document.createEvent('HTMLEvents');
        event.initEvent('change', true, true);
      }
      if (event) teCombo.dispatchEvent(event);
    } else {
      location.reload();
    }
  };

  // Restore active dropdown selection and translation on page load
  function syncActiveLang() {
    var match = document.cookie.match(/googtrans=\/en\/([a-z]{2})/i);
    var lang = match ? match[1].toLowerCase() : 'en';
    var activePair = 'en|' + lang;
    document.querySelectorAll('.lang-switcher').forEach(function(el) {
      el.value = activePair;
    });
  }

  syncActiveLang();
  setTimeout(syncActiveLang, 400);
  setTimeout(syncActiveLang, 1200);

});
