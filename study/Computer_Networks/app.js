// ===================================================
// Computer Networks Mastery — Main Application
// SPA Router, State, Visualizations, Features
// ===================================================

// ─── App State ───
const App = {
  currentPage: 'home',
  theme: localStorage.getItem('cn-theme') || 'light',
  progress: JSON.parse(localStorage.getItem('cn-progress') || '{}'),
  quizState: {},
  flashcardState: { index: 0, flipped: false, shuffled: [] },
  interviewFilter: { topic: 'all', difficulty: 'all' },
  searchIndex: [],

  saveProgress() {
    localStorage.setItem('cn-progress', JSON.stringify(this.progress));
  },

  setModuleProgress(moduleId, status) {
    this.progress[moduleId] = status;
    this.saveProgress();
    this.updateSidebarProgress();
    this.updateDashboard();
    showToast(`Module marked as ${status}!`);
  },

  getOverallProgress() {
    const total = CN_DATA.MODULES.length;
    const confident = Object.values(this.progress).filter(v => v === 'confident').length;
    const studying = Object.values(this.progress).filter(v => v === 'studying').length;
    return { total, confident, studying, pct: Math.round((confident / total) * 100) };
  },

  updateSidebarProgress() {
    const stats = this.getOverallProgress();
    const bar = document.querySelector('.sidebar-progress-bar');
    const label = document.querySelector('.sidebar-progress-pct');
    if (bar) bar.style.width = stats.pct + '%';
    if (label) label.textContent = stats.pct + '% complete';

    // Update badges
    document.querySelectorAll('.sidebar-item[data-module]').forEach(item => {
      const moduleId = item.dataset.module;
      const badge = item.querySelector('.progress-badge');
      if (badge) {
        badge.className = 'progress-badge ' + (this.progress[moduleId] || '');
      }
    });
  },

  updateDashboard() {
    // Update progress bars on dashboard cards
    document.querySelectorAll('.dash-card[data-module]').forEach(card => {
      const mId = card.dataset.module;
      const fill = card.querySelector('.module-progress-fill');
      if (fill) {
        const status = this.progress[mId];
        fill.style.width = status === 'confident' ? '100%' : status === 'studying' ? '50%' : '0%';
      }
    });
  }
};

// ─── Toast Notification ───
function showToast(msg, duration = 2500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ─── Theme ───
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  App.theme = theme;
  localStorage.setItem('cn-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
}

// ─── Search Index ───
function buildSearchIndex() {
  App.searchIndex = [];
  // Modules
  CN_DATA.MODULES.forEach(m => {
    App.searchIndex.push({ type: 'module', title: m.title, desc: m.short, route: 'module/' + m.id, icon: m.icon });
  });
  // Glossary terms
  CN_DATA.GLOSSARY.forEach(g => {
    App.searchIndex.push({ type: 'glossary', title: g.term, desc: g.def.substring(0, 80) + '...', route: 'glossary', icon: '📖' });
  });
  // Interview questions
  CN_DATA.INTERVIEW_QUESTIONS.slice(0, 20).forEach(q => {
    App.searchIndex.push({ type: 'interview', title: q.q.substring(0, 60) + '...', desc: 'Interview — ' + q.topic, route: 'interview', icon: '🎯' });
  });
}

function doSearch(query) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return App.searchIndex.filter(item =>
    item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
  ).slice(0, 8);
}

// ─── Router ───
function navigate(route) {
  App.currentPage = route;
  window.location.hash = route;
  renderPage(route);

  // Update sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.route === route);
  });
}

function renderPage(route) {
  const content = document.getElementById('content');
  content.innerHTML = '';
  content.className = 'page';

  if (route === 'home' || route === '') {
    renderHome(content);
  } else if (route === 'interview') {
    renderInterviewMode(content);
  } else if (route === 'flashcards') {
    renderFlashcards(content);
  } else if (route === 'glossary') {
    renderGlossary(content);
  } else if (route === 'quiz') {
    renderQuizAll(content);
  } else if (route === 'cheatsheet') {
    renderCheatSheet(content);
  } else if (route === 'scenarios') {
    renderScenarios(content);
  } else if (route.startsWith('module/')) {
    const moduleId = route.split('/')[1];
    renderModule(content, moduleId);
  } else {
    renderHome(content);
  }
}

// ─── HOME DASHBOARD ───
function renderHome(container) {
  const stats = App.getOverallProgress();
  const lastVisited = localStorage.getItem('cn-last-module') || CN_DATA.MODULES[0].id;

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">🌐 Computer Networks Mastery</div>
      <h1 class="module-title">Interview Prep Dashboard</h1>
      <p class="module-subtitle">Master computer networks end-to-end. Track your progress, test yourself, and walk into your interview confident.</p>
    </div>

    <div class="hero-stats">
      <div class="stat-card">
        <div class="stat-num">${stats.confident}</div>
        <div class="stat-label">Modules Confident</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${stats.studying}</div>
        <div class="stat-label">Currently Studying</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${stats.pct}%</div>
        <div class="stat-label">Overall Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${CN_DATA.INTERVIEW_QUESTIONS.length}</div>
        <div class="stat-label">Interview Questions</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${CN_DATA.FLASHCARDS.length}</div>
        <div class="stat-label">Flashcards</div>
      </div>
    </div>

    <h3 style="margin-top: 0;">⚡ Quick Access</h3>
    <div class="dashboard-grid" style="grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); margin-bottom: 32px;">
      <div class="dash-card" onclick="navigate('module/${lastVisited}')">
        <div class="dash-card-icon">▶️</div>
        <div class="dash-card-title">Continue Learning</div>
        <p class="dash-card-sub">Pick up where you left off</p>
      </div>
      <div class="dash-card" onclick="navigate('interview')">
        <div class="dash-card-icon">🎯</div>
        <div class="dash-card-title">Interview Mode</div>
        <p class="dash-card-sub">${CN_DATA.INTERVIEW_QUESTIONS.length} real questions with model answers</p>
      </div>
      <div class="dash-card" onclick="navigate('flashcards')">
        <div class="dash-card-icon">🃏</div>
        <div class="dash-card-title">Flashcard Drill</div>
        <p class="dash-card-sub">${CN_DATA.FLASHCARDS.length} terms, keyboard-navigable</p>
      </div>
      <div class="dash-card" onclick="navigate('quiz')">
        <div class="dash-card-icon">📝</div>
        <div class="dash-card-title">Full Quiz</div>
        <p class="dash-card-sub">Test yourself across all topics</p>
      </div>
      <div class="dash-card" onclick="navigate('scenarios')">
        <div class="dash-card-icon">🔧</div>
        <div class="dash-card-title">Whiteboard Scenarios</div>
        <p class="dash-card-sub">Multi-part debugging challenges</p>
      </div>
      <div class="dash-card" onclick="navigate('cheatsheet')">
        <div class="dash-card-icon">📋</div>
        <div class="dash-card-title">Cheat Sheet</div>
        <p class="dash-card-sub">Last-hour quick revision</p>
      </div>
      <div class="dash-card" onclick="navigate('glossary')">
        <div class="dash-card-icon">📖</div>
        <div class="dash-card-title">Glossary</div>
        <p class="dash-card-sub">Search every networking term</p>
      </div>
    </div>

    <h3>📚 Learning Modules</h3>
    <div class="dashboard-grid">
      ${CN_DATA.MODULES.map(m => {
        const status = App.progress[m.id] || 'not-started';
        const pct = status === 'confident' ? 100 : status === 'studying' ? 50 : 0;
        const statusLabel = status === 'confident' ? '✅ Confident' : status === 'studying' ? '📖 Studying' : 'Not Started';
        return `
        <div class="dash-card" data-module="${m.id}" onclick="navigate('module/${m.id}')">
          <div class="dash-card-icon">${m.icon}</div>
          <div class="dash-card-title">${m.title}</div>
          <p class="dash-card-sub" style="margin-bottom: 4px;">${statusLabel}</p>
          <div class="module-progress-bar">
            <div class="module-progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>`;
      }).join('')}
    </div>
  `;
}

// ─── MODULE RENDERING ───
function renderModule(container, moduleId) {
  localStorage.setItem('cn-last-module', moduleId);
  const module = CN_DATA.MODULES.find(m => m.id === moduleId);
  if (!module) { container.innerHTML = '<p>Module not found</p>'; return; }

  const status = App.progress[moduleId] || 'not-started';
  const content = getModuleContent(moduleId);

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">${module.icon} Module</div>
      <h1 class="module-title">${module.title}</h1>
    </div>

    <div class="progress-selector">
      <span style="font-size: 0.85rem; color: var(--text-muted); align-self: center;">Your status:</span>
      <button class="progress-pill not-started ${status === 'not-started' ? 'not-started' : ''}" onclick="App.setModuleProgress('${moduleId}', 'not-started')">📌 Not Started</button>
      <button class="progress-pill studying ${status === 'studying' ? 'studying' : ''}" onclick="App.setModuleProgress('${moduleId}', 'studying')">📖 Studying</button>
      <button class="progress-pill confident ${status === 'confident' ? 'confident' : ''}" onclick="App.setModuleProgress('${moduleId}', 'confident')">✅ Confident</button>
    </div>

    ${content}

    ${renderModuleQuiz(moduleId)}

    <div class="section-divider"></div>
    <div style="display: flex; gap: 12px; justify-content: space-between; flex-wrap: wrap; margin-top: 24px;">
      ${getPrevModule(moduleId) ? `<button class="btn btn-secondary" onclick="navigate('module/${getPrevModule(moduleId)}')">← Previous</button>` : '<span></span>'}
      <button class="btn btn-primary" onclick="App.setModuleProgress('${moduleId}', 'confident'); navigate('${getNextModule(moduleId) ? 'module/' + getNextModule(moduleId) : 'home'}')">
        Mark Confident & Continue →
      </button>
    </div>
  `;

  // Initialize any visualizations
  setTimeout(() => initModuleViz(moduleId), 100);
}

function getPrevModule(moduleId) {
  const idx = CN_DATA.MODULES.findIndex(m => m.id === moduleId);
  return idx > 0 ? CN_DATA.MODULES[idx - 1].id : null;
}

function getNextModule(moduleId) {
  const idx = CN_DATA.MODULES.findIndex(m => m.id === moduleId);
  return idx < CN_DATA.MODULES.length - 1 ? CN_DATA.MODULES[idx + 1].id : null;
}

function renderModuleQuiz(moduleId) {
  const questions = CN_DATA.QUIZ_DATA[moduleId];
  if (!questions || questions.length === 0) return '';

  return `
    <div class="section-divider"></div>
    <h2>🧪 Mini Quiz</h2>
    <p>Test your understanding of this module before moving on.</p>
    <div class="quiz-container" id="quiz-${moduleId}">
      ${questions.map((q, i) => `
        <div class="quiz-question" id="qq-${moduleId}-${i}">
          <div class="quiz-q-num">Question ${i + 1} of ${questions.length}</div>
          <div class="quiz-q-text">${q.q}</div>
          <div class="quiz-options">
            ${q.options.map((opt, j) => `
              <button class="quiz-option" onclick="answerQuiz('${moduleId}', ${i}, ${j})" id="opt-${moduleId}-${i}-${j}">
                <span class="opt-letter">${'ABCD'[j]}</span>
                ${opt}
              </button>
            `).join('')}
          </div>
          <div class="quiz-explanation" id="exp-${moduleId}-${i}">${q.explanation}</div>
        </div>
      `).join('')}
      <div id="quiz-score-${moduleId}" class="quiz-score" style="display:none;"></div>
    </div>
  `;
}

function answerQuiz(moduleId, qIdx, selectedIdx) {
  const questions = CN_DATA.QUIZ_DATA[moduleId];
  if (!questions) return;
  const q = questions[qIdx];

  // Disable all buttons for this question
  document.querySelectorAll(`#opt-${moduleId}-${qIdx}-0, #opt-${moduleId}-${qIdx}-1, #opt-${moduleId}-${qIdx}-2, #opt-${moduleId}-${qIdx}-3`).forEach(btn => {
    btn.disabled = true;
  });

  // Mark correct / incorrect
  const correctBtn = document.getElementById(`opt-${moduleId}-${qIdx}-${q.correct}`);
  const selectedBtn = document.getElementById(`opt-${moduleId}-${qIdx}-${selectedIdx}`);
  if (correctBtn) correctBtn.classList.add('correct');
  if (selectedIdx !== q.correct && selectedBtn) selectedBtn.classList.add('incorrect');

  // Show explanation
  const exp = document.getElementById(`exp-${moduleId}-${qIdx}`);
  if (exp) exp.classList.add('visible');

  // Track score
  if (!App.quizState[moduleId]) App.quizState[moduleId] = { answers: {}, score: 0 };
  if (!App.quizState[moduleId].answers[qIdx]) {
    App.quizState[moduleId].answers[qIdx] = selectedIdx === q.correct;
    if (selectedIdx === q.correct) App.quizState[moduleId].score++;
  }

  // Check if all answered
  if (Object.keys(App.quizState[moduleId].answers).length === questions.length) {
    const score = App.quizState[moduleId].score;
    const scoreEl = document.getElementById(`quiz-score-${moduleId}`);
    if (scoreEl) {
      scoreEl.style.display = 'block';
      const pct = Math.round((score / questions.length) * 100);
      const emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📖';
      scoreEl.innerHTML = `${emoji} Score: ${score}/${questions.length} (${pct}%) — ${pct >= 80 ? 'Great job! Mark this module confident.' : 'Review the explanations above and try again.'}`;
    }
  }
}

// ─── INTERVIEW MODE ───
function renderInterviewMode(container) {
  const topics = ['all', ...new Set(CN_DATA.INTERVIEW_QUESTIONS.map(q => q.topic))];

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">🎯 Interview Mode</div>
      <h1 class="module-title">Interview Question Bank</h1>
      <p class="module-subtitle">${CN_DATA.INTERVIEW_QUESTIONS.length} real questions with model answers and "what the interviewer is really testing" notes.</p>
    </div>

    <div class="iq-filters" id="iq-filters">
      <span style="font-size: 0.8rem; color: var(--text-muted); align-self: center;">Topic:</span>
      ${topics.map(t => `<button class="filter-chip ${t === 'all' ? 'active' : ''}" onclick="filterIQ('topic', '${t}', this)">${t === 'all' ? 'All Topics' : t}</button>`).join('')}
    </div>
    <div class="iq-filters" style="margin-top: 0;">
      <span style="font-size: 0.8rem; color: var(--text-muted); align-self: center;">Level:</span>
      <button class="filter-chip active" onclick="filterIQ('difficulty', 'all', this)">All Levels</button>
      <button class="filter-chip easy" onclick="filterIQ('difficulty', 'easy', this)">🟢 Easy</button>
      <button class="filter-chip medium" onclick="filterIQ('difficulty', 'medium', this)">🟡 Medium</button>
      <button class="filter-chip hard" onclick="filterIQ('difficulty', 'hard', this)">🔴 Hard</button>
    </div>

    <div id="iq-list">
      ${renderIQList(CN_DATA.INTERVIEW_QUESTIONS)}
    </div>
  `;
}

function renderIQList(questions) {
  return questions.map((q, i) => `
    <div class="iq-card" data-topic="${q.topic}" data-difficulty="${q.difficulty}" id="iq-${i}">
      <div class="iq-header" onclick="toggleIQ(${i})">
        <span class="iq-difficulty ${q.difficulty}">${q.difficulty}</span>
        <span class="iq-question">${q.q}</span>
        <span class="iq-chevron">▼</span>
      </div>
      <div class="iq-body">
        <div class="iq-answer">${q.a.replace(/\n/g, '<br>')}</div>
        <div class="iq-testing"><strong>🔍 What's being tested:</strong> ${q.testing}</div>
      </div>
    </div>
  `).join('');
}

function toggleIQ(idx) {
  const card = document.getElementById(`iq-${idx}`);
  if (card) card.classList.toggle('open');
}

function filterIQ(type, value, btn) {
  App.interviewFilter[type] = value;

  // Update button states for this filter group
  const parentGroup = btn.closest('.iq-filters');
  parentGroup.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const filtered = CN_DATA.INTERVIEW_QUESTIONS.filter(q => {
    const topicOk = App.interviewFilter.topic === 'all' || q.topic === App.interviewFilter.topic;
    const diffOk = App.interviewFilter.difficulty === 'all' || q.difficulty === App.interviewFilter.difficulty;
    return topicOk && diffOk;
  });

  document.getElementById('iq-list').innerHTML = renderIQList(filtered);
}

// ─── FLASHCARDS ───
function renderFlashcards(container) {
  const cards = CN_DATA.FLASHCARDS;
  App.flashcardState.index = 0;
  App.flashcardState.flipped = false;
  App.flashcardState.shuffled = [...cards];

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">🃏 Flashcard Mode</div>
      <h1 class="module-title">Flashcard Drill</h1>
      <p class="module-subtitle">Space to flip. Arrow keys to navigate. Shuffle for random order.</p>
    </div>

    <div class="card" style="max-width: 700px; margin: 0 auto;">
      <div class="fc-counter" id="fc-counter">Card 1 of ${cards.length}</div>
      <div class="flashcard-scene" id="fc-scene" onclick="flipCard()">
        <div class="flashcard" id="fc-card">
          <div class="flashcard-face flashcard-front">
            <div class="flashcard-term" id="fc-term">${cards[0].term}</div>
            <div class="tag tag-blue" id="fc-category">${cards[0].category}</div>
            <div class="flashcard-hint">Click to reveal definition</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="flashcard-def" id="fc-def">${cards[0].def}</div>
          </div>
        </div>
      </div>

      <div class="fc-nav">
        <button class="btn btn-secondary btn-sm" onclick="fcNav(-1)">← Previous</button>
        <button class="btn btn-primary btn-sm" onclick="shuffleCards()">🔀 Shuffle</button>
        <button class="btn btn-secondary btn-sm" onclick="fcNav(1)">Next →</button>
      </div>

      <div style="text-align: center; margin-top: 12px;">
        <div style="display: flex; flex-wrap: wrap; gap: 6px; justify-content: center;">
          ${[...new Set(cards.map(c => c.category))].map(cat =>
            `<button class="tag tag-blue" style="cursor:pointer;padding:4px 10px;" onclick="filterFlashcards('${cat}')">${cat}</button>`
          ).join('')}
          <button class="tag tag-green" style="cursor:pointer;padding:4px 10px;" onclick="filterFlashcards('all')">All</button>
        </div>
      </div>
    </div>
  `;

  // Keyboard handler
  document.addEventListener('keydown', handleFCKey);
}

function handleFCKey(e) {
  if (App.currentPage !== 'flashcards') {
    document.removeEventListener('keydown', handleFCKey);
    return;
  }
  if (e.code === 'Space') { e.preventDefault(); flipCard(); }
  if (e.code === 'ArrowRight') fcNav(1);
  if (e.code === 'ArrowLeft') fcNav(-1);
}

function flipCard() {
  const card = document.getElementById('fc-card');
  if (!card) return;
  App.flashcardState.flipped = !App.flashcardState.flipped;
  card.classList.toggle('flipped', App.flashcardState.flipped);
}

function fcNav(dir) {
  const cards = App.flashcardState.shuffled;
  App.flashcardState.index = (App.flashcardState.index + dir + cards.length) % cards.length;
  App.flashcardState.flipped = false;
  updateFCDisplay();
}

function updateFCDisplay() {
  const cards = App.flashcardState.shuffled;
  const idx = App.flashcardState.index;
  const card = cards[idx];

  const fcCard = document.getElementById('fc-card');
  if (fcCard) fcCard.classList.remove('flipped');

  setTimeout(() => {
    const termEl = document.getElementById('fc-term');
    const defEl = document.getElementById('fc-def');
    const catEl = document.getElementById('fc-category');
    const counter = document.getElementById('fc-counter');
    if (termEl) termEl.textContent = card.term;
    if (defEl) defEl.textContent = card.def;
    if (catEl) catEl.textContent = card.category;
    if (counter) counter.textContent = `Card ${idx + 1} of ${cards.length}`;
  }, 150);
}

function shuffleCards() {
  const arr = [...App.flashcardState.shuffled];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  App.flashcardState.shuffled = arr;
  App.flashcardState.index = 0;
  updateFCDisplay();
  showToast('Cards shuffled!');
}

function filterFlashcards(category) {
  const all = CN_DATA.FLASHCARDS;
  App.flashcardState.shuffled = category === 'all' ? [...all] : all.filter(c => c.category === category);
  App.flashcardState.index = 0;
  App.flashcardState.flipped = false;
  updateFCDisplay();
  showToast(category === 'all' ? 'Showing all cards' : `Filtered: ${category}`);
}

// ─── GLOSSARY ───
function renderGlossary(container) {
  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">📖 Reference</div>
      <h1 class="module-title">Networking Glossary</h1>
      <p class="module-subtitle">Every term used in Computer Networks, searchable and cross-referenced.</p>
    </div>

    <div class="glossary-search-bar">
      <input type="text" id="glossary-search" placeholder="Search ${CN_DATA.GLOSSARY.length} terms..." oninput="filterGlossary(this.value)" autocomplete="off">
      <span style="color: var(--text-muted); font-size: 0.85rem;" id="glossary-count">${CN_DATA.GLOSSARY.length} terms</span>
    </div>

    <div class="glossary-grid" id="glossary-grid">
      ${renderGlossaryItems(CN_DATA.GLOSSARY)}
    </div>
  `;
}

function renderGlossaryItems(terms) {
  return terms.map(g => `
    <div class="glossary-item">
      <div class="glossary-term">${g.term}</div>
      <div class="glossary-def">${g.def}</div>
    </div>
  `).join('');
}

function filterGlossary(query) {
  const q = query.toLowerCase();
  const filtered = q ? CN_DATA.GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
  ) : CN_DATA.GLOSSARY;

  document.getElementById('glossary-grid').innerHTML = renderGlossaryItems(filtered);
  document.getElementById('glossary-count').textContent = `${filtered.length} terms`;
}

// ─── FULL QUIZ ───
function renderQuizAll(container) {
  // Pick random questions from all modules
  const allQs = [];
  Object.entries(CN_DATA.QUIZ_DATA).forEach(([moduleId, qs]) => {
    qs.forEach((q, i) => allQs.push({ ...q, moduleId, qIdx: i }));
  });
  // Shuffle
  for (let i = allQs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allQs[i], allQs[j]] = [allQs[j], allQs[i]];
  }
  const selected = allQs.slice(0, 20);

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">📝 Quiz Mode</div>
      <h1 class="module-title">Full Topic Quiz</h1>
      <p class="module-subtitle">20 random questions spanning all modules. Track your weak spots.</p>
    </div>
    <div class="quiz-container">
      ${selected.map((q, i) => `
        <div class="quiz-question" id="fullq-${i}">
          <div class="quiz-q-num">Question ${i + 1} of ${selected.length} • ${CN_DATA.MODULES.find(m => m.id === q.moduleId)?.short || q.moduleId}</div>
          <div class="quiz-q-text">${q.q}</div>
          <div class="quiz-options">
            ${q.options.map((opt, j) => `
              <button class="quiz-option" onclick="answerFullQuiz(${i}, ${j}, ${q.correct}, this)" id="fullopt-${i}-${j}">
                <span class="opt-letter">${'ABCD'[j]}</span>
                ${opt}
              </button>
            `).join('')}
          </div>
          <div class="quiz-explanation" id="fullexp-${i}">${q.explanation}</div>
        </div>
      `).join('')}
      <div id="full-quiz-score" class="quiz-score" style="display:none;"></div>
      <div style="text-align:center; margin-top: 16px;">
        <button class="btn btn-primary" onclick="renderQuizAll(document.getElementById('content'))">🔄 New Quiz</button>
      </div>
    </div>
  `;
  App.quizState['_full'] = { answers: {}, score: 0, total: selected.length };
  window._fullQuizAnswered = new Set();
}

function answerFullQuiz(qIdx, selectedIdx, correctIdx, btn) {
  if (window._fullQuizAnswered.has(qIdx)) return;
  window._fullQuizAnswered.add(qIdx);

  // Disable all options for this question
  const questionEl = document.getElementById(`fullq-${qIdx}`);
  questionEl.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);

  document.getElementById(`fullopt-${qIdx}-${correctIdx}`)?.classList.add('correct');
  if (selectedIdx !== correctIdx) {
    document.getElementById(`fullopt-${qIdx}-${selectedIdx}`)?.classList.add('incorrect');
  }

  document.getElementById(`fullexp-${qIdx}`)?.classList.add('visible');

  if (!App.quizState['_full']) return;
  App.quizState['_full'].answers[qIdx] = selectedIdx === correctIdx;
  if (selectedIdx === correctIdx) App.quizState['_full'].score++;

  const answered = Object.keys(App.quizState['_full'].answers).length;
  const total = App.quizState['_full'].total;
  if (answered === total) {
    const score = App.quizState['_full'].score;
    const scoreEl = document.getElementById('full-quiz-score');
    const pct = Math.round((score / total) * 100);
    scoreEl.style.display = 'block';
    scoreEl.innerHTML = `${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📖'} Final Score: ${score}/${total} (${pct}%) — ${pct >= 80 ? 'Excellent! You\'re interview-ready.' : pct >= 60 ? 'Good work. Review the missed topics.' : 'Keep studying! Focus on the highlighted modules.'}`;
  }
}

// ─── CHEAT SHEET ───
function renderCheatSheet(container) {
  const sections = [
    { title: "OSI & TCP/IP", items: [
      ["OSI Model Layers", "7: App, Pres, Sess, Trans, Net, DataLink, Physical — 'All People Seem To Need Data Processing'"],
      ["TCP/IP Layers", "4: Application (OSI 5-7), Transport, Internet, Link"],
      ["Encapsulation units", "Data → Segment (TCP) / Datagram (UDP) → Packet (IP) → Frame (Ethernet) → Bits"],
      ["ARP lives at", "L2/L3 boundary — maps IP to MAC within subnet"],
    ]},
    { title: "IP Addressing", items: [
      ["Class A", "1-126.x.x.x / /8 mask / 16M hosts. Private: 10.0.0.0/8"],
      ["Class B", "128-191.x.x.x / /16 mask / 65K hosts. Private: 172.16-31.0.0/12"],
      ["Class C", "192-223.x.x.x / /24 mask / 254 hosts. Private: 192.168.0.0/16"],
      ["Usable hosts formula", "2^(32-n) - 2 (subtract network + broadcast)"],
      ["Longest prefix match", "More specific prefix always wins (/28 > /24 > /16 > /0)"],
    ]},
    { title: "Transport Layer", items: [
      ["TCP 3-way handshake", "SYN(seq=x) → SYN-ACK(seq=y, ack=x+1) → ACK(ack=y+1)"],
      ["TCP 4-way close", "FIN → ACK → FIN → ACK. Active closer enters TIME_WAIT"],
      ["TIME_WAIT duration", "2×MSL (~60-120s). Ensures final ACK delivery + old segment expiry"],
      ["TCP vs UDP", "TCP: reliable, ordered, 20B header. UDP: best-effort, 8B header"],
      ["Effective window", "min(cwnd, rwnd) — congestion window vs receive window"],
    ]},
    { title: "Congestion Control", items: [
      ["Slow start", "cwnd doubles per RTT until ssthresh (exponential)"],
      ["Congestion avoidance", "cwnd +1 MSS per RTT (linear / AIMD additive)"],
      ["Fast retransmit", "3 dup ACKs → retransmit immediately, ssthresh = cwnd/2"],
      ["AIMD", "Additive Increase (x+1/RTT), Multiplicative Decrease (×0.5 on loss)"],
    ]},
    { title: "DNS", items: [
      ["Resolution order", "Browser cache → OS cache → Recursive resolver → Root → TLD → Authoritative"],
      ["DNS transport", "UDP:53 default. TCP:53 for >512B responses, DNSSEC, zone transfers (AXFR)"],
      ["Record types", "A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver), TXT, PTR (reverse)"],
      ["TTL", "How long resolvers cache. Low TTL → fast propagation, high server load"],
    ]},
    { title: "Security", items: [
      ["CIA Triad", "Confidentiality (encrypt), Integrity (hash), Availability (redundancy)"],
      ["TLS handshake", "ClientHello → ServerHello+Cert → Key exchange → Session keys → Finished"],
      ["SYN flood defense", "SYN cookies: encode connection in SYN-ACK seq number, no state until ACK"],
      ["ARP spoofing defense", "Dynamic ARP Inspection (DAI) on managed switches"],
    ]},
    { title: "Key Port Numbers", items: [
      ["HTTP/HTTPS", "80 / 443"],
      ["SSH / Telnet", "22 / 23"],
      ["DNS", "53 (UDP+TCP)"],
      ["FTP", "21 (control) / 20 (data)"],
      ["SMTP / POP3 / IMAP", "25 / 110 / 143"],
      ["DHCP", "67 (server) / 68 (client)"],
      ["SNMP", "161 (queries) / 162 (traps)"],
    ]},
    { title: "Routing Protocols", items: [
      ["RIP", "Distance-vector, Bellman-Ford, hop count metric, max 15 hops, slow convergence"],
      ["OSPF", "Link-state, Dijkstra, cost metric, fast convergence, intra-domain"],
      ["BGP", "Path-vector, policy-driven, connects ASes, inter-domain 'Internet glue'"],
      ["Static vs Dynamic", "Static: manual, no overhead. Dynamic: adapts, overhead of protocol"],
    ]},
    { title: "HTTP Versions", items: [
      ["HTTP/1.1", "One request/response at a time (pipelining has HOL blocking), text-based"],
      ["HTTP/2", "Multiplexing over 1 TCP, header compression (HPACK), binary framing, server push"],
      ["HTTP/3", "QUIC/UDP-based, independent streams (no TCP HOL), 0-RTT, TLS 1.3 built-in"],
    ]},
    { title: "NAT & Firewalls", items: [
      ["PAT (NAT Overload)", "Many private IPs → one public IP via port mapping. What home routers use"],
      ["Firewall types", "Packet filter (L3/4 headers) → Stateful → App/Proxy (L7) → NGFW (DPI)"],
      ["Load balancing algos", "Round Robin, Least Connections, IP Hash, Weighted Round Robin"],
      ["STUN/TURN/ICE", "WebRTC NAT traversal: STUN discovers public IP, TURN relays, ICE picks best path"],
    ]},
  ];

  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">📋 Quick Revision</div>
      <h1 class="module-title">Interview Cheat Sheet</h1>
      <p class="module-subtitle">One-page condensed summary of every module. Print-friendly.</p>
    </div>
    <div style="margin-bottom: 16px;">
      <button class="btn btn-secondary btn-sm" onclick="window.print()">🖨️ Print / Save PDF</button>
    </div>

    ${sections.map(section => `
      <h3>${section.title}</h3>
      <div class="cheat-grid">
        ${section.items.map(([concept, oneliner]) => `
          <div class="cheat-item">
            <div class="cheat-concept">${concept}</div>
            <div class="cheat-oneliner">${oneliner}</div>
          </div>
        `).join('')}
      </div>
    `).join('')}
  `;
}

// ─── SCENARIOS ───
function renderScenarios(container) {
  container.innerHTML = `
    <div class="module-header">
      <div class="module-tag">🔧 Whiteboard Mode</div>
      <h1 class="module-title">Scenario Questions</h1>
      <p class="module-subtitle">Multi-part debugging and design challenges with step-by-step reasoning paths.</p>
    </div>

    ${CN_DATA.SCENARIOS.map((scenario, i) => `
      <div class="scenario-card" id="sc-${i}">
        <div class="scenario-header" onclick="toggleScenario(${i})">
          <div>
            <div class="scenario-title">💡 ${scenario.title}</div>
            <div style="margin-top: 6px; display: flex; gap: 6px;">
              ${scenario.tags.map(t => `<span class="tag tag-blue">${t}</span>`).join('')}
            </div>
          </div>
          <span style="color: var(--text-muted);">▼</span>
        </div>
        <div class="scenario-body">
          <p style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 16px;">Step-by-step reasoning path (what an experienced engineer thinks through):</p>
          <ol class="step-list">
            ${scenario.steps.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
      </div>
    `).join('')}
  `;
}

function toggleScenario(i) {
  document.getElementById(`sc-${i}`)?.classList.toggle('open');
}

// ─── MODULE CONTENT ───
function getModuleContent(moduleId) {
  const generators = {
    fundamentals: renderFundamentals,
    osi: renderOSI,
    topologies: renderTopologies,
    switching: renderSwitching,
    datalink: renderDataLink,
    network: renderNetworkLayer,
    routing: renderRouting,
    transport: renderTransport,
    congestion: renderCongestion,
    application: renderApplication,
    dns: renderDNS,
    security: renderSecurity,
    wireless: renderWireless,
    nat: renderNAT,
    'url-flow': renderURLFlow,
    'http-versions': renderHTTPVersions,
    sysdesign: renderSysDesign,
  };
  const gen = generators[moduleId];
  return gen ? gen() : `<p>Content coming soon for module: ${moduleId}</p>`;
}

// ─── INITIALIZE VIZ ───
function initModuleViz(moduleId) {
  const vizMap = {
    osi: initOSIViz,
    transport: initTCPHandshakeViz,
    network: initSubnetCalc,
    dns: initDNSViz,
    topologies: initTopologyViz,
    congestion: initCWNDChart,
    'url-flow': initURLFlowViz,
    security: initTLSViz,
    wireless: initWirelessViz,
    routing: initRoutingViz,
  };
  const init = vizMap[moduleId];
  if (init) init();
}

// ─── SIDEBAR SETUP ───
function setupSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  sidebar.innerHTML = `
    <div class="sidebar-progress">
      <div class="sidebar-progress-label">
        <span>Overall Progress</span>
        <span id="sidebar-progress-pct">${App.getOverallProgress().pct}% complete</span>
      </div>
      <div class="sidebar-progress-bar-wrap">
        <div class="sidebar-progress-bar" style="width: ${App.getOverallProgress().pct}%"></div>
      </div>
    </div>

    <div class="sidebar-section-title">Navigation</div>
    <div class="sidebar-item" data-route="home" onclick="navigate('home'); closeSidebar()">
      <span class="module-icon">🏠</span>
      <span class="module-name">Dashboard</span>
    </div>
    <div class="sidebar-item" data-route="interview" onclick="navigate('interview'); closeSidebar()">
      <span class="module-icon">🎯</span>
      <span class="module-name">Interview Mode</span>
    </div>
    <div class="sidebar-item" data-route="flashcards" onclick="navigate('flashcards'); closeSidebar()">
      <span class="module-icon">🃏</span>
      <span class="module-name">Flashcards</span>
    </div>
    <div class="sidebar-item" data-route="quiz" onclick="navigate('quiz'); closeSidebar()">
      <span class="module-icon">📝</span>
      <span class="module-name">Full Quiz</span>
    </div>
    <div class="sidebar-item" data-route="scenarios" onclick="navigate('scenarios'); closeSidebar()">
      <span class="module-icon">🔧</span>
      <span class="module-name">Scenarios</span>
    </div>
    <div class="sidebar-item" data-route="glossary" onclick="navigate('glossary'); closeSidebar()">
      <span class="module-icon">📖</span>
      <span class="module-name">Glossary</span>
    </div>
    <div class="sidebar-item" data-route="cheatsheet" onclick="navigate('cheatsheet'); closeSidebar()">
      <span class="module-icon">📋</span>
      <span class="module-name">Cheat Sheet</span>
    </div>

    <div class="sidebar-section-title">Modules</div>
    ${CN_DATA.MODULES.map(m => `
      <div class="sidebar-item" data-module="${m.id}" data-route="module/${m.id}" onclick="navigate('module/${m.id}'); closeSidebar()">
        <span class="module-icon">${m.icon}</span>
        <span class="module-name">${m.short}</span>
        <span class="progress-badge ${App.progress[m.id] || ''}"></span>
      </div>
    `).join('')}
  `;
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
}

// ─── SEARCH SETUP ───
function setupSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.addEventListener('input', () => {
    const q = input.value.trim();
    const found = doSearch(q);
    if (found.length === 0 || !q) { results.classList.remove('visible'); return; }

    results.innerHTML = found.map(r => `
      <div class="search-result-item" onclick="navigate('${r.route}'); input.value = ''; results.classList.remove('visible');">
        <span>${r.icon} <strong>${highlight(r.title, q)}</strong></span>
        <div class="result-module">${r.desc}</div>
      </div>
    `).join('');
    results.classList.add('visible');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.topbar-search')) results.classList.remove('visible');
  });
}

function highlight(text, query) {
  const re = new RegExp(`(${query})`, 'gi');
  return text.replace(re, '<mark style="background: var(--accent-glow); color: var(--accent-light);">$1</mark>');
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(App.theme);
  buildSearchIndex();
  setupSidebar();
  setupSearch();

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(App.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });

  // Route from hash
  const hash = window.location.hash.replace('#', '') || 'home';
  navigate(hash);
});
