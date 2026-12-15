/**
 * Bluesky Education - Interactive Script
 * Replicating and elevating user interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header
  const header = document.querySelector('.bsk-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 1B. Desktop Dropdown Click & Hover Bridge (Fixes menu vanishing when mouse moves)
  const navDropdownItems = document.querySelectorAll('.nav-desktop .nav-item');
  navDropdownItems.forEach(item => {
    const link = item.querySelector(':scope > .nav-link');
    const menu = item.querySelector('.dropdown-menu');

    if (menu && link) {
      let closeTimeout = null;

      // Click to toggle and pin open
      link.addEventListener('click', (e) => {
        const isAlreadyOpen = item.classList.contains('is-open');
        navDropdownItems.forEach(other => {
          if (other !== item) other.classList.remove('is-open');
        });

        if (!isAlreadyOpen) {
          e.preventDefault();
          item.classList.add('is-open');
        } else {
          item.classList.remove('is-open');
        }
      });

      // Mouseenter opens immediately
      item.addEventListener('mouseenter', () => {
        if (closeTimeout) {
          clearTimeout(closeTimeout);
          closeTimeout = null;
        }
        item.classList.add('is-open');
      });

      // Mouseleave has a 250ms grace timeout so cursor moving down to dropdown never causes it to vanish
      item.addEventListener('mouseleave', () => {
        closeTimeout = setTimeout(() => {
          item.classList.remove('is-open');
        }, 250);
      });
    }
  });

  // Close any pinned dropdowns when clicking anywhere outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-desktop .nav-item')) {
      navDropdownItems.forEach(item => item.classList.remove('is-open'));
    }
  });

  // 2. Dynamic Country Cycler Typewriter Effect with Synchronized Images
  const countryElement = document.getElementById('typewriterCountry');
  const destCountryImg = document.getElementById('destCountryImg');
  const destCountryBadge = document.getElementById('destCountryBadge');

  const countryData = [
    { name: 'UK', img: 'assets/images/countries/uk_banner.webp', label: 'Study in The UK • 1-Year Masters' },
    { name: 'USA', img: 'assets/images/countries/usa_banner.webp', label: 'Study in USA • 3-Year STEM OPT' },
    { name: 'CANADA', img: 'assets/images/countries/canada_banner.jpg', label: 'Study in Canada • Post-Study Work Permit' },
    { name: 'AUSTRALIA', img: 'assets/images/countries/australia_banner.webp', label: 'Study in Australia • Group of Eight' },
    { name: 'GERMANY', img: 'assets/images/countries/germany_banner.webp', label: 'Study in Germany • Free Public Tuition' },
    { name: 'IRELAND', img: 'assets/images/countries/ireland_banner.webp', label: 'Study in Ireland • European Tech Capital' },
    { name: 'FRANCE', img: 'assets/images/countries/france_banner.webp', label: 'Study in France • Top Business Schools' },
    { name: 'SWITZERLAND', img: 'assets/images/countries/switzerland_banner.jpg', label: 'Study in Switzerland • Luxury Hospitality' },
    { name: 'ITALY', img: 'assets/images/countries/italy_banner.webp', label: 'Study in Italy • DSU Scholarships' }
  ];

  if (countryElement) {
    let countryIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function updateCountryImage(idx) {
      if (destCountryImg) {
        destCountryImg.style.opacity = '0';
        destCountryImg.style.transform = 'scale(0.96)';
        setTimeout(() => {
          destCountryImg.src = countryData[idx].img;
          if (destCountryBadge) {
            destCountryBadge.textContent = countryData[idx].label;
          }
          destCountryImg.style.opacity = '1';
          destCountryImg.style.transform = 'scale(1)';
        }, 250);
      }
    }

    // Set initial image
    updateCountryImage(0);

    function typeLoop() {
      const currentWord = countryData[countryIdx].name;
      
      if (isDeleting) {
        countryElement.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
        typeSpeed = 70;
      } else {
        countryElement.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
        typeSpeed = 150;
      }

      if (!isDeleting && charIdx === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2200; // Pause at full word
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        countryIdx = (countryIdx + 1) % countryData.length;
        updateCountryImage(countryIdx);
        typeSpeed = 400; // Pause before typing next
      }

      setTimeout(typeLoop, typeSpeed);
    }
    typeLoop();
  }

  // 2B. Foreground Graduation Students Carousel (Sliding images of students in graduation coat and hat)
  const gradSlider = document.getElementById('gradHeroSlider');
  const gradSlides = document.querySelectorAll('.grad-slide');
  const gradDots = document.querySelectorAll('.grad-dot');
  const gradPrevBtn = document.getElementById('gradPrevBtn');
  const gradNextBtn = document.getElementById('gradNextBtn');

  if (gradSlides.length > 0) {
    let currentSlide = 0;
    let slideInterval = null;
    const slideDuration = 3800; // 3.8s auto-slide

    function showSlide(index) {
      if (index >= gradSlides.length) index = 0;
      if (index < 0) index = gradSlides.length - 1;

      gradSlides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });

      gradDots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });

      currentSlide = index;
    }

    function startAutoSlide() {
      stopAutoSlide();
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, slideDuration);
    }

    function stopAutoSlide() {
      if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
      }
    }

    if (gradNextBtn) {
      gradNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(currentSlide + 1);
        startAutoSlide();
      });
    }

    if (gradPrevBtn) {
      gradPrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(currentSlide - 1);
        startAutoSlide();
      });
    }

    gradDots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
        showSlide(slideIdx);
        startAutoSlide();
      });
    });

    if (gradSlider) {
      gradSlider.addEventListener('mouseenter', stopAutoSlide);
      gradSlider.addEventListener('mouseleave', startAutoSlide);
    }

    // Initialize auto-slide
    startAutoSlide();
  }

  // 3. Horizontal Country Slider Controls
  const track = document.getElementById('countrySliderTrack');
  const btnPrev = document.getElementById('countrySliderPrev');
  const btnNext = document.getElementById('countrySliderNext');

  if (track && btnPrev && btnNext) {
    btnPrev.addEventListener('click', () => {
      track.scrollBy({ left: -320, behavior: 'smooth' });
    });

    btnNext.addEventListener('click', () => {
      track.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }

  // 3B. Regional Continent Filtering for Destinations
  const destFilterBtns = document.querySelectorAll('.dest-tab-btn');
  const destCountryCards = document.querySelectorAll('.sas-country-card');
  if (destFilterBtns.length > 0 && destCountryCards.length > 0) {
    destFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        destFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-dest-filter');
        destCountryCards.forEach(card => {
          const region = card.getAttribute('data-region') || '';
          if (filter === 'all' || region.split(' ').includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
        if (track) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        }
      });
    });
  }

  // 4. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const headerBtn = item.querySelector('.faq-header-btn');
    const body = item.querySelector('.faq-body');

    headerBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other accordions for clean single-view
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherBody = other.querySelector('.faq-body');
        if (otherBody) otherBody.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // Open first FAQ by default
  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
    const firstBody = faqItems[0].querySelector('.faq-body');
    if (firstBody) firstBody.style.maxHeight = firstBody.scrollHeight + 'px';
  }

  // 5. Consultation Modal Controls
  const consultModal = document.getElementById('consultationModal');
  const closeConsultBtn = document.getElementById('closeConsultModal');
  const openConsultBtns = document.querySelectorAll('.trigger-consult-modal');

  openConsultBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      consultModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeConsultBtn && consultModal) {
    closeConsultBtn.addEventListener('click', () => {
      consultModal.classList.remove('active');
      document.body.style.overflow = '';
    });

    consultModal.addEventListener('click', (e) => {
      if (e.target === consultModal) {
        consultModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 6. Service Details Modal (Aptitude test removed as per meeting decision)
  const serviceModal = document.getElementById('serviceDetailModal');
  const closeServiceBtn = document.getElementById('closeServiceModal');
  const serviceTitleEl = document.getElementById('serviceModalTitle');
  const serviceDescEl = document.getElementById('serviceModalDesc');
  const serviceListEl = document.getElementById('serviceModalFeatures');

  const serviceData = {
    'counselling': {
      title: 'Free Overseas Education Counselling',
      desc: 'With 16+ years of expertise, our certified mentors help you understand international admission cycles, budget planning, post-study work visas, and PR prospects.',
      features: ['Personalized profile evaluation', 'Country-wise comparison & cost analysis', 'Career pathway planning']
    },
    'university-shortlisting': {
      title: 'University & Course Shortlisting',
      desc: 'We curate a balanced list of Ambitious, Target, and Safe universities across 25+ countries matching your GPA, budget, and long-term career goals.',
      features: ['Access to 450+ partner global universities', 'Acceptance probability analysis', 'Curriculum comparison and ROI ranking']
    },
    'application-assistance': {
      title: 'End-to-End Application Assistance',
      desc: 'Ensure 100% error-free applications submitted well before priority deadlines to maximize admission and scholarship chances.',
      features: ['Document verification & checklist', 'Direct portal submissions with fee waivers', 'Regular portal tracking & expedited follow-ups']
    },
    'scholarship-assistance': {
      title: 'Scholarship & Financial Aid Guidance',
      desc: 'We assist meritorious students in applying for government grants, university-specific merit scholarships, and regional fee discounts.',
      features: ['Up to 100% tuition fee scholarship evaluation (Germany & Italy)', 'Scholarship essay formulation and review', 'Early bird bursary applications']
    },
    'visa-guidance': {
      title: 'Visa Filing & Mock Interview Prep',
      desc: '100% visa success rate achieved through meticulous financial documentation, authentic SOP alignment, and rigorous mock interview rounds.',
      features: ['Complete visa file preparation as per embassy norms', 'Mock interview sessions with former visa officers', 'Funds justification & CA/Valuation report advice']
    },
    'sop-editing': {
      title: 'Statement of Purpose (SOP) & LOR Editing',
      desc: 'Our expert editorial team refines your narrative, eliminating clichés and highlighting distinct academic and extracurricular achievements.',
      features: ['Native English linguistic refinement', 'Plagiarism & AI detection checks', 'Tailored for specific department faculty criteria']
    },
    'loan-assistance': {
      title: 'Education Loan Assistance (Collateral & Non-Collateral)',
      desc: 'Tie-ups with leading public and private banks, non-banking financial companies (NBFCs), and international lenders to secure collateral and non-collateral education loans at lowest interest rates.',
      features: [
        'Official tie-ups with SBI, HDFC Credila, Axis Bank, ICICI Bank, Avanse, Auxilo & Prodigy Finance',
        'Collateral-free loan sanctions up to ₹75 Lakhs',
        'Fast-track approval in as few as 7 business days & pre-visa disbursement support',
        'Tax rebate benefits under Section 80E guidance'
      ]
    },
    'forex': {
      title: 'Foreign Exchange (Forex) & Wire Transfer',
      desc: 'Competitive exchange rates and zero hidden charges for university tuition fees, living expenses, GIC accounts, and multi-currency travel cards.',
      features: ['Discounted currency conversion rates', 'Instant international university fee remittance', 'Multi-currency student debit cards']
    },
    'abroad-accommodation': {
      title: 'Student Accommodation Abroad',
      desc: 'Safe, verified on-campus dormitories and private student PBSA (Purpose-Built Student Accommodation) near campus with modern amenities.',
      features: ['Pre-booked rooms before departure', 'All-inclusive utility bills (Wi-Fi, heating, water)', 'Verified student community living']
    },
    'flight-tickets': {
      title: 'Student Flight Ticket Assistance',
      desc: 'Special student airfares with extra luggage allowance (up to 46kg) and flexible date change options with premier international airlines.',
      features: ['Extra student baggage allowance', 'Direct & shortest transit itineraries', 'Group travel coordination']
    },
    'post-landing-support': {
      title: 'Post-Landing & Relocation Support',
      desc: 'We welcome you in your destination country with airport pickup, local SIM cards, bank account opening, and Part-Time job hunting mentorship.',
      features: ['Airport pickup and local transit guide', 'Overseas bank account and Social Security / SIN / NI setup', 'Local alumni network connection']
    }
  };

  const serviceButtons = document.querySelectorAll('.service-action-btn');
  serviceButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = btn.getAttribute('data-service');
      const data = serviceData[serviceKey];
      if (data && serviceModal) {
        serviceTitleEl.textContent = data.title;
        serviceDescEl.textContent = data.desc;
        serviceListEl.innerHTML = data.features.map(f => `<li><i class="bi bi-check2-circle"></i> ${f}</li>`).join('');
        serviceModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeServiceBtn && serviceModal) {
    closeServiceBtn.addEventListener('click', () => {
      serviceModal.classList.remove('active');
      document.body.style.overflow = '';
    });
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        serviceModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 7. Lead Form Submission (Regular Consultation Form)
  const consultForm = document.getElementById('consultForm');
  const toast = document.getElementById('toastNotice');

  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = consultForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        consultForm.reset();
        
        if (consultModal) {
          consultModal.classList.remove('active');
          document.body.style.overflow = '';
        }

        // Show Toast
        if (toast) {
          toast.classList.add('show');
          setTimeout(() => {
            toast.classList.remove('show');
          }, 4500);
        }
      }, 900);
    });
  }

  // 8. Scroll to Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 9. Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNavDrawer');
  const closeMobileNav = document.getElementById('closeMobileNav');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeMobileNav && mobileNav) {
    closeMobileNav.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // 10. Timed Center Popup Inquiry Form with Strict Phone Validation Logic
  const timedPopupModal = document.getElementById('timedInquiryModal');
  const closeTimedPopupBtn = document.getElementById('closeTimedInquiryModal');
  const timedInquiryForm = document.getElementById('timedInquiryForm');

  // Strict Phone Number Validation Algorithm
  function validatePhoneNumber(rawPhone) {
    // Strip non-digits
    const digits = rawPhone.replace(/\D/g, '');

    // 1. Length check: standard mobile is 10 digits (international 10-15 digits)
    if (digits.length < 10 || digits.length > 15) {
      return { valid: false, message: 'Please enter a valid 10-digit mobile number.' };
    }

    // 2. Reject all repeated identical digits (e.g. 0000000000, 1111111111, 9999999999)
    if (/^(\d)\1+$/.test(digits)) {
      return { valid: false, message: 'Invalid phone number: Repeated identical numbers are not allowed.' };
    }

    // 3. Reject sequential ascending & descending patterns (e.g. 1234567890, 0123456789, 9876543210, etc.)
    const commonSequences = [
      '0123456789',
      '1234567890',
      '2345678901',
      '3456789012',
      '9876543210',
      '0987654321',
      '8765432109',
      '123456789',
      '987654321',
      '12345678',
      '87654321'
    ];

    for (const seq of commonSequences) {
      if (digits.includes(seq)) {
        return { valid: false, message: 'Invalid phone number: Sequential numbers (e.g. 1234567890) are not allowed.' };
      }
    }

    // Check arithmetic consecutive sequence for any 7+ consecutive digits
    let isAsc = true;
    let isDesc = true;
    for (let i = 0; i < digits.length - 1; i++) {
      const cur = parseInt(digits[i], 10);
      const nxt = parseInt(digits[i + 1], 10);
      if ((cur + 1) % 10 !== nxt) isAsc = false;
      if ((cur - 1 + 10) % 10 !== nxt) isDesc = false;
    }

    if (isAsc || isDesc) {
      return { valid: false, message: 'Invalid phone number: Consecutive number sequences are not allowed.' };
    }

    return { valid: true, message: '' };
  }

  // Trigger popup after short timed delay (5 seconds) to block screen
  if (timedPopupModal) {
    const hasSeenPopup = sessionStorage.getItem('timedInquiryDismissed') || sessionStorage.getItem('timedInquirySubmitted');
    if (!hasSeenPopup) {
      setTimeout(() => {
        // Only trigger if no other modal is currently active
        const otherActive = document.querySelector('.modal-overlay.active:not(#timedInquiryModal)');
        if (!otherActive) {
          timedPopupModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }, 5000);
    }

    if (closeTimedPopupBtn) {
      closeTimedPopupBtn.addEventListener('click', () => {
        timedPopupModal.classList.remove('active');
        document.body.style.overflow = '';
        sessionStorage.setItem('timedInquiryDismissed', 'true');
      });
    }

    timedPopupModal.addEventListener('click', (e) => {
      if (e.target === timedPopupModal) {
        timedPopupModal.classList.remove('active');
        document.body.style.overflow = '';
        sessionStorage.setItem('timedInquiryDismissed', 'true');
      }
    });
  }

  // Handle timed inquiry form submission with strict input validation
  if (timedInquiryForm) {
    const nameInput = document.getElementById('popupFullName');
    const emailInput = document.getElementById('popupEmail');
    const phoneInput = document.getElementById('popupPhone');
    const countryInput = document.getElementById('popupCountry');
    const intakeInput = document.getElementById('popupIntake');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const countryError = document.getElementById('countryError');
    const intakeError = document.getElementById('intakeError');

    // Real-time clearance of phone error on typing
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.classList.remove('input-error');
        if (phoneError) phoneError.classList.remove('visible');
      });
    }

    timedInquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // 1. Mandatory Full Name
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        nameInput.classList.add('input-error');
        if (nameError) nameError.classList.add('visible');
        isValid = false;
      } else {
        nameInput.classList.remove('input-error');
        if (nameError) nameError.classList.remove('visible');
      }

      // 2. Mandatory Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailInput.classList.add('input-error');
        if (emailError) emailError.classList.add('visible');
        isValid = false;
      } else {
        emailInput.classList.remove('input-error');
        if (emailError) emailError.classList.remove('visible');
      }

      // 3. Mandatory Phone with Strict Phone Validation
      const phoneCheck = validatePhoneNumber(phoneInput.value.trim());
      if (!phoneCheck.valid) {
        phoneInput.classList.add('input-error');
        if (phoneError) {
          phoneError.textContent = phoneCheck.message;
          phoneError.classList.add('visible');
        }
        isValid = false;
      } else {
        phoneInput.classList.remove('input-error');
        if (phoneError) phoneError.classList.remove('visible');
      }

      // 4. Mandatory Preferred Country
      if (!countryInput.value) {
        countryInput.classList.add('input-error');
        if (countryError) countryError.classList.add('visible');
        isValid = false;
      } else {
        countryInput.classList.remove('input-error');
        if (countryError) countryError.classList.remove('visible');
      }

      // 5. Mandatory Intake Year (2027 / 2028)
      if (!intakeInput.value) {
        intakeInput.classList.add('input-error');
        if (intakeError) intakeError.classList.add('visible');
        isValid = false;
      } else {
        intakeInput.classList.remove('input-error');
        if (intakeError) intakeError.classList.remove('visible');
      }

      if (!isValid) return;

      // Submit State
      const submitBtn = document.getElementById('popupSubmitBtn');
      const originalBtnContent = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Connecting...</span> <i class="bi bi-hourglass-split"></i>';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
        timedInquiryForm.reset();
        sessionStorage.setItem('timedInquirySubmitted', 'true');

        if (timedPopupModal) {
          timedPopupModal.classList.remove('active');
          document.body.style.overflow = '';
        }

        // Show Confirmation Toast
        const toastNotice = document.getElementById('toastNotice');
        if (toastNotice) {
          toastNotice.classList.add('show');
          setTimeout(() => {
            toastNotice.classList.remove('show');
          }, 4500);
        }
      }, 900);
    });
  }
});
