// app.js - Main logic for React Interview Handbook

// State Variables
let currentChapter = null;
let userProgress = {}; // key: chapter.id, value: boolean
let revisionActive = false;
let revisionTimer = null;
let revisionTotalSeconds = 1800; // 30 minutes
let revisionChapterIdx = 0;
let revisionChapterSeconds = 0;

// Quiz State
let quizActive = false;
let quizQuestions = [];
let quizCurrentIdx = 0;
let quizScore = 0;
let quizAnswered = false;
let quizSelectedOption = null;

// Initialize DOM references
const sidebarNav = document.getElementById("sidebar-nav");
const dashboardScreen = document.getElementById("dashboard-screen");
const notesScreen = document.getElementById("notes-screen");
const quizScreen = document.getElementById("quiz-screen");
const trapsScreen = document.getElementById("traps-screen");

const activeChapterTitle = document.getElementById("active-chapter-title");
const activeChapterTime = document.getElementById("active-chapter-time");
const activeChapterDesc = document.getElementById("active-chapter-desc");
const notesContentBody = document.getElementById("notes-content-body");
const chkMarkRead = document.getElementById("chk-mark-read");

const overallProgressFill = document.getElementById("overall-progress-fill");
const overallProgressText = document.getElementById("overall-progress-text");

const btnPrevChapter = document.getElementById("btn-prev-chapter");
const btnNextChapter = document.getElementById("btn-next-chapter");

// Search DOM
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

// Header Nav buttons
const btnThemeToggle = document.getElementById("btn-theme-toggle");
const btnQuickRevision = document.getElementById("btn-quick-revision");
const btnMockQuiz = document.getElementById("btn-mock-quiz");
const btnTraps = document.getElementById("btn-traps");
const btnResetProgress = document.getElementById("btn-reset-progress");

// Sticky Revision Bar DOM
const revisionBar = document.getElementById("revision-bar");
const sessionClock = document.getElementById("session-clock");
const revisionActiveTag = document.getElementById("revision-active-tag");
const revisionTargetName = document.getElementById("revision-target-name");
const revisionTimeRemaining = document.getElementById("revision-time-remaining");
const revisionProgressBar = document.getElementById("revision-progress-bar");
const btnPrevRev = document.getElementById("btn-prev-rev");
const btnNextRev = document.getElementById("btn-next-rev");
const btnStopRev = document.getElementById("btn-stop-rev");

// Welcome dashboard action buttons
const startLearningBtn = document.getElementById("start-learning-btn");
const startSessionBtn = document.getElementById("start-session-btn");

// Quiz DOM
const quizProgressBadge = document.getElementById("quiz-progress");
const quizQuestionText = document.getElementById("quiz-question-text");
const quizOptionsList = document.getElementById("quiz-options-list");
const quizFeedbackBox = document.getElementById("quiz-feedback-box");
const btnSubmitAnswer = document.getElementById("btn-submit-answer");
const btnNextQuestion = document.getElementById("btn-next-question");
const quizResultsCard = document.getElementById("quiz-results-card");
const resultsScore = document.getElementById("results-score");
const resultsEvaluation = document.getElementById("results-evaluation");
const btnRestartQuiz = document.getElementById("btn-restart-quiz");
const btnQuizBackHome = document.getElementById("btn-quiz-back-home");
const quizContainerCard = document.querySelector(".quiz-container-card");

// Theme management
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Initialize application
function init() {
  initializeTheme();
  loadProgressFromStorage();
  renderSidebar();
  updateProgressTracker();
  setupEventListeners();
}

// Setup Event Listeners
function setupEventListeners() {
  // Theme toggle action
  if (btnThemeToggle) {
    btnThemeToggle.addEventListener("click", toggleTheme);
  }

  // Logo navigation click
  const logo = document.querySelector(".logo");
  if (logo) {
    logo.style.cursor = "pointer";
    logo.addEventListener("click", () => {
      currentChapter = null;
      document.querySelectorAll(".sidebar-item").forEach((el) => {
        el.classList.remove("active");
      });
      showScreen("dashboard");
    });
  }

  // Navigation Menu switches
  btnQuickRevision.addEventListener("click", () => {
    startRevisionMode();
  });
  startSessionBtn.addEventListener("click", () => {
    startRevisionMode();
  });
  
  btnMockQuiz.addEventListener("click", () => {
    showScreen("quiz");
    startGlobalQuiz();
  });
  
  btnTraps.addEventListener("click", () => {
    showScreen("traps");
    renderTraps();
  });
  
  btnResetProgress.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset all read progress?")) {
      userProgress = {};
      saveProgressToStorage();
      renderSidebar();
      updateProgressTracker();
      if (currentChapter) {
        chkMarkRead.checked = false;
      }
    }
  });

  startLearningBtn.addEventListener("click", () => {
    navigateToChapter(REACT_HANDBOOK_DATA.chapters[0].id);
  });

  // Notes screen mark read
  chkMarkRead.addEventListener("change", (e) => {
    if (currentChapter) {
      userProgress[currentChapter.id] = e.target.checked;
      saveProgressToStorage();
      renderSidebar();
      updateProgressTracker();
    }
  });

  // Footer Navigation buttons
  btnPrevChapter.addEventListener("click", () => {
    navigateChapterStep(-1);
  });
  btnNextChapter.addEventListener("click", () => {
    navigateChapterStep(1);
  });

  // Search logic
  searchInput.addEventListener("input", handleSearch);
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove("active");
    }
  });

  // Revision session controls
  btnPrevRev.addEventListener("click", () => shiftRevisionChapter(-1));
  btnNextRev.addEventListener("click", () => shiftRevisionChapter(1));
  btnStopRev.addEventListener("click", exitRevisionMode);
}

// Show Screen Helper
function showScreen(screen) {
  // Reset header button visual highlights
  btnQuickRevision.classList.remove("active");
  btnMockQuiz.classList.remove("active");
  btnTraps.classList.remove("active");

  dashboardScreen.classList.add("hidden");
  notesScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  trapsScreen.classList.add("hidden");

  if (screen === "dashboard") {
    dashboardScreen.classList.remove("hidden");
    updateProgressTracker();
  } else if (screen === "notes") {
    notesScreen.classList.remove("hidden");
  } else if (screen === "quiz") {
    quizScreen.classList.remove("hidden");
    btnMockQuiz.classList.add("active");
  } else if (screen === "traps") {
    trapsScreen.classList.remove("hidden");
    btnTraps.classList.add("active");
  }
}

// Progress Caching functions
function loadProgressFromStorage() {
  const stored = localStorage.getItem("react_handbook_progress");
  if (stored) {
    try {
      userProgress = JSON.parse(stored);
    } catch (e) {
      userProgress = {};
    }
  }
}

function saveProgressToStorage() {
  localStorage.setItem("react_handbook_progress", JSON.stringify(userProgress));
}

// Render the Sidebar menu dynamically
function renderSidebar() {
  sidebarNav.innerHTML = "";
  
  REACT_HANDBOOK_DATA.chapters.forEach((chapter, index) => {
    const item = document.createElement("div");
    item.className = "sidebar-item";
    if (currentChapter && currentChapter.id === chapter.id) {
      item.classList.add("active");
    }
    item.dataset.id = chapter.id;

    // Checkbox element
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.className = "sidebar-item-checkbox";
    chk.checked = !!userProgress[chapter.id];
    chk.addEventListener("click", (e) => {
      e.stopPropagation(); // Stop item click navigation trigger
      userProgress[chapter.id] = chk.checked;
      saveProgressToStorage();
      updateProgressTracker();
      if (currentChapter && currentChapter.id === chapter.id) {
        chkMarkRead.checked = chk.checked;
      }
    });

    const info = document.createElement("div");
    info.className = "sidebar-item-info";
    
    const title = document.createElement("span");
    title.className = "sidebar-item-title";
    title.textContent = chapter.title;
    
    const meta = document.createElement("div");
    meta.className = "sidebar-item-meta";
    
    const time = document.createElement("span");
    time.textContent = `⏱️ ${chapter.timeAllocated}`;
    
    meta.appendChild(time);
    info.appendChild(title);
    info.appendChild(meta);
    
    item.appendChild(chk);
    item.appendChild(info);
    
    item.addEventListener("click", () => {
      navigateToChapter(chapter.id);
    });

    sidebarNav.appendChild(item);
  });
}

// Update Dashboard Progress bars
function updateProgressTracker() {
  const total = REACT_HANDBOOK_DATA.chapters.length;
  let completed = 0;
  REACT_HANDBOOK_DATA.chapters.forEach((ch) => {
    if (userProgress[ch.id]) completed++;
  });
  
  const percentage = Math.round((completed / total) * 100) || 0;
  
  if (overallProgressFill) overallProgressFill.style.width = `${percentage}%`;
  if (overallProgressText) {
    overallProgressText.textContent = `${percentage}% Completed (${completed} of ${total} chapters read)`;
  }
}

// Chapter navigation engine
function navigateToChapter(chapterId, targetSectionId = null) {
  const ch = REACT_HANDBOOK_DATA.chapters.find((c) => c.id === chapterId);
  if (!ch) return;

  currentChapter = ch;
  showScreen("notes");
  
  // Update Active Indicators
  activeChapterTitle.textContent = ch.title;
  activeChapterTime.textContent = ch.timeAllocated;
  activeChapterDesc.textContent = ch.description;
  chkMarkRead.checked = !!userProgress[ch.id];

  // Refresh active classes in sidebar nav items
  document.querySelectorAll(".sidebar-item").forEach((el) => {
    if (el.dataset.id === ch.id) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });

  // Compile active chapter HTML sections
  notesContentBody.innerHTML = "";
  
  ch.sections.forEach((section) => {
    const secEl = document.createElement("div");
    secEl.className = "chapter-section";
    
    const secTitle = document.createElement("h3");
    secTitle.textContent = section.title;
    // Format id for anchoring scroll references
    secTitle.id = "sec-" + section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    
    const secContent = document.createElement("div");
    secContent.innerHTML = section.content;
    
    secEl.appendChild(secTitle);
    secEl.appendChild(secContent);
    notesContentBody.appendChild(secEl);
  });

  // Attach dynamic interactive triggers for diagrams if loaded
  setupDiagramInteractivity();
  
  // Highlight active sidebar checkbox
  renderSidebar();

  // Scroll main content pane to top or target section
  if (targetSectionId) {
    setTimeout(() => {
      const el = document.getElementById(targetSectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  } else {
    document.getElementById("content-viewport").scrollTop = 0;
  }
}

// Step backward or forward in chapter index
function navigateChapterStep(direction) {
  if (!currentChapter) return;
  const idx = REACT_HANDBOOK_DATA.chapters.findIndex((c) => c.id === currentChapter.id);
  const nextIdx = idx + direction;
  
  if (nextIdx >= 0 && nextIdx < REACT_HANDBOOK_DATA.chapters.length) {
    navigateToChapter(REACT_HANDBOOK_DATA.chapters[nextIdx].id);
  } else if (nextIdx < 0) {
    showScreen("dashboard");
  } else {
    // Reached end of chapters
    showScreen("dashboard");
  }
}

// Interactive Flow Diagram Nodes clicks
function setupDiagramInteractivity() {
  document.querySelectorAll(".diagram-interactive-card").forEach((card) => {
    const flowType = card.dataset.flow;
    const steps = card.querySelectorAll(".flow-step");
    const infoBox = card.querySelector(".flow-info-box");

    steps.forEach((step) => {
      step.addEventListener("click", () => {
        // Clear previous active nodes
        steps.forEach((s) => s.classList.remove("active"));
        step.classList.add("active");

        const stepNum = step.dataset.step;
        if (FLOW_DIAGRAMS_TEXT[flowType] && FLOW_DIAGRAMS_TEXT[flowType][stepNum]) {
          infoBox.innerHTML = FLOW_DIAGRAMS_TEXT[flowType][stepNum];
        }
      });
    });
  });
}

// Search Handler
function handleSearch(e) {
  const query = e.target.value.trim().toLowerCase();
  
  if (!query) {
    searchResults.classList.remove("active");
    return;
  }

  const results = [];
  
  REACT_HANDBOOK_DATA.chapters.forEach((chapter) => {
    // Search chapter properties
    if (chapter.title.toLowerCase().includes(query) || chapter.description.toLowerCase().includes(query)) {
      results.push({
        type: "chapter",
        chapterId: chapter.id,
        title: chapter.title,
        preview: chapter.description
      });
    }

    // Search section properties
    chapter.sections.forEach((sec) => {
      if (sec.title.toLowerCase().includes(query) || sec.content.toLowerCase().includes(query)) {
        // Strip HTML tags for content preview
        const rawContent = sec.content.replace(/<[^>]*>/g, " ");
        results.push({
          type: "section",
          chapterId: chapter.id,
          sectionId: "sec-" + sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          title: `${chapter.title} › ${sec.title}`,
          preview: rawContent
        });
      }
    });
  });

  renderSearchResults(results);
}

// Display search findings dropdown
function renderSearchResults(results) {
  searchResults.innerHTML = "";
  
  if (results.length === 0) {
    const noRes = document.createElement("div");
    noRes.className = "search-no-results";
    noRes.textContent = "No revision items matched your search query.";
    searchResults.appendChild(noRes);
  } else {
    // Cap results at 10 items
    results.slice(0, 10).forEach((res) => {
      const item = document.createElement("div");
      item.className = "search-item";
      
      const chap = document.createElement("div");
      chap.className = "search-item-chapter";
      chap.textContent = res.type;

      const title = document.createElement("div");
      title.className = "search-item-title";
      title.textContent = res.title;

      const preview = document.createElement("div");
      preview.className = "search-item-preview";
      preview.textContent = res.preview;

      item.appendChild(chap);
      item.appendChild(title);
      item.appendChild(preview);

      item.addEventListener("click", () => {
        navigateToChapter(res.chapterId, res.sectionId);
        searchResults.classList.remove("active");
        searchInput.value = "";
      });

      searchResults.appendChild(item);
    });
  }
  
  searchResults.classList.add("active");
}

// Interactive 30-Minute Revision Tracker Mode
function startRevisionMode() {
  if (revisionActive) return;
  
  revisionActive = true;
  revisionTotalSeconds = 1800; // 30 mins
  revisionChapterIdx = 0;
  
  revisionBar.classList.remove("hidden");
  btnQuickRevision.classList.add("active");

  loadRevisionChapter(0);

  revisionTimer = setInterval(() => {
    revisionTotalSeconds--;
    revisionChapterSeconds--;

    if (revisionTotalSeconds <= 0) {
      exitRevisionMode();
      alert("🎉 Congratulations! You have successfully revised the React Interview Handbook in 30 minutes! Good luck with your interview.");
      return;
    }

    if (revisionChapterSeconds <= 0) {
      // Shift to next chapter
      shiftRevisionChapter(1);
    } else {
      updateRevisionClockDisplay();
    }
  }, 1000);
}

// Load a specific chapter in revision session
function loadRevisionChapter(index) {
  if (index < 0 || index >= REACT_HANDBOOK_DATA.chapters.length) return;
  
  revisionChapterIdx = index;
  const chapter = REACT_HANDBOOK_DATA.chapters[index];
  
  // Calculate allocated duration
  const minutesAllocated = parseInt(chapter.timeAllocated) || 3;
  revisionChapterSeconds = minutesAllocated * 60;

  revisionActiveTag.textContent = `Ch ${index + 1}`;
  revisionTargetName.textContent = chapter.title;
  
  navigateToChapter(chapter.id);
  updateRevisionClockDisplay();
}

// Shifting chapters inside session
function shiftRevisionChapter(direction) {
  const nextIdx = revisionChapterIdx + direction;
  if (nextIdx >= 0 && nextIdx < REACT_HANDBOOK_DATA.chapters.length) {
    loadRevisionChapter(nextIdx);
  } else if (nextIdx >= REACT_HANDBOOK_DATA.chapters.length) {
    exitRevisionMode();
    alert("🎉 Excellent! You reviewed all chapters before the timer expired!");
  } else {
    exitRevisionMode();
  }
}

// Update clock strings and visual fills
function updateRevisionClockDisplay() {
  // Total clock
  const totMins = Math.floor(revisionTotalSeconds / 60);
  const totSecs = revisionTotalSeconds % 60;
  sessionClock.textContent = `${totMins.toString().padStart(2, '0')}:${totSecs.toString().padStart(2, '0')}`;

  // Chapter clock
  const chapMins = Math.floor(revisionChapterSeconds / 60);
  const chapSecs = revisionChapterSeconds % 60;
  revisionTimeRemaining.textContent = `(${chapMins}m ${chapSecs}s left)`;

  // Progress percentage
  const percent = Math.round(((1800 - revisionTotalSeconds) / 1800) * 100);
  revisionProgressBar.style.width = `${percent}%`;
}

// Exit the timer
function exitRevisionMode() {
  if (!revisionActive) return;
  clearInterval(revisionTimer);
  revisionActive = false;
  revisionBar.classList.add("hidden");
  btnQuickRevision.classList.remove("active");
}

// Global Mock Quiz simulator engine
function startGlobalQuiz() {
  quizActive = true;
  quizQuestions = [];
  quizScore = 0;
  quizCurrentIdx = 0;

  // Draw one quiz question from each chapter, up to 6 questions max
  const drawn = [];
  REACT_HANDBOOK_DATA.chapters.forEach((chapter) => {
    if (chapter.quiz && chapter.quiz.length > 0) {
      // Pick random
      const q = chapter.quiz[Math.floor(Math.random() * chapter.quiz.length)];
      drawn.push({
        ...q,
        chapterTitle: chapter.title
      });
    }
  });

  // Shuffle and pick 5
  quizQuestions = drawn.sort(() => 0.5 - Math.random()).slice(0, 5);

  quizContainerCard.classList.remove("hidden");
  quizResultsCard.classList.add("hidden");

  loadQuizQuestion(0);
}

// Render single quiz item
function loadQuizQuestion(index) {
  quizCurrentIdx = index;
  quizAnswered = false;
  quizSelectedOption = null;

  const q = quizQuestions[index];

  quizProgressBadge.textContent = `Question ${index + 1} of ${quizQuestions.length} — ${q.chapterTitle}`;
  quizQuestionText.textContent = q.question;
  quizOptionsList.innerHTML = "";
  quizFeedbackBox.classList.add("hidden");

  btnSubmitAnswer.classList.remove("hidden");
  btnNextQuestion.classList.add("hidden");

  q.options.forEach((opt, idx) => {
    const optEl = document.createElement("div");
    optEl.className = "quiz-option";
    optEl.textContent = opt;
    optEl.dataset.idx = idx;

    optEl.addEventListener("click", () => {
      if (quizAnswered) return;
      
      // Toggle selections
      document.querySelectorAll(".quiz-option").forEach((el) => {
        el.classList.remove("selected");
      });
      optEl.classList.add("selected");
      quizSelectedOption = idx;
    });

    quizOptionsList.appendChild(optEl);
  });
}

// Submit answer validator
btnSubmitAnswer.addEventListener("click", () => {
  if (quizSelectedOption === null) {
    alert("Please select an answer choice before submitting.");
    return;
  }

  quizAnswered = true;
  const q = quizQuestions[quizCurrentIdx];
  const isCorrect = quizSelectedOption === q.correct;
  
  if (isCorrect) quizScore++;

  // Highlight options
  document.querySelectorAll(".quiz-option").forEach((el, idx) => {
    el.classList.remove("selected");
    if (idx === q.correct) {
      el.classList.add("correct-choice");
    } else if (idx === quizSelectedOption && !isCorrect) {
      el.classList.add("incorrect-choice");
    }
  });

  // Display feedback box
  quizFeedbackBox.classList.remove("hidden");
  quizFeedbackBox.className = `quiz-feedback-box ${isCorrect ? 'correct' : 'incorrect'}`;
  
  const indicator = quizFeedbackBox.querySelector(".feedback-indicator");
  const explanation = quizFeedbackBox.querySelector(".feedback-explanation");
  
  indicator.textContent = isCorrect ? "✅ Correct!" : "❌ Incorrect";
  explanation.innerHTML = q.explanation;

  btnSubmitAnswer.classList.add("hidden");
  btnNextQuestion.classList.remove("hidden");
});

// Proceed to next question or final scores
btnNextQuestion.addEventListener("click", () => {
  const nextIdx = quizCurrentIdx + 1;
  if (nextIdx < quizQuestions.length) {
    loadQuizQuestion(nextIdx);
  } else {
    // Show results
    quizContainerCard.classList.add("hidden");
    quizResultsCard.classList.remove("hidden");
    
    resultsScore.textContent = `You Scored: ${quizScore} / ${quizQuestions.length}`;
    
    let evalText = "Excellent! You are highly prepared for React conceptual questions.";
    if (quizScore <= 2) {
      evalText = "We suggest reviewing the chapters and traps again before your interview.";
    } else if (quizScore <= 4) {
      evalText = "Good effort! A minor review of the topics you missed will set you up for success.";
    }

    resultsEvaluation.textContent = evalText;
  }
});

// Quiz restarts
btnRestartQuiz.addEventListener("click", startGlobalQuiz);
btnQuizBackHome.addEventListener("click", () => showScreen("dashboard"));

// Render Traps explorer cards
function renderTraps() {
  trapsGrid.innerHTML = "";
  
  const trapsList = [
    {
      title: "Direct State Mutation",
      question: "What happens if you mutate state directly, e.g. state.items.push(x)?",
      answer: "React checks state by reference equality (<code>Object.is</code>). Mutating files directly keeps the same object pointer, so React skips re-rendering. Always copy state objects before mutating them: <code>setItems([...items, x])</code>."
    },
    {
      title: "Index as Key",
      question: "Why should you avoid using item index as key props?",
      answer: "Keys must be stable, unique, and predictable. If you filter, delete, or reorder lists, using index shifts DOM component bounds. Values in inputs, animations, and child states will map to incorrect indices."
    },
    {
      title: "useEffect for API fetches",
      question: "Why is plain useEffect not recommended for large-scale data fetching?",
      answer: "Plain useEffect lacks essential caching controls, triggers waterfall layouts, leaves active queries open on fast unmounts (race conditions), and requires custom states for loading, data, and errors."
    },
    {
      title: "useMemo vs useCallback",
      question: "What's the exact difference between these two memoization tools?",
      answer: "<code>useMemo</code> invokes a function and caches its *value* output. <code>useCallback</code> caches the *function definition* itself, securing reference pointers across renders."
    },
    {
      title: "Context vs Redux",
      question: "When is Redux Toolkit preferred over Context API?",
      answer: "Context API is for simple, low-frequency state shares (theme, auth). Frequent Context updates trigger re-renders down all child hooks. Redux uses selectors to fine-tune updates for fast-changing state layers."
    },
    {
      title: "Cookies vs LocalStorage",
      question: "Which browser storage strategy is safer for JWT tokens?",
      answer: "HTTP-only Cookies protect against standard XSS exploits since JavaScript scripts cannot read cookies. LocalStorage is easily accessed by malicious scripts, exposing user JWT tokens."
    }
  ];

  trapsList.forEach((trap) => {
    const card = document.createElement("div");
    card.className = "trap-card";

    const header = document.createElement("div");
    header.className = "trap-header";
    header.innerHTML = `⚠️ Trap: ${trap.title}`;

    const q = document.createElement("p");
    q.innerHTML = `<strong>Trap Question:</strong> ${trap.question}`;

    const a = document.createElement("p");
    a.innerHTML = `<strong>Explanation:</strong> ${trap.answer}`;

    card.appendChild(header);
    card.appendChild(q);
    card.appendChild(a);
    trapsGrid.appendChild(card);
  });
}

const trapsGrid = document.getElementById("traps-grid");

// Initialize on page load
window.addEventListener("DOMContentLoaded", init);
