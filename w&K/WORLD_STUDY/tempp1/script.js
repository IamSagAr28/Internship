/**
 * ITCertiHelp — Main JavaScript (Simplilearn Grade)
 * Handles navigation, search, filter tabs, animations, modals, and FAQs
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================
     1. CAPSULE NAVBAR SCROLL STICKY BEHAVIOR
     ======================================== */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ========================================
     2. HERO PILL SEARCH & SUGGESTIONS
     ======================================== */
  const pillInput = document.getElementById('hero-exam-input');
  const pillSuggestions = document.getElementById('hero-pill-suggestions');
  const pillBtn = document.getElementById('hero-pill-btn');
  const contactCertSelect = document.getElementById('cert-interest');

  const availableCerts = [
    { name: 'AWS Solutions Architect – Associate (SAA-C03)', category: 'Cloud' },
    { name: 'Microsoft Azure Administrator (AZ-104)', category: 'Cloud' },
    { name: 'CompTIA Security+ (SY0-701)', category: 'Cybersecurity' },
    { name: 'Google Cloud Professional Architect', category: 'Cloud' },
    { name: 'Cisco CCNA (200-301)', category: 'Networking' },
    { name: 'CISSP – Info Systems Security Pro', category: 'Cybersecurity' },
    { name: 'ITIL 4 Foundation Management', category: 'Management' },
    { name: 'Certified Kubernetes Administrator (CKA)', category: 'DevOps' },
    { name: 'CompTIA A+ Core Series', category: 'Networking' }
  ];

  if (pillInput && pillSuggestions) {
    pillInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        pillSuggestions.classList.remove('show');
        pillSuggestions.innerHTML = '';
        return;
      }

      const matches = availableCerts.filter(c =>
        c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      );

      if (matches.length > 0) {
        pillSuggestions.innerHTML = matches.slice(0, 5).map(c =>
          `<div class="pill-sugg-item" data-cert="${c.name}">
            <span>${c.name}</span>
            <small style="color:#ec4899; font-weight:700; font-size:0.75rem;">${c.category}</small>
          </div>`
        ).join('');
        pillSuggestions.classList.add('show');
      } else {
        pillSuggestions.innerHTML = `<div style="padding:12px; font-size:0.85rem; color:#64748b; text-align:center;">No matching certifications found</div>`;
        pillSuggestions.classList.add('show');
      }
    });

    pillSuggestions.addEventListener('click', (e) => {
      const item = e.target.closest('.pill-sugg-item');
      if (item) {
        const certName = item.dataset.cert;
        pillInput.value = certName;
        pillSuggestions.classList.remove('show');
        if (contactCertSelect) contactCertSelect.value = certName;
      }
    });

    document.addEventListener('click', (e) => {
      if (!pillInput.contains(e.target) && !pillSuggestions.contains(e.target)) {
        pillSuggestions.classList.remove('show');
      }
    });

    if (pillBtn) {
      pillBtn.addEventListener('click', () => {
        const val = pillInput.value.trim();
        if (contactCertSelect && val) {
          contactCertSelect.value = val;
        }
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }


    // Auto pre-fill from cert cards "Enroll Now" buttons
    const enrollButtons = document.querySelectorAll('.btn-card[data-cert]');
    const cardContactSelect = document.getElementById('cert-interest');
    if (enrollButtons && cardContactSelect) {
      enrollButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const certName = btn.dataset.cert;
          if (certName) {
            cardContactSelect.value = certName;
          }
        });
      });
    }



  /* ========================================
     3. MOBILE MENU TOGGLE
     ======================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      // Animate hamburger to X
      hamburger.classList.toggle('open', isOpen);
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('mobile-open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('open');
      }
    });
  }

  /* ========================================
     4. SCROLL ANIMATIONS (Intersection Observer)
     ======================================== */
  const animateElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || '0');

        setTimeout(() => {
          el.classList.add('animated');
        }, delay);

        animationObserver.unobserve(el);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => animationObserver.observe(el));

  /* ========================================
     5. COUNTER ANIMATION
     ======================================== */
  const counters = document.querySelectorAll('.stat-number[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      const current = Math.floor(eased * target);
      el.textContent = current >= 1000 ? (current / 1000).toFixed(0) + 'K' : current;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target >= 1000 ? (target / 1000).toFixed(0) + 'K' : target;
      }
    }

    requestAnimationFrame(update);
  }

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  /* ========================================
     6. CERTIFICATION TABS FILTER
     ======================================== */
  const certTabs = document.querySelectorAll('.cert-tab');
  const certCards = document.querySelectorAll('.cert-card');

  certTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      // Update active tab
      certTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Filter cards with smooth animation
      certCards.forEach((card, index) => {
        const cardCategory = card.dataset.category;
        const matches = category === 'all' || cardCategory === category;

        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        if (matches) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });

  /* ========================================
     7. FAQ ACCORDION
     ======================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (question && answer) {
      question.addEventListener('click', () => {
        const isExpanded = question.getAttribute('aria-expanded') === 'true';

        // Close all other FAQs
        faqItems.forEach(otherItem => {
          const otherQ = otherItem.querySelector('.faq-question');
          const otherA = otherItem.querySelector('.faq-answer');
          if (otherQ && otherA && otherQ !== question) {
            otherQ.setAttribute('aria-expanded', 'false');
            otherA.classList.remove('open');
          }
        });

        // Toggle current
        question.setAttribute('aria-expanded', (!isExpanded).toString());
        answer.classList.toggle('open', !isExpanded);
      });
    }
  });

  /* ========================================
     8. FLOATING CTA + BACK TO TOP VISIBILITY
     ======================================== */
  const floatingCta = document.getElementById('floating-cta');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset > 400;

    if (floatingCta) floatingCta.classList.toggle('visible', scrolled);
    if (backToTop) backToTop.classList.toggle('visible', scrolled);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================
     9. CONTACT FORM SUBMISSION
     ======================================== */
  const form = document.getElementById('consultation-form');
  const submitBtn = document.getElementById('submit-form');

  if (form && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
          valid = false;
          field.style.borderColor = '#ef4444';
          field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
        }
      });

      if (!valid) {
        shakeElement(submitBtn);
        return;
      }

      // Email validation
      const emailField = document.getElementById('email');
      if (emailField && !isValidEmail(emailField.value)) {
        emailField.style.borderColor = '#ef4444';
        shakeElement(emailField);
        return;
      }

      // Simulate submission
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting...</span> <span class="spinner">⟳</span>';

      setTimeout(() => {
        showFormSuccess();
      }, 1500);
    });
  }

  function showFormSuccess() {
    const formWrapper = document.querySelector('.contact-form-wrapper');
    if (!formWrapper) return;

    formWrapper.innerHTML = `
      <div class="form-success show">
        <div class="success-icon">🎉</div>
        <h3>Thank You! We'll Be in Touch Soon.</h3>
        <p>Your consultation request has been submitted successfully. One of our certified IT advisors will contact you within 2 hours.</p>
        <br/>
        <p style="font-size:0.85rem;color:#64748b;">Check your email for confirmation. In the meantime, explore our <a href="#certifications" style="color:#1a56db;font-weight:600;">certification catalog</a>.</p>
      </div>
    `;

    // Style the success state
    const successDiv = formWrapper.querySelector('.form-success');
    if (successDiv) {
      Object.assign(successDiv.style, {
        textAlign: 'center',
        padding: '48px 24px',
        display: 'block',
      });
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeElement(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    setTimeout(() => { el.style.animation = ''; }, 400);
  }

  // Add shake animation to document
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-5px); }
      80% { transform: translateX(5px); }
    }
    @keyframes spin {
      from { display: inline-block; transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .spinner { display: inline-block; animation: spin 1s linear infinite; }
  `;
  document.head.appendChild(shakeStyle);

  /* ========================================
     10. SMOOTH ANCHOR SCROLLING
     ======================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset - 12;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile menu if open
        if (navLinks) navLinks.classList.remove('mobile-open');
      }
    });
  });

  /* ========================================
     11. PARTNER TRACK PAUSE ON HOVER
     ======================================== */
  const partnerTrack = document.querySelector('.partners-track');
  if (partnerTrack) {
    partnerTrack.addEventListener('mouseenter', () => {
      partnerTrack.style.animationPlayState = 'paused';
    });
    partnerTrack.addEventListener('mouseleave', () => {
      partnerTrack.style.animationPlayState = 'running';
    });
  }

  /* ========================================
     12. CARD HOVER TILT EFFECT (Subtle)
     ======================================== */
  const tiltCards = document.querySelectorAll('.cert-card, .why-card, .testimonial-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -3;
      const rotateY = (x - centerX) / centerX * 3;
      card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ========================================
     13. ACTIVE NAV LINK (Scroll Spy)
     ======================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          link.classList.remove('nav-active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('nav-active');
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-60px 0px -60px 0px' });

  sections.forEach(section => spyObserver.observe(section));

  // Add nav-active style
  const navActiveStyle = document.createElement('style');
  navActiveStyle.textContent = `.nav-active { color: var(--primary) !important; }`;
  document.head.appendChild(navActiveStyle);

  /* ========================================
     14. INPUT ANIMATION — Label float effect
     ======================================== */
  const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });

  /* ========================================
     15. PROCESS STEP PROGRESS HIGHLIGHT
     ======================================== */
  const processSteps = document.querySelectorAll('.process-step');
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.borderColor = 'rgba(26,86,219,0.25)';
        const stepNum = entry.target.querySelector('.step-number');
        if (stepNum) stepNum.style.animation = 'none';
      }
    });
  }, { threshold: 0.6 });
  processSteps.forEach(step => processObserver.observe(step));

  /* ========================================
     16. LAZY LOAD IMAGES
     ======================================== */
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported - already set in HTML
  } else {
    // Fallback intersection observer for lazy images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  /* ========================================
     17. PAGE ANIMATION INITIALIZATION
     ======================================== */
  const heroAnimElements = document.querySelectorAll('.hero [data-animate]');
  heroAnimElements.forEach((el, i) => {
    const delay = parseInt(el.dataset.delay || '0') + i * 30;
    setTimeout(() => el.classList.add('animated'), delay);
  });

  /* ========================================
     18. CERTIFICATIONS MEGA DROPDOWN INTERACTION
     ======================================== */
  const navCertsDropdown = document.getElementById('nav-certs-dropdown');
  const navCertsLink = document.getElementById('nav-certs-link');
  const certsMegaMenu = document.getElementById('certs-mega-menu');
  const megaTrackCards = document.querySelectorAll('.mega-track-card');
  const megaViewAllLink = document.querySelector('.mega-view-all');
  const certSection = document.getElementById('certifications');

  function smoothScrollToCerts() {
    if (certSection) {
      const navHeight = 80;
      const targetPos = certSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  }

  // Clicking the main "Certifications" button in header
  if (navCertsLink) {
    navCertsLink.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollToCerts();
      const allTab = document.getElementById('tab-all');
      if (allTab) allTab.click();
      if (certsMegaMenu) certsMegaMenu.classList.remove('is-open');
    });
  }

  if (megaViewAllLink) {
    megaViewAllLink.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollToCerts();
      const allTab = document.getElementById('tab-all');
      if (allTab) allTab.click();
      if (certsMegaMenu) certsMegaMenu.classList.remove('is-open');
    });
  }

  // Clicking any track in the mega dropdown
  if (megaTrackCards) {
    megaTrackCards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const category = card.dataset.category;
        smoothScrollToCerts();
        if (certsMegaMenu) certsMegaMenu.classList.remove('is-open');

        // Activate corresponding tab in Certifications section
        if (category) {
          setTimeout(() => {
            const targetTab = document.querySelector(`.cert-tab[data-category="${category}"]`);
            if (targetTab) {
              targetTab.click();
            }
          }, 200);
        }
      });
    });
  }

  // Mobile / Touch toggle support
  if (navCertsDropdown) {
    let timeoutId;
    navCertsDropdown.addEventListener('mouseenter', () => {
      clearTimeout(timeoutId);
      if (certsMegaMenu) certsMegaMenu.classList.add('is-open');
    });
    navCertsDropdown.addEventListener('mouseleave', () => {
      timeoutId = setTimeout(() => {
        if (certsMegaMenu) certsMegaMenu.classList.remove('is-open');
      }, 150);
    });
  }

  console.log('✅ ITCertiHelp initialized successfully');
});

