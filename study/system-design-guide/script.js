// ===== PARTICLE SYSTEM =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = [
    'rgba(79,70,229,VAL)',
    'rgba(124,58,237,VAL)',
    'rgba(8,145,178,VAL)',
    'rgba(5,150,105,VAL)',
  ];

  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = (Math.random() * 8 + 6).toFixed(1);
    const delay = (Math.random() * 5).toFixed(1);
    const opacity = (Math.random() * 0.3 + 0.1).toFixed(2);
    const color = colors[Math.floor(Math.random() * colors.length)].replace('VAL', opacity);

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      background: ${color};
      --dur: ${dur}s;
      --delay: -${delay}s;
      --opacity: ${opacity};
      box-shadow: 0 0 ${size * 2}px ${color};
    `;
    container.appendChild(p);
  }
}

// ===== SCROLL ANIMATION =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  const animatable = document.querySelectorAll(
    '.principle-card, .component-item, .nosql-card, .protocol-card, ' +
    '.lba-card, .rep-card, .nfr-card, .tf-card, .metric-card, ' +
    '.dns-step, .http-method, .rel-card, .fault-card, .mp-card'
  );

  animatable.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i % 5 * 0.08}s, transform 0.5s ease ${i % 5 * 0.08}s`;
    observer.observe(el);
  });
}

// ===== ACTIVE TOC HIGHLIGHTING =====
function initActiveToc() {
  const sections = document.querySelectorAll('.topic-section[id]');
  const tocLinks = document.querySelectorAll('.toc-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        tocLinks.forEach(link => {
          link.style.borderColor = '';
          link.style.background = '';
        });
        const active = document.querySelector(`.toc-card[href="${id}"]`);
        if (active) {
          active.style.borderColor = 'var(--accent-blue)';
          active.style.background = 'rgba(59,130,246,0.08)';
        }
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== STICKY PROGRESS BAR =====
function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #4f46e5, #7c3aed, #0891b2);
    z-index: 9999;
    transition: width 0.1s ease;
    box-shadow: 0 0 8px rgba(79,70,229,0.4);
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  });
}

// ===== FLOATING BACK TO TOP =====
function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '↑';
  btn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #7c3aed);
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    font-weight: 700;
    box-shadow: 0 4px 16px rgba(79,70,229,0.35);
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(20px)';
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'translateY(-3px)';
    btn.style.boxShadow = '0 8px 24px rgba(79,70,229,0.4)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translateY(0)';
    btn.style.boxShadow = '0 4px 16px rgba(79,70,229,0.35)';
  });
}

// ===== COPY CODE BLOCKS =====
function initCopyCode() {
  document.querySelectorAll('code.log-block, code.hash-example, code.log-example').forEach(block => {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'position: relative;';
    block.parentNode.insertBefore(wrapper, block);
    wrapper.appendChild(block);

    const btn = document.createElement('button');
    btn.textContent = 'Copy';
    btn.style.cssText = `
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: rgba(79,70,229,0.1);
      border: 1px solid rgba(79,70,229,0.25);
      border-radius: 4px;
      color: #4f46e5;
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
      transition: all 0.2s;
    `;
    wrapper.appendChild(btn);

    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(block.textContent.trim()).then(() => {
        btn.textContent = 'Copied!';
        btn.style.background = 'rgba(5,150,105,0.12)';
        btn.style.borderColor = 'rgba(5,150,105,0.3)';
        btn.style.color = '#059669';
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.style.background = 'rgba(79,70,229,0.1)';
          btn.style.borderColor = 'rgba(79,70,229,0.25)';
          btn.style.color = '#4f46e5';
        }, 2000);
      });
    });
  });
}

// ===== TYPING ANIMATION FOR HERO =====
function initHeroAnimation() {
  const subtitle = document.querySelector('.hero-subtitle');
  if (!subtitle) return;
  
  const text = subtitle.textContent;
  subtitle.textContent = '';
  subtitle.style.minHeight = '2rem';
  
  let i = 0;
  const typeInterval = setInterval(() => {
    if (i < text.length) {
      subtitle.textContent += text[i];
      i++;
    } else {
      clearInterval(typeInterval);
    }
  }, 40);
}

// ===== SECTION NUMBER COUNTER =====
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.stat-num');
        nums.forEach(num => {
          const target = num.textContent;
          if (!isNaN(parseInt(target))) {
            const end = parseInt(target);
            let current = 0;
            const step = Math.ceil(end / 30);
            const counter = setInterval(() => {
              current += step;
              if (current >= end) {
                num.textContent = target; // restore original (with + if applicable)
                clearInterval(counter);
              } else {
                num.textContent = current;
              }
            }, 40);
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
}

// ===== TOOLTIP ON HOVER =====
function initTooltips() {
  const tooltipData = {
    '.lru': 'Most commonly used eviction policy. Works great for typical web workloads where recently accessed data is likely to be accessed again soon.',
    '.cap-c .cap-letter': 'Consistency: All nodes see the same data at the same time. Like a shared whiteboard where everyone sees the same thing.',
    '.cap-a .cap-letter': 'Availability: The system always responds. Like a store that always says "yes, open for business" even if the product count is slightly wrong.',
    '.cap-p .cap-letter': 'Partition Tolerance: The system works even if some nodes can\'t talk to each other. Like a distributed team that keeps working even if some members lose internet.',
  };

  Object.entries(tooltipData).forEach(([selector, text]) => {
    document.querySelectorAll(selector).forEach(el => {
      el.title = text;
      el.style.cursor = 'help';
    });
  });
}

// ===== KEYBOARD NAVIGATION =====
function initKeyboardNav() {
  const sections = Array.from(document.querySelectorAll('.topic-section[id]'));
  
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      const currentSection = sections.find(s => {
        const rect = s.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= window.innerHeight / 2;
      });
      const idx = sections.indexOf(currentSection);
      if (idx < sections.length - 1) {
        sections[idx + 1].scrollIntoView({ behavior: 'smooth' });
      }
    }
    if (e.altKey && e.key === 'ArrowUp') {
      e.preventDefault();
      const currentSection = sections.find(s => {
        const rect = s.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= window.innerHeight / 2;
      });
      const idx = sections.indexOf(currentSection);
      if (idx > 0) {
        sections[idx - 1].scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

// ===== INIT ALL =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initScrollAnimations();
  initActiveToc();
  initSmoothScroll();
  initProgressBar();
  initBackToTop();
  initCopyCode();
  initHeroAnimation();
  initCounters();
  initTooltips();
  initKeyboardNav();

  console.log('%c System Design Guide Loaded! ', 
    'background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 8px 16px; border-radius: 8px; font-weight: bold; font-size: 14px;'
  );
  console.log('%c Use Alt+ArrowDown / Alt+ArrowUp to navigate between sections', 
    'color: #4f46e5; font-size: 12px;'
  );
});
