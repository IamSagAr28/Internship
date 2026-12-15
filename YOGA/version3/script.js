/* ── script.js — The Kaur's Yoga (Luxury Warm Redesign) ─────────────────────────── */

(function () {
  'use strict';

  /* ── 1. Nav scroll behavior ──────────────────────────────────── */
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }, { passive: true });

  /* ── 2. Mobile burger menu ───────────────────────────────────── */
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 3. Ambient 432Hz Soundscape (Web Audio API) ──────────────── */
  const soundToggle = document.getElementById('sound-toggle');
  let audioCtx = null;
  let osc1 = null, osc2 = null, gainNode = null;
  let isPlayingSound = false;

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      if (!isPlayingSound) {
        // Start relaxing ambient sound bath synthesis
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (!audioCtx) audioCtx = new AudioContext();
          if (audioCtx.state === 'suspended') audioCtx.resume();

          osc1 = audioCtx.createOscillator();
          osc2 = audioCtx.createOscillator();
          gainNode = audioCtx.createGain();

          // 432Hz sacred harmonic frequency & warm fifth (108Hz base harmonic)
          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(108, audioCtx.currentTime); // Base warmth

          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(216, audioCtx.currentTime); // Warm harmonic octave

          // Subtle LFO modulation for breathing feel
          const lfo = audioCtx.createOscillator();
          const lfoGain = audioCtx.createGain();
          lfo.frequency.setValueAtTime(0.1, audioCtx.currentTime); // 10s breathe cycle
          lfoGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
          lfo.connect(lfoGain);

          gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 3); // Smooth 3s fade in

          lfoGain.connect(gainNode.gain);

          osc1.connect(gainNode);
          osc2.connect(gainNode);
          gainNode.connect(audioCtx.destination);

          osc1.start();
          osc2.start();
          lfo.start();

          isPlayingSound = true;
          soundToggle.innerHTML = '<span class="sound-icon">🔊</span> Playing 432Hz';
          soundToggle.style.background = 'var(--color-terracotta)';
          soundToggle.style.color = 'var(--color-cream)';
        } catch (e) {
          console.warn('Web Audio API not fully supported', e);
        }
      } else {
        // Stop audio with smooth fade out
        if (gainNode && audioCtx) {
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);
          setTimeout(() => {
            if (osc1) { osc1.stop(); osc1.disconnect(); }
            if (osc2) { osc2.stop(); osc2.disconnect(); }
          }, 1500);
        }
        isPlayingSound = false;
        soundToggle.innerHTML = '<span class="sound-icon">🔉</span> Ambient Audio';
        soundToggle.style.background = '';
        soundToggle.style.color = '';
      }
    });
  }

  /* ── 4. Scroll-reveal Observer ──────────────────────────────── */
  const revealTargets = [
    '.about__grid',
    '.about__stats',
    '.class-card',
    '.philosophy__left',
    '.philosophy__right',
    '.studio__feature-img',
    '.studio__feature-list',
    '.schedule__row',
    '.quiz__card',
    '.testimonial-card',
    '.contact__left',
    '.contact__right',
    '.philosophy__pillar',
    '.studio__feature',
  ];

  const allRevealEls = [];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      allRevealEls.push(el);
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = [...allRevealEls].filter(
          el => el.parentElement === entry.target.parentElement
        );
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Math.max(0, idx * 80));
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -48px 0px',
  });

  allRevealEls.forEach(el => revealObserver.observe(el));

  /* ── 5. Class Category Filtering ───────────────────────────── */
  const filterBtns = document.querySelectorAll('#classes-filter .filter-btn');
  const classCards = document.querySelectorAll('.class-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-filter');
      classCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  /* ── 6. Schedule Filter Controls ────────────────────────────── */
  const schBtns = document.querySelectorAll('#schedule-filters .sch-filter-btn');
  const scheduleRows = document.querySelectorAll('.schedule__row');

  schBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      schBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-time');
      scheduleRows.forEach(row => {
        const period = row.getAttribute('data-period') || '';
        if (filter === 'all') {
          row.style.display = 'table-row';
        } else if (filter === 'morning' && period.includes('morning')) {
          row.style.display = 'table-row';
        } else if (filter === 'evening' && period.includes('evening')) {
          row.style.display = 'table-row';
        } else if (filter === 'weekend' && period.includes('weekend')) {
          row.style.display = 'table-row';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  /* ── 7. Interactive Routine Finder Quiz ─────────────────────── */
  const step1 = document.getElementById('quiz-step-1');
  const step2 = document.getElementById('quiz-step-2');
  const quizResult = document.getElementById('quiz-result');
  const recTitle = document.getElementById('quiz-rec-title');
  const recDesc = document.getElementById('quiz-rec-desc');
  const resetBtn = document.getElementById('quiz-reset-btn');

  let quizState = { goal: null, level: null };

  const classRecommendations = {
    energy: {
      title: 'Flow & Fire (Vinyasa)',
      desc: 'A dynamic, breath-synchronized sequence designed to build heat, cardiovascular strength, and mental stamina.',
    },
    calm: {
      title: 'Stillness & Depth (Yin)',
      desc: 'Long-held meditative postures targeting fascia and deep connective tissue to release stress and induce profound stillness.',
    },
    spiritual: {
      title: 'Kundalini Rising',
      desc: 'Activate your dormant life-force energy with ancient kriyas, pranayama breathwork, and sacred chant meditation.',
    },
    community: {
      title: 'Collective Breath & Sound Bath',
      desc: 'Amplified group energy combined with crystal singing bowl soundscapes for community connection and shared healing.',
    },
  };

  if (step1 && step2) {
    step1.querySelectorAll('.quiz__opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        quizState.goal = btn.getAttribute('data-goal');
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
      });
    });

    step2.querySelectorAll('.quiz__opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        quizState.level = btn.getAttribute('data-level');
        step2.classList.add('hidden');
        quizResult.classList.remove('hidden');

        const rec = classRecommendations[quizState.goal] || classRecommendations.energy;
        if (recTitle) recTitle.textContent = rec.title;
        if (recDesc) recDesc.textContent = rec.desc;
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        quizState = { goal: null, level: null };
        quizResult.classList.add('hidden');
        step2.classList.add('hidden');
        step1.classList.remove('hidden');
      });
    }
  }

  /* ── 8. Class Quick View Modal ──────────────────────────────── */
  const modal = document.getElementById('class-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalTag = document.getElementById('modal-tag');
  const modalDuration = document.getElementById('modal-duration');
  const modalDesc = document.getElementById('modal-desc');

  const classData = {
    kundalini: {
      title: 'Kundalini Rising',
      tag: 'Kundalini',
      duration: '60 — 90 min • All Levels',
      desc: 'Activate the dormant energy at the base of your spine. Sacred kriyas, powerful pranayama breathwork, and sound meditation combined for a complete energetic transformation.',
      b1: '✨ Clears physical & subtle energetic blockages',
      b2: '🧘 Deepens lung capacity and vital prana flow',
      b3: '🔥 Awakens mental clarity & emotional endurance',
    },
    vinyasa: {
      title: 'Flow & Fire',
      tag: 'Vinyasa',
      duration: '60 min • Intermediate',
      desc: 'A dynamic, fluid flow linking movement with breath. Intelligent anatomical sequencing that challenges balance, core stability, and upper body strength.',
      b1: '🔥 Builds internal heat & cardiovascular stamina',
      b2: '💪 Strengthens core, spinal alignment & posture',
      b3: '🌊 Creates seamless mental focus and state of flow',
    },
    yin: {
      title: 'Stillness & Depth',
      tag: 'Yin',
      duration: '75 min • Restorative',
      desc: 'A gentle, deeply contemplative practice holding postures for 3–5 minutes to release joint tension, stretch connective fascia, and calm the nervous system.',
      b1: '🌙 Calms parasympathetic nervous system',
      b2: '🌿 Improves flexibility & joint mobility',
      b3: '🧘 Teaches deep patience and inner self-holding',
    },
    group: {
      title: 'Collective Breath',
      tag: 'Community',
      duration: '90 min • All Levels',
      desc: 'Our flagship Saturday session bringing together students across all practices. Shared intention, acoustic sound immersion, and high-vibrational collective energy.',
      b1: '👥 Fosters authentic community & upliftment',
      b2: '🎵 Includes 30-minute crystal singing bowl sound bath',
      b3: '✨ Open to all ages and experience levels',
    },
  };

  document.querySelectorAll('.class-card__quick-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const clsKey = btn.getAttribute('data-class');
      const data = classData[clsKey];
      if (data && modal) {
        modalTitle.textContent = data.title;
        modalTag.textContent = data.tag;
        modalDuration.textContent = data.duration;
        modalDesc.textContent = data.desc;

        document.getElementById('mb-1').textContent = data.b1;
        document.getElementById('mb-2').textContent = data.b2;
        document.getElementById('mb-3').textContent = data.b3;

        modal.classList.remove('hidden');
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }

  /* ── 9. Stats counter animation ──────────────────────────────── */
  const statNums = document.querySelectorAll('.about__stat-num, .hero__stat-num');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.textContent.replace(/[^0-9]/g, '');
        const suffix = el.textContent.replace(/[0-9]/g, '');
        const target = parseInt(raw, 10);
        if (!target) return;

        let current = 0;
        const duration = 1200;
        const step = target / (duration / 16);
        const ticker = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current).toLocaleString() + suffix;
          if (current >= target) clearInterval(ticker);
        }, 16);

        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsObserver.observe(el));

  /* ── 10. Contact form handling ─────────────────────────────── */
  const form = document.getElementById('booking-form');
  const submitBtn = document.getElementById('form-submit');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const cls = document.getElementById('form-class').value;

      if (!name || !email || !cls) {
        [
          { el: document.getElementById('form-name'), val: name },
          { el: document.getElementById('form-email'), val: email },
          { el: document.getElementById('form-class'), val: cls },
        ].forEach(({ el, val }) => {
          if (!val && el) {
            el.style.borderColor = 'var(--color-terracotta-bright)';
            el.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
              el.style.animation = '';
              el.style.borderColor = '';
            }, 800);
          }
        });
        return;
      }

      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '✨ Booking Confirmed! We will contact you.';
      submitBtn.style.background = 'var(--color-terracotta)';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        form.reset();
      }, 4000);
    });
  }

  /* ── 11. Cursor dot accent (desktop only) ─────────────────────── */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position: fixed;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-terracotta);
      box-shadow: 0 0 12px var(--color-terracotta-bright);
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.15s ease, opacity 0.3s;
      transform: translate(-50%, -50%);
      top: 0;
      left: 0;
      opacity: 0;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.style.opacity = '1';
    });

    document.querySelectorAll('a, button, .class-card, .testimonial-card, .quiz__opt-btn').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2.8)';
        cursor.style.opacity = '0.6';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.opacity = '1';
      });
    });
  }

  /* Keyframe for shake */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);

})();
