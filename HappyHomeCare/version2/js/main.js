/* ============================================================
   HappyHomeCare v2 — Interactive Functionality
   Dark Luxury Edition: Navigation, Quiz, Carousel, Filters, Forms
   ============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollAnimations();
    initCounters();
    initCareQuiz();
    initTestimonialsCarousel();
    initFAQ();
    initLocationFilter();
    initHeroSearch();
    initForms();
    initStickyCTA();
    initSmoothScroll();
  });

  /* ===== NAVIGATION ===== */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileOverlay = document.getElementById('mobile-overlay');

    if (navbar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }, { passive: true });
    }

    function toggleMenu(open) {
      if (!hamburger || !mobileNav) return;
      const isOpen = open !== undefined ? open : !mobileNav.classList.contains('open');
      hamburger.classList.toggle('open', isOpen);
      mobileNav.classList.toggle('open', isOpen);
      if (mobileOverlay) mobileOverlay.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (hamburger) {
      hamburger.addEventListener('click', function () { toggleMenu(); });
    }
    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', function () { toggleMenu(false); });
    }

    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { toggleMenu(false); });
      });
    }
  }

  /* ===== SMOOTH SCROLL ===== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = 72;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      });
    });
  }

  /* ===== SCROLL REVEAL ===== */
  function initScrollAnimations() {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ===== ANIMATED STAT COUNTERS ===== */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * ease);
            el.textContent = current.toLocaleString();

            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.textContent = target.toLocaleString();
            }
          }
          requestAnimationFrame(update);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  /* ===== CARE QUIZ ===== */
  function initCareQuiz() {
    const quizCard = document.querySelector('.quiz-card');
    if (!quizCard) return;

    const steps = quizCard.querySelectorAll('.quiz-step');
    const segs = quizCard.querySelectorAll('.quiz-prog-seg');
    const quizData = { who: '', need: '', freq: '', start: '' };
    let currentStep = 1;

    quizCard.querySelectorAll('.quiz-option').forEach(function (opt) {
      opt.addEventListener('click', function () {
        const stepEl = this.closest('.quiz-step');
        stepEl.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
        this.classList.add('selected');

        const val = this.getAttribute('data-value');
        const key = this.getAttribute('data-key');
        if (key) quizData[key] = val;
      });
    });

    quizCard.querySelectorAll('.quiz-next').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const stepNum = parseInt(this.getAttribute('data-step'), 10);
        goToStep(stepNum + 1);
      });
    });

    quizCard.querySelectorAll('.quiz-back').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const stepNum = parseInt(this.getAttribute('data-step'), 10);
        goToStep(stepNum - 1);
      });
    });

    const submitBtn = document.getElementById('quiz-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        generateRecommendation();
      });
    }

    const restartBtn = document.getElementById('quiz-restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        quizCard.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
        goToStep(1);
      });
    }

    function goToStep(num) {
      currentStep = num;
      steps.forEach(function (s) { s.classList.remove('active'); });

      const targetStep = document.getElementById('quiz-step-' + num) || document.getElementById('quiz-step-result');
      if (targetStep) targetStep.classList.add('active');

      segs.forEach(function (seg, i) {
        seg.classList.remove('done', 'active');
        if (i + 1 < num) seg.classList.add('done');
        else if (i + 1 === num) seg.classList.add('active');
      });
    }

    function generateRecommendation() {
      const titleEl = document.getElementById('quiz-result-plan-title');
      const descEl = document.getElementById('quiz-result-plan-desc');
      const tagsEl = document.getElementById('quiz-result-tags-container');

      let planTitle = "Custom In-Home Care Plan";
      let planDesc = "Based on your selections, we recommend a personalized daily care plan led by a dedicated, licensed caregiver matched to your routine, schedule, and specific health needs.";
      let tags = ["Personalized Care", "Dedicated Caregiver", "RN Oversight", "24/7 Support"];

      if (quizData.need === 'memory') {
        planTitle = "Specialized Alzheimer's & Dementia Support";
        planDesc = "Our specialized memory care program provides consistent, familiar certified caregivers trained in cognitive support, sensory routines, and safe wandering prevention.";
        tags = ["Memory Care Certified", "Cognitive Routine", "Safety Monitoring", "Family Portal"];
      } else if (quizData.need === 'nursing') {
        planTitle = "Skilled Nursing & Medical Support Plan";
        planDesc = "Direct oversight by registered nurses (RNs), medication administration, vitals tracking, and coordination with your primary physicians and specialists.";
        tags = ["RN Supervised", "Medication Management", "Vitals Tracking", "Therapy Support"];
      } else if (quizData.need === 'companion') {
        planTitle = "Enriching Companion & Lifestyle Care";
        planDesc = "Warm companionship, meal preparation, engaging conversation, recreational outings, and light housekeeping designed to keep seniors engaged, active, and socially fulfilled.";
        tags = ["Companion Care", "Social Outings", "Meal Preparation", "Errands & Rides"];
      }

      if (quizData.freq === '24h') {
        tags.push("24/7 Round-the-Clock");
      } else if (quizData.freq === 'livein') {
        tags.push("Live-In Option");
      }

      if (titleEl) titleEl.textContent = planTitle;
      if (descEl) descEl.textContent = planDesc;
      if (tagsEl) {
        tagsEl.innerHTML = '';
        tags.forEach(function (tag) {
          const span = document.createElement('span');
          span.className = 'quiz-result-tag';
          span.textContent = tag;
          tagsEl.appendChild(span);
        });
      }

      goToStep(5);
    }
  }

  /* ===== TESTIMONIALS CAROUSEL ===== */
  function initTestimonialsCarousel() {
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('testimonials-prev');
    const nextBtn = document.getElementById('testimonials-next');

    if (!track) return;
    const slides = track.querySelectorAll('.testimonials-slide');
    if (!slides.length) return;

    let index = 0;
    let timer;

    function showSlide(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      dots.forEach(function (d, dIdx) {
        d.classList.toggle('active', dIdx === index);
      });
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(function () { showSlide(index + 1); }, 6500);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showSlide(index - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showSlide(index + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot, dIdx) {
      dot.addEventListener('click', function () {
        showSlide(dIdx);
        startAuto();
      });
    });

    startAuto();
  }

  /* ===== FAQ ACCORDION ===== */
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      const q = item.querySelector('.faq-question');
      if (!q) return;

      q.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        items.forEach(function (other) { other.classList.remove('open'); });
        if (!isOpen) item.classList.add('open');
      });
    });
  }

  /* ===== LOCATIONS FILTER ===== */
  function initLocationFilter() {
    const filterBtns = document.querySelectorAll('.loc-filter-btn');
    const cards = document.querySelectorAll('.location-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        const state = this.getAttribute('data-state') || '';
        cards.forEach(function (card) {
          const cardState = card.getAttribute('data-state') || '';
          if (!state || cardState === state) {
            card.style.display = '';
            card.style.opacity = '1';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ===== HERO ZIP / CITY SEARCH ===== */
  function initHeroSearch() {
    const searchBtn = document.getElementById('hero-search-btn');
    const searchInput = document.getElementById('hero-search-input');
    if (!searchBtn || !searchInput) return;

    function handleSearch() {
      const query = searchInput.value.trim().toUpperCase();
      const locationsSec = document.getElementById('locations');
      if (locationsSec) {
        locationsSec.scrollIntoView({ behavior: 'smooth' });
      }

      // If user typed a state code or city name, simulate click on matching filter
      if (query) {
        const filterBtn = document.querySelector('.loc-filter-btn[data-state="' + query + '"]');
        if (filterBtn) {
          setTimeout(function () { filterBtn.click(); }, 600);
        }
      }
    }

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleSearch();
    });
  }

  /* ===== FORM SUBMISSION & VALIDATION ===== */
  function initForms() {
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');

    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(this)) return;

        const btn = this.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span>Sending Request...</span>';
        }

        setTimeout(function () {
          contactForm.style.display = 'none';
          if (contactSuccess) {
            contactSuccess.style.display = 'block';
            contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 900);
      });
    }

    // Careers Form
    const careersForm = document.getElementById('careers-form');
    const careerSuccess = document.getElementById('career-success');

    if (careersForm) {
      careersForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(this)) return;

        const btn = this.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span>Submitting Application...</span>';
        }

        setTimeout(function () {
          careersForm.style.display = 'none';
          if (careerSuccess) {
            careerSuccess.style.display = 'block';
            careerSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 900);
      });
    }

    function validateForm(form) {
      let valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = 'hsl(0, 80%, 60%)';
          valid = false;
          field.addEventListener('input', function () {
            this.style.borderColor = '';
          }, { once: true });
        }
      });
      return valid;
    }
  }

  /* ===== STICKY FLOATING CTA ===== */
  function initStickyCTA() {
    const stickyCta = document.getElementById('sticky-cta');
    const hero = document.getElementById('hero');
    const contact = document.getElementById('contact');

    if (!stickyCta) return;

    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      const heroHeight = hero ? hero.offsetHeight : 600;
      const contactTop = contact ? contact.getBoundingClientRect().top : 99999;

      // Show after scrolling past hero, hide when reaching contact form
      if (scrollY > heroHeight * 0.7 && contactTop > 500) {
        stickyCta.classList.add('visible');
      } else {
        stickyCta.classList.remove('visible');
      }
    }, { passive: true });
  }

})();
