/* ============================================================
   HappyHomeCare — Main JavaScript
   Interactive features: nav, quiz, carousel, counters,
   scroll animations, location filter, FAQ, forms
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     DOM READY
  ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollAnimations();
    initCounters();
    initCareQuiz();
    initTestimonialCarousel();
    initFAQ();
    initLocationFilter();
    initForms();
    initHeroSearch();
    initSmoothScroll();
  });

  /* ============================================================
     NAVIGATION — sticky, hamburger, scroll behaviour
  ============================================================ */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');

    // Sticky shadow on scroll
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });

    // Hamburger toggle
    hamburger.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close mobile nav when any link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Highlight active nav section
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link:not(.has-dropdown)');
    window.addEventListener('scroll', function () {
      let current = '';
      sections.forEach(function (section) {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) current = section.id;
      });
      navLinks.forEach(function (link) {
        link.style.color = link.getAttribute('href') === '#' + current
          ? 'var(--primary)'
          : '';
      });
    }, { passive: true });
  }

  /* ============================================================
     SMOOTH SCROLL — all anchor links
  ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ============================================================
     SCROLL ANIMATIONS — Intersection Observer
  ============================================================ */
  function initScrollAnimations() {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     ANIMATED COUNTERS
  ============================================================ */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const start = performance.now();
    const startVal = 0;

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startVal + (target - startVal) * eased);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(update);
  }

  /* ============================================================
     CARE ASSESSMENT QUIZ
  ============================================================ */
  function initCareQuiz() {
    const steps = document.querySelectorAll('.quiz-step');
    const progressDots = document.querySelectorAll('.quiz-prog-dot');
    const quizData = { who: null, type: null, frequency: null, timing: null };
    let currentStep = 1;

    // Option selection
    document.querySelectorAll('.quiz-option').forEach(function (option) {
      option.addEventListener('click', function () {
        // Deselect siblings
        const parent = this.closest('.quiz-options');
        parent.querySelectorAll('.quiz-option').forEach(function (o) {
          o.classList.remove('selected');
        });
        this.classList.add('selected');

        // Store value
        const step = this.closest('.quiz-step');
        const stepNum = parseInt(step.id.replace('quiz-step-', ''));
        const value = this.getAttribute('data-value');

        if (stepNum === 1) quizData.who = value;
        else if (stepNum === 2) quizData.type = value;
        else if (stepNum === 3) quizData.frequency = value;
        else if (stepNum === 4) quizData.timing = value;
      });
    });

    // Next buttons
    document.querySelectorAll('.quiz-next-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const fromStep = parseInt(this.getAttribute('data-step'));
        goToStep(fromStep + 1);
      });
    });

    // Back buttons
    [2, 3, 4].forEach(function (n) {
      const btn = document.getElementById('q' + n + '-back');
      if (btn) btn.addEventListener('click', function () { goToStep(n - 1); });
    });

    // Submit
    const submitBtn = document.getElementById('q4-submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        showResult();
      });
    }

    // Restart
    const restartBtn = document.getElementById('quiz-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        quizData.who = null; quizData.type = null;
        quizData.frequency = null; quizData.timing = null;
        document.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
        goToStep(1);
      });
    }

    function goToStep(n) {
      currentStep = n;
      steps.forEach(function (s) { s.classList.remove('active'); });
      const target = document.getElementById('quiz-step-' + n) || document.getElementById('quiz-result');
      if (target) target.classList.add('active');

      progressDots.forEach(function (dot, i) {
        dot.classList.remove('active', 'done');
        if (i + 1 < n) dot.classList.add('done');
        else if (i + 1 === n) dot.classList.add('active');
      });
    }

    function showResult() {
      // Build recommendation
      const recommendations = buildRecommendation(quizData);
      document.getElementById('quiz-result-title').textContent = recommendations.title;
      document.getElementById('quiz-result-desc').textContent = recommendations.desc;

      const tagsEl = document.getElementById('quiz-result-tags');
      tagsEl.innerHTML = '';
      recommendations.tags.forEach(function (tag) {
        const span = document.createElement('span');
        span.className = 'quiz-result-tag';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });

      // Show result step
      steps.forEach(function (s) { s.classList.remove('active'); });
      document.getElementById('quiz-result').classList.add('active');
      progressDots.forEach(function (dot) { dot.classList.remove('active'); dot.classList.add('done'); });
    }

    function buildRecommendation(data) {
      const result = {
        title: 'We\'ve Found Your Perfect Care Match!',
        desc: '',
        tags: []
      };

      if (data.type === 'memory') {
        result.title = 'Specialized Memory Care Recommended';
        result.desc = 'Based on your needs, we recommend our specialized Dementia & Alzheimer\'s Care program with a trained memory care specialist who provides structured routines, safety monitoring, and meaningful engagement.';
        result.tags = ['Memory Care Specialist', 'Dementia Support', 'Safety Monitoring', 'Family Updates'];
      } else if (data.type === 'medical') {
        result.title = 'Nursing & Medical Support Plan';
        result.desc = 'Your loved one would benefit from our skilled nursing support program, with certified nursing assistants who coordinate care with healthcare providers and assist with medical needs at home.';
        result.tags = ['CNA Support', 'Medication Management', 'Vital Monitoring', 'Doctor Coordination'];
      } else if (data.type === 'companion') {
        result.title = 'Companion Care Plan';
        result.desc = 'We\'d match your loved one with a warm, compatible companion caregiver for social engagement, activities, and emotional support — making every day brighter.';
        result.tags = ['Companion Care', 'Social Activities', 'Emotional Support', 'Errand Assistance'];
      } else {
        result.title = 'Personalized Home Care Plan';
        result.desc = 'Based on your answers, we\'ll create a customized in-home care plan combining daily personal assistance, companionship, and any specialized support your loved one needs.';
        result.tags = ['Personal Care', 'Daily Assistance', 'Flexible Scheduling'];
      }

      if (data.frequency === '24h') {
        result.tags.push('24-Hour Coverage');
      } else if (data.frequency === 'fulltime') {
        result.tags.push('Full-Time Care');
      }

      if (data.timing === 'now') {
        result.desc += ' We can often begin care within 24–48 hours for urgent situations.';
      }

      return result;
    }
  }

  /* ============================================================
     TESTIMONIAL CAROUSEL — auto-play + manual controls
  ============================================================ */
  function initTestimonialCarousel() {
    const track = document.getElementById('testimonial-track');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (!track) return;

    const slides = track.querySelectorAll('.testimonial-slide');
    let current = 0;
    let autoInterval;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }

    function startAuto() {
      clearInterval(autoInterval);
      autoInterval = setInterval(function () { goTo(current + 1); }, 5000);
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); startAuto(); });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); startAuto(); });
    });

    // Touch support
    let touchStartX = 0;
    track.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
    });

    startAuto();
  }

  /* ============================================================
     FAQ ACCORDION
  ============================================================ */
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!question || !answer) return;

      question.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        // Close all
        faqItems.forEach(function (fi) {
          fi.classList.remove('open');
          fi.querySelector('.faq-answer').style.maxHeight = null;
        });

        // Open clicked if it was closed
        if (!isOpen) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });

      // Keyboard accessibility
      question.setAttribute('tabindex', '0');
      question.setAttribute('role', 'button');
      question.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); question.click(); }
      });
    });
  }

  /* ============================================================
     LOCATION FILTER
  ============================================================ */
  function initLocationFilter() {
    const stateFilter = document.getElementById('loc-state-filter');
    const searchInput = document.getElementById('loc-search-input');
    const searchBtn = document.getElementById('loc-search-btn');
    const locationCards = document.querySelectorAll('.location-card');

    function filterLocations() {
      const selectedState = stateFilter ? stateFilter.value.toUpperCase() : '';
      const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

      locationCards.forEach(function (card) {
        const cardState = (card.getAttribute('data-state') || '').toUpperCase();
        const cardCity = (card.getAttribute('data-city') || '').toLowerCase();
        const cardText = card.textContent.toLowerCase();

        const stateMatch = !selectedState || cardState === selectedState;
        const searchMatch = !searchTerm || cardCity.includes(searchTerm) || cardText.includes(searchTerm);

        card.classList.toggle('hidden', !(stateMatch && searchMatch));
      });
    }

    if (stateFilter) stateFilter.addEventListener('change', filterLocations);
    if (searchBtn) searchBtn.addEventListener('click', filterLocations);
    if (searchInput) {
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') filterLocations();
      });
    }
  }

  /* ============================================================
     HERO ZIP CODE SEARCH
  ============================================================ */
  function initHeroSearch() {
    const searchBtn = document.getElementById('hero-find-care-btn');
    const searchInput = document.getElementById('hero-zip-input');

    function doSearch() {
      const val = searchInput.value.trim();
      if (val) {
        // Scroll to locations and pre-fill search
        const locInput = document.getElementById('loc-search-input');
        if (locInput) locInput.value = val;
        document.getElementById('locations').scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Trigger filter after scroll
        setTimeout(function () {
          const searchBtn2 = document.getElementById('loc-search-btn');
          if (searchBtn2) searchBtn2.click();
        }, 600);
      } else {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    if (searchBtn) searchBtn.addEventListener('click', doSearch);
    if (searchInput) {
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') doSearch();
      });
    }
  }

  /* ============================================================
     FORMS — submission handling
  ============================================================ */
  function initForms() {
    // Contact / Request Care form
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(this)) return;

        const btn = document.getElementById('contact-submit-btn');
        btn.textContent = 'Submitting...';
        btn.disabled = true;

        // Simulate async submission
        setTimeout(function () {
          contactForm.style.display = 'none';
          if (contactSuccess) contactSuccess.style.display = 'block';
          // Scroll to success
          contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1200);
      });
    }

    // Careers form
    const careersForm = document.getElementById('careers-form');
    if (careersForm) {
      careersForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(this)) return;

        const btn = document.getElementById('career-submit-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Submitting...';
        btn.disabled = true;

        setTimeout(function () {
          careersForm.innerHTML = `
            <div style="text-align:center;padding:24px">
              <div style="font-size:48px;margin-bottom:16px">🎉</div>
              <h3 style="font-family:var(--font-head);font-size:22px;font-weight:700;margin-bottom:8px;color:var(--primary)">Application Received!</h3>
              <p style="color:var(--text-muted);font-size:15px">Thank you for your interest in joining our team! We'll review your application and reach out within 1 business day.</p>
            </div>
          `;
        }, 1200);
      });
    }
  }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      const value = field.value.trim();
      if (!value) {
        field.style.borderColor = 'hsl(0,65%,55%)';
        field.style.boxShadow = '0 0 0 3px hsla(0,65%,55%,0.12)';
        valid = false;

        field.addEventListener('input', function () {
          this.style.borderColor = '';
          this.style.boxShadow = '';
        }, { once: true });
      }
    });

    if (!valid) {
      // Scroll to first invalid field
      const firstInvalid = form.querySelector('[required]:not([value])');
      if (firstInvalid) firstInvalid.focus();
    }
    return valid;
  }

  /* ============================================================
     PARALLAX — subtle hero effect
  ============================================================ */
  function initParallax() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      const shapes = hero.querySelectorAll('.hero-shape');
      shapes.forEach(function (shape, i) {
        const speed = 0.15 + i * 0.08;
        shape.style.transform = 'translateY(' + scrolled * speed + 'px)';
      });
    }, { passive: true });
  }

  /* ============================================================
     STICKY CTA — hide when contact section is visible
  ============================================================ */
  function initStickyCTA() {
    const stickyCta = document.getElementById('sticky-cta');
    const contactSection = document.getElementById('contact');
    if (!stickyCta || !contactSection) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        stickyCta.style.opacity = entry.isIntersecting ? '0' : '1';
        stickyCta.style.pointerEvents = entry.isIntersecting ? 'none' : 'all';
      });
    }, { threshold: 0.1 });

    observer.observe(contactSection);
  }

  /* ============================================================
     MICRO-ANIMATIONS — service cards
  ============================================================ */
  function initServiceCardAnimations() {
    document.querySelectorAll('.service-card').forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-6px) scale(1.01)';
      });
      card.addEventListener('mouseleave', function () {
        this.style.transform = '';
      });
    });
  }

  /* ============================================================
     INIT EXTRAS
  ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initParallax();
    initStickyCTA();
    initServiceCardAnimations();

    // Pulse animation on hero badge
    const badge = document.querySelector('.hero-badge');
    if (badge) {
      setInterval(function () {
        badge.style.transform = 'scale(1.02)';
        setTimeout(function () { badge.style.transform = ''; }, 300);
      }, 4000);
    }

    // Close nav dropdown on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-link')) {
        document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
          dd.style.opacity = '';
          dd.style.visibility = '';
        });
      }
    });
  });

})();
