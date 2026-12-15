// BUILD: 2026-08-13T02:11:55Z
/* ─── Alder Interio — JavaScript ─────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ══ Header scroll ══════════════════════════════════ */
  const siteHeader = document.getElementById('site-header');
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (siteHeader) siteHeader.classList.add('scrolled');
      if (navbar) navbar.classList.add('scrolled');
      if (backTop) backTop.classList.add('visible');
    } else {
      if (siteHeader) siteHeader.classList.remove('scrolled');
      if (navbar) navbar.classList.remove('scrolled');
      if (backTop) backTop.classList.remove('visible');
    }
    // Update active nav link
    updateActiveNav();
    // Parallax banner
    parallaxBanner();
  }, { passive: true });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ══ Hero Full-Screen Slideshow ══════════════════════ */
  const slides      = document.querySelectorAll('.hero-slide');
  const hdots       = document.querySelectorAll('.hdot');
  const hcCurrent   = document.getElementById('hc-current');
  const hfcName     = document.getElementById('hfc-name');
  const hfcLoc      = document.getElementById('hfc-loc');

  const slideData = [
    { name: 'Sobha City Modular Villa',    loc: '✦ Modular Kitchen & Wardrobe Solutions' },
    { name: 'Brigade Meadows Residence',   loc: '✦ Waterproof Modular Kitchen (30 Days Delivery)' },
    { name: 'Purva Palm Beach Luxury Flat', loc: '✦ Customized Sliding Glass Wardrobes' },
    { name: 'Mantri Espana Contemporary',  loc: '✦ Contemporary Living & Dining Interior' },
    { name: 'Adarsh Palm Retreat Villa',   loc: '✦ Complete Home Modular Interior' },
  ];

  let currentHeroSlide = 0;
  let heroTimer;

  function goToHeroSlide(idx) {
    slides[currentHeroSlide].classList.remove('active');
    hdots[currentHeroSlide].classList.remove('active');

    currentHeroSlide = (idx + slides.length) % slides.length;

    slides[currentHeroSlide].classList.add('active');
    hdots[currentHeroSlide].classList.add('active');

    // Update counter
    if (hcCurrent) hcCurrent.textContent = String(currentHeroSlide + 1).padStart(2, '0');

    // Update project card with a quick fade
    if (hfcName && hfcLoc) {
      hfcName.style.opacity = '0';
      hfcLoc.style.opacity  = '0';
      setTimeout(() => {
        hfcName.textContent = slideData[currentHeroSlide].name;
        hfcLoc.textContent  = slideData[currentHeroSlide].loc;
        hfcName.style.opacity = '1';
        hfcLoc.style.opacity  = '1';
      }, 300);
    }
  }

  function startHeroTimer() {
    heroTimer = setInterval(() => goToHeroSlide(currentHeroSlide + 1), 6000);
  }

  function resetHeroTimer() {
    clearInterval(heroTimer);
    startHeroTimer();
  }

  // Style transition for project card text
  if (hfcName) { hfcName.style.transition = 'opacity 0.35s'; }
  if (hfcLoc)  { hfcLoc.style.transition  = 'opacity 0.35s'; }

  // Dot click
  hdots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToHeroSlide(parseInt(dot.dataset.slide));
      resetHeroTimer();
    });
  });

  startHeroTimer();



  /* ══ Active nav link ════════════════════════════════ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }

  /* ══ Hamburger / mobile menu ════════════════════════ */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobLinks = document.querySelectorAll('.mob-link, .mob-cta');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ══ Hero image zoom on load ══════════════════════ */
  const heroImg = document.getElementById('hero-img');
  if (heroImg) {
    heroImg.addEventListener('load', () => {
      heroImg.style.transform = 'scale(1.02)';
    });
  }

  /* ══ Scroll Reveal ══════════════════════════════════ */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 1000);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  /* ══ Portfolio filter ═══════════════════════════════ */
  const filterBtns = document.querySelectorAll('.pf-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          item.offsetHeight; // reflow
          item.style.animation = 'fadeInUp 0.5s ease both';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ══ Testimonials slider ════════════════════════════ */
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.tc-dot');
  const prevBtn = document.getElementById('tc-prev');
  const nextBtn = document.getElementById('tc-next');
  let currentSlide = 0;
  let slidesVisible = window.innerWidth <= 640 ? 1 : 2;
  const totalSlides = track ? track.children.length : 0;

  function getSlideWidth() {
    if (!track || !track.children[0]) return 0;
    return track.children[0].offsetWidth + 16; // card + margin
  }

  function goToSlide(idx) {
    if (!track) return;
    const maxSlide = Math.max(0, totalSlides - slidesVisible);
    currentSlide = Math.max(0, Math.min(idx, maxSlide));
    track.style.transform = `translateX(-${currentSlide * getSlideWidth()}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx)));
  });

  // Auto-advance
  let autoSlide = setInterval(() => {
    const maxSlide = Math.max(0, totalSlides - slidesVisible);
    goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
  }, 5000);

  // Pause on hover
  const sliderEl = document.getElementById('testimonials-slider');
  if (sliderEl) {
    sliderEl.addEventListener('mouseenter', () => clearInterval(autoSlide));
    sliderEl.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        const maxSlide = Math.max(0, totalSlides - slidesVisible);
        goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
      }, 5000);
    });
  }

  window.addEventListener('resize', () => {
    slidesVisible = window.innerWidth <= 640 ? 1 : 2;
    goToSlide(currentSlide);
  });

  /* ══ Stats counter animation ════════════════════════ */
  const statNums = document.querySelectorAll('.si-num');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function update(ts) {
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsObserver.observe(el));

  /* ══ Parallax banner ════════════════════════════════ */
  const parallaxBg = document.getElementById('parallax-img');

  function parallaxBanner() {
    if (!parallaxBg) return;
    const rect = parallaxBg.closest('.parallax-banner').getBoundingClientRect();
    const viewH = window.innerHeight;
    if (rect.bottom < 0 || rect.top > viewH) return;
    const progress = (viewH - rect.top) / (viewH + rect.height);
    const offset = (progress - 0.5) * 100;
    parallaxBg.style.transform = `translateY(${offset}px)`;
  }

  /* ══ Contact form ═══════════════════════════════════ */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('form-submit');
      btn.style.opacity = '0.7';
      btn.style.pointerEvents = 'none';
      btn.querySelector('span').textContent = 'Sending...';

      setTimeout(() => {
        form.reset();
        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
        btn.querySelector('span').textContent = 'Send Enquiry';
        formSuccess.classList.add('show');
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1400);
    });
  }

  /* ══ Smooth scroll for all anchor links ════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ══ Service cards stagger delay ═══════════════════ */
  document.querySelectorAll('.service-card').forEach((card, i) => {
    card.style.setProperty('--i', i);
  });

  /* ══ Cursor hover effect on portfolio ══════════════ */
  portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.zIndex = '2';
    });
    item.addEventListener('mouseleave', () => {
      item.style.zIndex = '1';
    });
  });

  /* ══ Nav smooth close on logo click ════════════════ */
  document.getElementById('logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initial call
  updateActiveNav();
  parallaxBanner();

});
