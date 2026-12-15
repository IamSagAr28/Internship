/**
 * MODERN DISTANCE EDUCATION WEBSITE
 * Interactive JavaScript with Scroll Animations, Counter Effects, and Smooth Navigation
 */

// ==================== 
// Scroll Animations
// ==================== 
document.addEventListener('DOMContentLoaded', function () {

  // Header Scroll Effect
  const header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Scroll Top Button
  const scrollTop = document.getElementById('scroll-top');

  if (scrollTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTop.classList.add('active');
      } else {
        scrollTop.classList.remove('active');
      }
    });

    scrollTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==================== 
  // Animate on Scroll
  // ==================== 
  const animateElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const animateObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, delay);
        animateObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(element => {
    animateObserver.observe(element);
  });

  // ==================== 
  // Counter Animation
  // ==================== 
  const counters = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count);
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, 16);

        counterObserver.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });

  // ==================== 
  // Mobile Navigation
  // ==================== 
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.navmenu');

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      this.classList.toggle('bi-list');
      this.classList.toggle('bi-x');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.navmenu a');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          mobileNavToggle.classList.add('bi-list');
          mobileNavToggle.classList.remove('bi-x');
        }
      });
    });
  }

  // ==================== 
  // Smooth Scroll for Anchor Links
  // ==================== 
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Skip if href is just '#'
      if (href === '#') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==================== 
  // Active Navigation Link
  // ==================== 
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 150;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.navmenu a[href="#${sectionId}"]`);

      if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll('.navmenu a').forEach(link => {
          link.classList.remove('active');
        });
        navLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // ==================== 
  // Dropdown Menu Enhancement
  // ==================== 
  const dropdownToggleLinks = document.querySelectorAll('.navmenu .dropdown > a, .navmenu .dropdown-submenu > a');

  dropdownToggleLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        const nextMenu = this.nextElementSibling;
        if (nextMenu && nextMenu.classList.contains('dropdown-menu')) {
          e.preventDefault();
          nextMenu.classList.toggle('show');
          this.parentElement.classList.toggle('active');
        }
      }
    });
  });

  // ==================== 
  // Form Validation
  // ==================== 
  const newsletterForm = document.querySelector('.newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailRegex.test(email)) {
        // Show success message
        showNotification('Thank you for subscribing!', 'success');
        emailInput.value = '';
      } else {
        showNotification('Please enter a valid email address', 'error');
      }
    });
  }

  // ==================== 
  // Notification System
  // ==================== 
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    notification.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      padding: 20px 30px;
      background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #14b8a6)' : 'linear-gradient(135deg, #ef4444, #f97316)'};
      color: white;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      font-weight: 600;
      animation: slideInRight 0.5s ease;
      opacity: 0;
      transform: translateX(100px);
    `;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100px)';
      setTimeout(() => {
        notification.remove();
      }, 500);
    }, 3000);
  }

  // ==================== 
  // Parallax Effect for Hero
  // ==================== 
  const heroShapes = document.querySelectorAll('.hero-shapes .shape');

  window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;

    heroShapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.1;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // ==================== 
  // Dynamic Year in Footer
  // ==================== 
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ==================== 
  // Lazy Loading Images
  // ==================== 
  const images = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => {
    imageObserver.observe(img);
  });

  // ==================== 
  // Preloader (if exists)
  // ==================== 
  const preloader = document.getElementById('preloader');

  if (preloader) {
    window.addEventListener('load', function () {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    });
  }

  // ==================== 
  // Card Tilt Effect (3D)
  // ==================== 
  const cards = document.querySelectorAll('.course-card, .feature-card, .program-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ==================== 
  // Gradient Animation on Hover
  // ==================== 
  const gradientTexts = document.querySelectorAll('.gradient-text');

  gradientTexts.forEach(text => {
    text.addEventListener('mouseenter', function () {
      this.style.backgroundSize = '200% 200%';
      this.style.animation = 'gradientShift 2s ease infinite';
    });
  });

  // ==================== 
  // Typing Effect for Hero
  // ==================== 
  const dynamicText = document.querySelector('.dynamic-text');
  if (dynamicText) {
    const phrases = ['Learn Without Limits', 'Build Your Career', 'Grow Your Skills', 'Transform Your Future'];
    let i = 0;
    let j = 0;
    let currentPhrase = [];
    let isDeleting = false;
    let isPaused = false;

    function loop() {
      isPaused = false;
      dynamicText.innerHTML = currentPhrase.join('');

      if (i < phrases.length) {
        if (!isDeleting && j < phrases[i].length) {
          currentPhrase.push(phrases[i][j]);
          j++;
          dynamicText.innerHTML = currentPhrase.join('');
        }

        if (isDeleting && j > 0) {
          currentPhrase.pop();
          j--;
          dynamicText.innerHTML = currentPhrase.join('');
        }

        if (j == phrases[i].length) {
          isPaused = true;
          isDeleting = true;
        }

        if (isDeleting && j == 0) {
          currentPhrase = [];
          isDeleting = false;
          i++;
          if (i == phrases.length) i = 0;
        }
      }

      const speed = isPaused ? 2000 : (isDeleting ? 50 : 100);
      setTimeout(loop, speed);
    }

    loop();
  }

  // ==================== 
  // Course Search Logic
  // ==================== 
  const searchForm = document.querySelector('.search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = this.querySelector('input');
      const query = input.value.trim().toLowerCase();

      if (!query) return;

      // Define course mappings
      const courses = {
        'ba': 'ba.html',
        'bba': 'bba.html',
        'bca': 'bca.html',
        'bcom': 'bcom.html',
        'b.com': 'bcom.html',
        'bed': 'b-ed.html',
        'b.ed': 'b-ed.html',
        'bsc': 'bsc.html',
        'ma': 'ma.html',
        'mba': 'mba.html',
        'mca': 'mca.html',
        'mcom': 'mcom.html',
        'm.com': 'mcom.html',
        'msc': 'msc.html',
        'mlib': 'mlib.html',
        'msc cs': 'msc-cs.html',
        'msc it': 'msc-it.html',
        'msw': 'msw.html',
        '10th': '10.html',
        '12th': '12.html',
        'ssc': '10.html',
        'hsc': '12.html'
      };

      // Search logic: Exact match first, then partial match
      let targetPage = courses[query];

      if (!targetPage) {
        // Try partial match
        const keys = Object.keys(courses);
        const match = keys.find(key => query.includes(key) || key.includes(query));
        if (match) {
          targetPage = courses[match];
        }
      }

      if (targetPage) {
        window.location.href = targetPage;
      } else {
        // If no match found, redirect to all courses page or show notification
        showNotification(`No direct match for "${query}". Exploring all courses...`, 'info');
        setTimeout(() => {
          window.location.href = 'courses.html';
        }, 1500);
      }
    });
  }

  // ==================== 
  // Console Welcome Message
  // ==================== 
  console.log('%c Welcome to Distance Education Portal! ', 'background: linear-gradient(135deg, #8b5cf6, #3b82f6); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px;');
  console.log('%c Built with modern web technologies ', 'color: #8b5cf6; font-size: 14px;');

});

// ==================== 
// Prevent Default for Empty Links
// ==================== 
document.addEventListener('click', function (e) {
  if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
    e.preventDefault();
  }
});

// ==================== 
// Custom Cursor Effect (Optional)
// ==================== 
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #8b5cf6;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: 0.1s;
    display: none;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', function (e) {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });

  // Expand on hover over interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .btn, input, textarea');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', function () {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.backgroundColor = 'rgba(139, 92, 246, 0.2)';
    });

    el.addEventListener('mouseleave', function () {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.backgroundColor = 'transparent';
    });
  });
}

// Uncomment to enable custom cursor
// initCustomCursor();

// ==================== 
// Tabs Logic
// ==================== 
function openTab(evt, tabName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tab-content");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].classList.remove("active");
  }
  tablinks = document.getElementsByClassName("tab-btn");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }
  document.getElementById(tabName).classList.add("active");
  evt.currentTarget.classList.add("active");
}