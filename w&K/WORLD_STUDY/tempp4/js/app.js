/**
 * ITCertiHelp Application Script
 * Clean, lightweight, professional interactive behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initCertFilters();
  initStatsCounter();
  initModals();
  initConsultationForms();
  initMobileMenu();
});

// Certification catalog data for live search and instant lookup
const CERTIFICATION_DATABASE = [
  {
    id: 'pmp',
    title: 'PMP® – Project Management Professional',
    vendor: 'PMI',
    category: 'management',
    badge: 'assets/images/pmp.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Globally recognized gold-standard for project leadership and agile frameworks.'
  },
  {
    id: 'cisa',
    title: 'CISA® – Certified Information Systems Auditor',
    vendor: 'ISACA',
    category: 'security',
    badge: 'assets/images/cisa.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Premier credential for IS audit control, assurance, and cyber vulnerability assessment.'
  },
  {
    id: 'cism',
    title: 'CISM® – Certified Information Security Manager',
    vendor: 'ISACA',
    category: 'security',
    badge: 'assets/images/cism.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Targeted for enterprise security governance, risk response, and program management.'
  },
  {
    id: 'aws-architect',
    title: 'AWS Certified Solutions Architect – Associate',
    vendor: 'Amazon Web Services',
    category: 'cloud',
    badge: 'assets/images/aws.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Design resilient, high-performing, secure cloud architectures on AWS.'
  },
  {
    id: 'azure-admin',
    title: 'Microsoft Certified: Azure Administrator Associate (AZ-104)',
    vendor: 'Microsoft',
    category: 'cloud',
    badge: 'assets/images/azure.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Implement, manage, and monitor identity, governance, storage, and virtual networks.'
  },
  {
    id: 'cbap',
    title: 'CBAP® – Certified Business Analysis Professional',
    vendor: 'IIBA',
    category: 'management',
    badge: 'assets/images/cbap.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Elite credential for senior business analysis leaders guiding business transformation.'
  },
  {
    id: 'security-plus',
    title: 'CompTIA Security+ (SY0-701)',
    vendor: 'CompTIA',
    category: 'security',
    badge: 'assets/images/securityplus.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Foundational baseline for cybersecurity professionals and DoD 8570 compliance.'
  },
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA 200-301)',
    vendor: 'Cisco',
    category: 'networking',
    badge: 'assets/images/ccna.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Master IP connectivity, network fundamentals, security services, and automation.'
  },
  {
    id: 'ccnp',
    title: 'Cisco CCNP Enterprise (350-401 ENCOR)',
    vendor: 'Cisco',
    category: 'networking',
    badge: 'assets/images/ccnp.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Advanced enterprise core networking technologies, routing, dual stack, and virtualization.'
  },
  {
    id: 'itil',
    title: 'ITIL® 4 Foundation',
    vendor: 'AXELOS / ITIL',
    category: 'governance',
    badge: 'assets/images/itil_cert.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Service value system, continuous improvement, and agile IT service management.'
  },
  {
    id: 'prince2',
    title: 'PRINCE2® Practitioner',
    vendor: 'AXELOS',
    category: 'management',
    badge: 'assets/images/prince2.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Structured process-based project management method trusted worldwide.'
  },
  {
    id: 'ceh',
    title: 'CEH – Certified Ethical Hacker (v12)',
    vendor: 'EC-Council',
    category: 'security',
    badge: 'assets/images/ceh.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Master tactical red-team penetration testing and ethical hacking tools.'
  },
  {
    id: 'servicenow-admin',
    title: 'ServiceNow Certified System Administrator (CSA)',
    vendor: 'ServiceNow',
    category: 'cloud',
    badge: 'assets/images/servicenow_admin.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Manage, configure, and automate workflows, UI policies, and users across ServiceNow.'
  },
  {
    id: 'salesforce-admin',
    title: 'Salesforce Certified Administrator',
    vendor: 'Salesforce',
    category: 'cloud',
    badge: 'assets/images/salesforce_admin.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Master Salesforce data models, security access, Flow automations, and Lightning reports.'
  },
  {
    id: 'grc-certified',
    title: 'GRC – Governance, Risk and Compliance Professional',
    vendor: 'Governance & Risk',
    category: 'governance',
    badge: 'assets/images/grc.webp',
    passRate: '100% Guaranteed',
    payAfterPass: true,
    desc: 'Enterprise risk frameworks, compliance auditing, policy governance, and internal controls.'
  }
];

/* --- Live Search Component --- */
function initSearch() {
  const searchInput = document.getElementById('heroSearchInput');
  const searchDropdown = document.getElementById('searchResultsDropdown');
  const searchBtn = document.getElementById('heroSearchBtn');

  if (!searchInput || !searchDropdown) return;

  function renderResults(query) {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) {
      searchDropdown.classList.remove('active');
      searchDropdown.innerHTML = '';
      return;
    }

    const matches = CERTIFICATION_DATABASE.filter(item => 
      item.title.toLowerCase().includes(cleanQuery) ||
      item.vendor.toLowerCase().includes(cleanQuery) ||
      item.category.toLowerCase().includes(cleanQuery) ||
      item.desc.toLowerCase().includes(cleanQuery)
    );

    if (matches.length === 0) {
      searchDropdown.innerHTML = `
        <div style="padding: 1rem; text-align: center; color: #64748b; font-size: 0.875rem;">
          No exact match found for "<strong>${escapeHtml(query)}</strong>".<br>
          <a href="#contact" onclick="openAdvisorModal('General Exam Inquiry')" style="color: #2563eb; font-weight: 600; text-decoration: underline; margin-top: 0.5rem; display: inline-block;">
            Contact an Advisor for Custom Assistance →
          </a>
        </div>
      `;
      searchDropdown.classList.add('active');
      return;
    }

    searchDropdown.innerHTML = matches.map(cert => `
      <div class="search-result-item" onclick="openAdvisorModal('${escapeHtml(cert.title)}')">
        <div class="search-result-info">
          <img src="${cert.badge}" alt="${escapeHtml(cert.title)}" class="search-result-badge" onerror="this.src='assets/images/logo.png'">
          <div>
            <div class="search-result-title">${escapeHtml(cert.title)}</div>
            <div class="search-result-meta">${escapeHtml(cert.vendor)} • <span style="color:#059669; font-weight: 600;">100% Pass Guarantee</span></div>
          </div>
        </div>
        <div class="search-result-cta">Get Assistance →</div>
      </div>
    `).join('');

    searchDropdown.classList.add('active');
  }

  searchInput.addEventListener('input', (e) => {
    renderResults(e.target.value);
  });

  searchInput.addEventListener('focus', (e) => {
    if (e.target.value.trim()) {
      renderResults(e.target.value);
    }
  });

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      if (searchInput.value.trim()) {
        renderResults(searchInput.value);
      } else {
        const certsSection = document.getElementById('certifications');
        if (certsSection) {
          certsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.hero-search-wrapper')) {
      searchDropdown.classList.remove('active');
    }
  });
}

/* --- Certification Filter Tabs --- */
function initCertFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      certCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --- Stats Counter Animation --- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let started = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'), 10);
          const suffix = stat.getAttribute('data-suffix') || '';
          animateNumber(stat, target, suffix, 1800);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

function animateNumber(element, target, suffix, duration) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutQuad
    const easeProgress = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(easeProgress * (target - start) + start);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(update);
}

/* --- Advisor Modal & Triggers --- */
function initModals() {
  const modal = document.getElementById('advisorModal');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
      }
    });
  }
}

function openAdvisorModal(certName = '') {
  const modal = document.getElementById('advisorModal');
  const certSelect = document.getElementById('modalCertSelect');

  if (certSelect && certName) {
    let matched = false;
    for (let opt of certSelect.options) {
      if (opt.text.toLowerCase().includes(certName.toLowerCase()) || certName.toLowerCase().includes(opt.value.toLowerCase())) {
        certSelect.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched && certName) {
      // Set to custom/other or create temporary
      certSelect.value = 'other';
    }
  }

  if (modal) {
    modal.classList.add('active');
  }
}

/* --- Form Submit Handlers with Instant Feedback --- */
function initConsultationForms() {
  const heroForm = document.getElementById('heroAdvisorForm');
  const modalForm = document.getElementById('modalAdvisorForm');
  const contactForm = document.getElementById('mainContactForm');

  [heroForm, modalForm, contactForm].forEach(form => {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg style="animation: spin 1s linear infinite; width: 18px; height: 18px; vertical-align: middle; margin-right: 6px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
        </svg> Submitting...
      `;

      setTimeout(() => {
        form.innerHTML = `
          <div style="text-align: center; padding: 2rem 1rem;">
            <div style="width: 56px; height: 56px; background: #ecfdf5; color: #059669; border-radius: 0; display: inline-flex; align-items: center; justify-content: center; font-size: 1.75rem; margin-bottom: 1rem; border: 1px solid #a7f3d0;">
              ✓
            </div>
            <h4 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem;">Request Received!</h4>
            <p style="font-size: 0.9rem; color: #475569; margin-bottom: 1.25rem;">
              A senior certification advisor will contact you within <strong>15 minutes</strong> via WhatsApp / Email with your customized roadmap and 100% Pass details.
            </p>
            <a href="https://wa.me/919831705213?text=Hello%20ITCertiHelp%2C%20I%20just%20submitted%20a%20request%20for%20exam%20assistance." target="_blank" class="btn-primary btn-success" style="display: inline-flex; text-decoration: none;">
              Chat on WhatsApp Directly →
            </a>
          </div>
        `;
      }, 900);
    });
  });
}

/* --- Mobile Menu & Responsive Navigation --- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.nav-dropdown-toggle');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
    });

    // Close when clicking any nav link
    navMenu.querySelectorAll('.nav-link:not(.nav-dropdown-toggle), .dropdown-item').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (dropdown) dropdown.classList.remove('open');
      });
    });

    // Toggle dropdown on mobile
    if (dropdownToggle && dropdown) {
      dropdownToggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 1080) {
          e.preventDefault();
          dropdown.classList.toggle('open');
        }
      });
    }

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        navMenu.classList.remove('active');
        if (dropdown) dropdown.classList.remove('open');
      }
    });
  }
}

// Utility for escaping HTML
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
}
