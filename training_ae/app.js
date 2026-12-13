'use strict';

/* =========================================================
   MOCK DATA (Corporate English Training & Assessment)
   ========================================================= */
const MOCK_LESSONS = [
  {
    id: 'business-vocab',
    title: 'Business Vocabulary',
    level: 'B2',
    duration: '10 мин',
    description: 'Ключевая лексика для переговоров, отчетности, управления KPI и проектных совещаний.',
    cards: [
      {
        context: 'Quarterly Financial Review',
        question: 'Choose the best term to complete the sentence: "To improve profitability next quarter, we need to _____ our operational expenses."',
        options: [
          'streamline',
          'exaggerate',
          'postpone',
          'speculate'
        ],
        correctIndex: 0,
        explanation: '«Streamline» означает оптимизировать и сделать процессы или расходы более эффективными и компактными.'
      },
      {
        context: 'Client Negotiations',
        question: 'What does the corporate idiom "get the ball rolling" mean in a project kickoff meeting?',
        options: [
          'Cancel the project due to budget cuts',
          'Start a process or activity',
          'Delegate all tasks to an external vendor',
          'Wait for final legal approval'
        ],
        correctIndex: 1,
        explanation: '«Get the ball rolling» — устойчивое деловое выражение, означающее «запустить процесс / начать работу».'
      },
      {
        context: 'Management & Strategy',
        question: 'Select the correct word: "The new compliance policy is _____ across all regional offices starting Monday."',
        options: [
          'mandatory',
          'optional',
          'temporary',
          'hesitant'
        ],
        correctIndex: 0,
        explanation: '«Mandatory» (обязательный) — стандартный термин для корпоративных политик и регламентов.'
      },
      {
        context: 'Performance Metrics',
        question: 'Which phrase best describes a measurable value showing how effectively a company achieves key objectives?',
        options: [
          'Return on Hospitality (ROH)',
          'Key Performance Indicator (KPI)',
          'Memorandum of Understanding (MoU)',
          'Non-Disclosure Agreement (NDA)'
        ],
        correctIndex: 1,
        explanation: 'KPI (Key Performance Indicator) — ключевой показатель эффективности деятельности.'
      }
    ]
  },
  {
    id: 'email-etiquette',
    title: 'Email Etiquette',
    level: 'B1–B2',
    duration: '10 мин',
    description: 'Правила деловой переписки: официальные обращения, эскалация срочных вопросов и вежливые отказы.',
    cards: [
      {
        context: 'Formal Opening',
        question: 'You are writing to a client whose name you do not know. Which salutation is the most professional?',
        options: [
          'Hey team,',
          'Dear Sir or Madam,',
          'Hi there!',
          'To whoever reads this,'
        ],
        correctIndex: 1,
        explanation: '«Dear Sir or Madam,» — стандартное формальное приветствие при отсутствии имени адресата.'
      },
      {
        context: 'Attaching Documents',
        question: 'Which sentence sounds most natural and professional in a corporate email?',
        options: [
          'Look at the file I put in the letter.',
          'Here is the thing you wanted.',
          'Please find attached the Q4 budget proposal.',
          'I attach the document below now.'
        ],
        correctIndex: 2,
        explanation: '«Please find attached...» — общепринятая вежливая формулировка для вложений в деловой переписке.'
      },
      {
        context: 'Polite Follow-Up',
        question: 'You have not received a reply from a partner for 5 days. How should you follow up politely?',
        options: [
          'Why haven’t you answered my email yet?',
          'I am writing to gently follow up on my previous email regarding the contract.',
          'Reply ASAP, this is getting annoying.',
          'Just checking if you forgot about us.'
        ],
        correctIndex: 1,
        explanation: 'Фраза «gently follow up on my previous email» звучит тактично, уважительно и конструктивно.'
      },
      {
        context: 'Closing Formula',
        question: 'If you began your email with "Dear Mr. Henderson,", which closing is most appropriate?',
        options: [
          'Best wishes forever,',
          'Sincerely yours / Kind regards,',
          'See ya soon,',
          'Cheers buddy,'
        ],
        correctIndex: 1,
        explanation: 'В официальных письмах с личным обращением используются «Sincerely» или нейтрально-деловое «Kind regards».'
      }
    ]
  },
  {
    id: 'corporate-grammar',
    title: 'Corporate Grammar',
    level: 'B2',
    duration: '12 мин',
    description: 'Сложные грамматические конструкции в деловом контексте: Conditionals, Passive Voice и модальные глаголы.',
    cards: [
      {
        context: 'Second Conditional (Negotiations)',
        question: 'Complete the sentence: "If our supplier _____ earlier, we would avoid the production delay."',
        options: [
          'delivers',
          'delivered',
          'will deliver',
          'has delivered'
        ],
        correctIndex: 1,
        explanation: 'Во втором типе условных предложений (гипотетическая ситуация) в части с «if» используется Past Simple («delivered»).'
      },
      {
        context: 'Passive Voice (Reporting)',
        question: 'Choose the correct passive form: "The annual audit report _____ by the finance team right now."',
        options: [
          'is preparing',
          'is being prepared',
          'prepares',
          'has prepared'
        ],
        correctIndex: 1,
        explanation: 'Для действия, происходящего прямо сейчас в страдательном залоге, используется Present Continuous Passive: «is being prepared».'
      },
      {
        context: 'Modals of Obligation',
        question: 'Select the right option: "Employees _____ share their corporate VPN credentials with third parties under any circumstances."',
        options: [
          'don’t have to',
          'must not',
          'needn’t',
          'might not'
        ],
        correctIndex: 1,
        explanation: '«Must not» выражает строгий запрет, тогда как «don’t have to» означает отсутствие необходимости.'
      },
      {
        context: 'Present Perfect (Updates)',
        question: 'Complete the status update: "We _____ three major milestones since the start of the quarter."',
        options: [
          'achieved',
          'have achieved',
          'are achieving',
          'achieve'
        ],
        correctIndex: 1,
        explanation: 'Предлог «since» указывает на период от прошлого до настоящего момента, поэтому требуется Present Perfect («have achieved»).'
      }
    ]
  },
  {
    id: 'presentation-skills',
    title: 'Presentation Skills',
    level: 'B2–C1',
    duration: '10 мин',
    description: 'Структурирование презентаций, переходы между слайдами, описание графиков и ответы на вопросы аудитории.',
    cards: [
      {
        context: 'Signposting',
        question: 'Which phrase is best for transitioning to the next slide or topic during a board presentation?',
        options: [
          'Okay, next thing is this.',
          'Moving on to our revenue forecast for Q1...',
          'I am bored of that slide, look here.',
          'Anyway, let’s jump somewhere else.'
        ],
        correctIndex: 1,
        explanation: '«Moving on to...» — профессиональный маркер перехода (signposting), помогающий аудитории следить за логикой доклада.'
      },
      {
        context: 'Describing Trends',
        question: 'How do you describe a sudden, sharp decrease in customer churn?',
        options: [
          'Churn plummeted significantly.',
          'Churn soared dramatically.',
          'Churn remained flat.',
          'Churn fluctuated mildly.'
        ],
        correctIndex: 0,
        explanation: '«Plummet» означает резкое падение. «Soar» — резкий рост, «remain flat» — отсутствие изменений.'
      },
      {
        context: 'Handling Q&A',
        question: 'A stakeholder asks a question outside your current data scope. What is the best response?',
        options: [
          'I have no idea, ask someone else.',
          'That’s an irrelevant question right now.',
          'Thank you for raising that point. I will check the exact figures and follow up with you after the meeting.',
          'Let’s skip that because I didn’t prepare it.'
        ],
        correctIndex: 2,
        explanation: 'Профессиональный спикер благодарит за вопрос и берет обязательство вернуться с точными данными после встречи.'
      }
    ]
  }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: 'Business Vocabulary',
    question: 'Before launching the new product in Europe, our marketing team conducted thorough market _____ to assess demand.',
    options: ['research', 'invention', 'receipt', 'allowance'],
    correctIndex: 0
  },
  {
    id: 2,
    category: 'Corporate Grammar',
    question: 'If the board _____ the revised budget yesterday, we would have started hiring this morning.',
    options: ['approved', 'had approved', 'would approve', 'approves'],
    correctIndex: 1
  },
  {
    id: 3,
    category: 'Email Etiquette',
    question: 'Choose the most appropriate subject line for an urgent contract review request:',
    options: [
      'Contract!! Read fast!!',
      'Question',
      'Action Required: Legal Review of Vendor Agreement by Dec 18',
      'Hello from Sales department'
    ],
    correctIndex: 2
  },
  {
    id: 4,
    category: 'Business Vocabulary',
    question: 'Due to supply chain disruptions, the delivery schedule had to be _____ by two weeks.',
    options: ['pushed back', 'turned down', 'brought up', 'carried out'],
    correctIndex: 0
  },
  {
    id: 5,
    category: 'Corporate Grammar',
    question: 'Neither the regional director nor the project managers _____ available for the emergency call at 5 PM.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2
  },
  {
    id: 6,
    category: 'Reading & Communication',
    question: 'In a status email, a colleague writes: "We are currently facing a bottleneck in QA testing." What does "bottleneck" mean?',
    options: [
      'A surplus of budget funds',
      'A point of congestion that slows down the entire process',
      'An automated testing tool',
      'A successful product launch'
    ],
    correctIndex: 1
  },
  {
    id: 7,
    category: 'Email Etiquette',
    question: 'Which phrase is best for politely declining a meeting invitation due to a schedule conflict?',
    options: [
      'I cannot come, find another time.',
      'No thanks, I am too busy for this.',
      'Unfortunately, I have a prior commitment at that time. Could we reschedule for Thursday?',
      'Delete me from the calendar invite please.'
    ],
    correctIndex: 2
  },
  {
    id: 8,
    category: 'Corporate Grammar',
    question: 'By the time the CEO arrives for the town hall, the presentation slides _____ finalized.',
    options: ['will be', 'will have been', 'are being', 'were'],
    correctIndex: 1
  },
  {
    id: 9,
    category: 'Business Vocabulary',
    question: 'The two companies signed a _____ to clarify the terms of their strategic partnership before drafting the final contract.',
    options: [
      'Memorandum of Understanding',
      'Balance Sheet',
      'Purchase Invoice',
      'Severance Package'
    ],
    correctIndex: 0
  },
  {
    id: 10,
    category: 'Reading & Communication',
    question: 'Which closing sentence best demonstrates accountability in a client escalation email?',
    options: [
      'It was actually the IT department’s fault, not ours.',
      'I take full ownership of resolving this issue and will update you every two hours until it is fixed.',
      'Things happen, hopefully it fixes itself soon.',
      'Please stop emailing me until tomorrow.'
    ],
    correctIndex: 1
  }
];

const EXAM_DURATION_SECONDS = 300; // 5 minutes

/* =========================================================
   APPLICATION STATE
   ========================================================= */
const state = {
  isAuthenticated: false,
  user: {
    name: 'Алексей Смирнов',
    email: 'a.smirnov@linguacorp.com',
    department: 'IT & Operations',
    cefrLevel: 'B2'
  },
  completedLessons: new Set(['business-vocab', 'email-etiquette']),
  currentScreen: 'login-screen',

  // Training session state
  activeLessonId: null,
  activeCardIndex: 0,
  lessonScore: 0,
  cardAnswered: false,

  // Exam session state
  examInProgress: false,
  examCurrentIndex: 0,
  examAnswers: new Array(EXAM_QUESTIONS.length).fill(null),
  examTimeRemaining: EXAM_DURATION_SECONDS,
  examTimerId: null,
  examCompletedOnce: false,

  // Latest exam results (starts with pre-populated Q3 demo baseline)
  latestResult: {
    isBaselineDemo: true,
    score: 8,
    total: 10,
    percent: 84,
    timeSpentSeconds: 165,
    cefr: 'B2',
    passed: true,
    categories: [
      { name: 'Business Vocabulary', percent: 88 },
      { name: 'Email Etiquette', percent: 82 },
      { name: 'Corporate Grammar', percent: 74 },
      { name: 'Reading & Communication', percent: 90 }
    ],
    recommendations: [
      'Закрепите использование смешанных условных предложений (Conditionals) в модуле Corporate Grammar.',
      'Рекомендуется пройти курс Presentation Skills для выхода на уверенный уровень B2+.',
      'Ваш уровень деловой переписки (Email Etiquette) соответствует корпоративному стандарту.'
    ],
    reviewItems: []
  }
};

/* =========================================================
   DOM REFERENCES & NAVIGATION
   ========================================================= */
const SCREEN_TITLES = {
  'dashboard-screen': 'Дашборд',
  'training-screen': 'Обучение (Training)',
  'exam-screen': 'Экзамен (Assessment)',
  'results-screen': 'Результаты оценки'
};

function showScreen(screenId) {
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app-shell');

  if (screenId === 'login-screen') {
    stopExamTimer();
    appShell.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    state.currentScreen = 'login-screen';
    return;
  }

  loginScreen.classList.add('hidden');
  appShell.classList.remove('hidden');

  // Hide all workspace screens except target
  const workspaceScreens = document.querySelectorAll('#app-shell .screen');
  workspaceScreens.forEach((sec) => {
    if (sec.id === screenId) {
      sec.classList.remove('hidden');
    } else {
      sec.classList.add('hidden');
    }
  });

  state.currentScreen = screenId;

  // Update sidebar active state
  document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === screenId);
  });

  // Update topbar breadcrumb
  const topbarTitle = document.getElementById('topbar-section-name');
  if (topbarTitle) {
    topbarTitle.textContent = SCREEN_TITLES[screenId] || 'Портал';
  }

  // Close mobile sidebar if open
  closeMobileSidebar();

  // Trigger screen-specific renders
  if (screenId === 'dashboard-screen') {
    renderDashboard();
  } else if (screenId === 'training-screen') {
    if (!state.activeLessonId) {
      renderLessonsCatalog();
    }
  } else if (screenId === 'exam-screen') {
    if (!state.examInProgress) {
      showExamIntro();
    }
  } else if (screenId === 'results-screen') {
    renderResultsScreen();
  }
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-backdrop').classList.remove('hidden');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-backdrop').classList.add('hidden');
}

/* =========================================================
   AUTHENTICATION
   ========================================================= */
function authenticateUser(email) {
  const cleanEmail = (email || '').trim();
  if (cleanEmail && cleanEmail.includes('@')) {
    state.user.email = cleanEmail;
  }
  state.isAuthenticated = true;
  document.getElementById('sidebar-user-name').textContent = state.user.name;
  document.getElementById('dashboard-user-name').textContent = state.user.name;
  showScreen('dashboard-screen');
}

function initAuthListeners() {
  const loginForm = document.getElementById('login-form');
  const demoBtn = document.getElementById('demo-login-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const loginError = document.getElementById('login-error');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!email || !password) {
      loginError.textContent = 'Пожалуйста, введите корпоративный Email и пароль.';
      loginError.classList.remove('hidden');
      return;
    }

    loginError.classList.add('hidden');
    authenticateUser(email);
  });

  demoBtn.addEventListener('click', () => {
    loginError.classList.add('hidden');
    authenticateUser('a.smirnov@linguacorp.com');
  });

  logoutBtn.addEventListener('click', () => {
    state.isAuthenticated = false;
    state.examInProgress = false;
    state.activeLessonId = null;
    showScreen('login-screen');
  });
}

/* =========================================================
   DASHBOARD RENDERING
   ========================================================= */
function renderDashboard() {
  const totalLessons = MOCK_LESSONS.length;
  const completedCount = state.completedLessons.size;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  document.getElementById('dash-progress-percent').textContent = `${progressPercent}%`;
  document.getElementById('dash-progress-bar').style.width = `${progressPercent}%`;
  document.getElementById('dash-progress-detail').textContent = `${completedCount} из ${totalLessons} модулей завершено`;

  document.getElementById('dash-cefr-badge').textContent = state.user.cefrLevel;
  document.getElementById('topbar-cefr-level').textContent = `${state.user.cefrLevel} ${getCefrLabel(state.user.cefrLevel)}`;

  document.getElementById('dash-last-score').textContent = `${state.latestResult.percent}%`;
  document.getElementById('dash-last-score-label').textContent = state.latestResult.isBaselineDemo
    ? 'Диагностика Q3'
    : 'Последний экзамен';

  const examStatusEl = document.getElementById('dash-exam-status');
  const examCountEl = document.getElementById('dash-exams-count');
  const examTagEl = document.getElementById('dash-exam-tag');
  const navExamBadge = document.querySelector('.nav-item[data-target="exam-screen"] .nav-badge');

  if (state.examCompletedOnce) {
    examCountEl.textContent = '0 активных';
    examStatusEl.textContent = 'Квартальный экзамен пройден';
    examStatusEl.className = 'kpi-foot text-success';
    examTagEl.textContent = 'Выполнено';
    examTagEl.className = 'status-tag status-tag--done';
    if (navExamBadge) navExamBadge.classList.add('hidden');
  } else {
    examCountEl.textContent = '1 активный';
    examStatusEl.textContent = 'Требуется прохождение до 25 дек';
    examStatusEl.className = 'kpi-foot text-warning';
    examTagEl.textContent = 'Ожидает сдачи';
    examTagEl.className = 'status-tag status-tag--pending';
    if (navExamBadge) navExamBadge.classList.remove('hidden');
  }
}

function getCefrLabel(cefr) {
  const map = {
    'C1': 'Advanced',
    'B2+': 'Upper-Intermediate+',
    'B2': 'Upper-Intermediate',
    'B1': 'Intermediate'
  };
  return map[cefr] || 'Intermediate';
}

/* =========================================================
   TRAINING MODULE
   ========================================================= */
function renderLessonsCatalog() {
  state.activeLessonId = null;
  document.getElementById('training-catalog-view').classList.remove('hidden');
  document.getElementById('training-lesson-view').classList.add('hidden');

  const grid = document.getElementById('lessons-grid');
  grid.innerHTML = '';

  MOCK_LESSONS.forEach((lesson) => {
    const isCompleted = state.completedLessons.has(lesson.id);
    const card = document.createElement('div');
    card.className = 'lesson-catalog-card';
    card.innerHTML = `
      <div class="lesson-catalog-top">
        <span class="badge badge-navy">Уровень ${lesson.level}</span>
        <span class="status-tag ${isCompleted ? 'status-tag--done' : 'status-tag--active'}">
          ${isCompleted ? 'Пройдено' : 'Доступно'}
        </span>
      </div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <div class="lesson-catalog-meta">
        <span>Карточек: <strong>${lesson.cards.length}</strong></span>
        <span>Время: <strong>${lesson.duration}</strong></span>
      </div>
      <div class="lesson-catalog-footer">
        <button class="btn ${isCompleted ? 'btn-secondary' : 'btn-primary'} btn-sm open-lesson-btn" data-lesson-id="${lesson.id}">
          ${isCompleted ? 'Повторить урок' : 'Начать урок'}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('.open-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      startLesson(btn.dataset.lessonId);
    });
  });
}

function startLesson(lessonId) {
  const lesson = MOCK_LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return;

  state.activeLessonId = lessonId;
  state.activeCardIndex = 0;
  state.lessonScore = 0;
  state.cardAnswered = false;

  document.getElementById('training-catalog-view').classList.add('hidden');
  document.getElementById('training-lesson-view').classList.remove('hidden');
  document.getElementById('lesson-complete-card').classList.add('hidden');
  document.querySelector('.lesson-card').classList.remove('hidden');

  document.getElementById('lesson-title-badge').textContent = lesson.title;
  renderLessonCard();
}

function renderLessonCard() {
  const lesson = MOCK_LESSONS.find((l) => l.id === state.activeLessonId);
  if (!lesson) return;

  const cardData = lesson.cards[state.activeCardIndex];
  const total = lesson.cards.length;
  const currentNum = state.activeCardIndex + 1;

  state.cardAnswered = false;

  document.getElementById('lesson-card-counter').textContent = `Карточка ${currentNum} из ${total}`;
  document.getElementById('lesson-progress-bar').style.width = `${Math.round((currentNum / total) * 100)}%`;

  document.getElementById('lesson-card-context').textContent = cardData.context;
  document.getElementById('lesson-card-question').textContent = cardData.question;

  const feedbackBox = document.getElementById('lesson-feedback');
  feedbackBox.classList.add('hidden');
  feedbackBox.classList.remove('feedback-success', 'feedback-error');

  const nextBtn = document.getElementById('next-card-btn');
  nextBtn.classList.add('hidden');
  nextBtn.textContent = currentNum === total ? 'Завершить урок' : 'Следующая карточка';

  const optionsList = document.getElementById('lesson-options-list');
  optionsList.innerHTML = '';

  cardData.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.innerHTML = `<span>${optText}</span>`;
    btn.addEventListener('click', () => handleLessonAnswer(idx, btn));
    optionsList.appendChild(btn);
  });
}

function handleLessonAnswer(selectedIndex, clickedBtn) {
  if (state.cardAnswered) return;
  state.cardAnswered = true;

  const lesson = MOCK_LESSONS.find((l) => l.id === state.activeLessonId);
  const cardData = lesson.cards[state.activeCardIndex];
  const isCorrect = selectedIndex === cardData.correctIndex;

  if (isCorrect) {
    state.lessonScore += 1;
  }

  const allBtns = document.querySelectorAll('#lesson-options-list .option-btn');
  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === cardData.correctIndex) {
      btn.classList.add('is-correct');
      btn.insertAdjacentHTML('beforeend', '<span>✓</span>');
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add('is-wrong');
      btn.insertAdjacentHTML('beforeend', '<span>✕</span>');
    }
  });

  const feedbackBox = document.getElementById('lesson-feedback');
  const feedbackTitle = document.getElementById('lesson-feedback-title');
  const feedbackText = document.getElementById('lesson-feedback-text');

  feedbackBox.classList.remove('hidden');
  if (isCorrect) {
    feedbackBox.classList.add('feedback-success');
    feedbackTitle.textContent = 'Верно!';
  } else {
    feedbackBox.classList.add('feedback-error');
    feedbackTitle.textContent = 'Есть ошибка';
  }
  feedbackText.textContent = cardData.explanation;

  document.getElementById('next-card-btn').classList.remove('hidden');
}

function advanceLessonCard() {
  const lesson = MOCK_LESSONS.find((l) => l.id === state.activeLessonId);
  if (!lesson) return;

  if (state.activeCardIndex + 1 < lesson.cards.length) {
    state.activeCardIndex += 1;
    renderLessonCard();
  } else {
    // Complete lesson
    state.completedLessons.add(lesson.id);
    document.querySelector('.lesson-card').classList.add('hidden');
    const completeCard = document.getElementById('lesson-complete-card');
    completeCard.classList.remove('hidden');

    document.getElementById('lesson-complete-title').textContent = `Урок «${lesson.title}» завершен!`;
    document.getElementById('lesson-complete-summary').textContent =
      `Правильных ответов: ${state.lessonScore} из ${lesson.cards.length}. Прогресс обучения на дашборде обновлен.`;
  }
}

function initTrainingListeners() {
  document.getElementById('back-to-lessons-btn').addEventListener('click', () => {
    renderLessonsCatalog();
  });

  document.getElementById('next-card-btn').addEventListener('click', advanceLessonCard);

  document.getElementById('restart-lesson-btn').addEventListener('click', () => {
    if (state.activeLessonId) {
      startLesson(state.activeLessonId);
    }
  });

  document.getElementById('finish-to-catalog-btn').addEventListener('click', () => {
    renderLessonsCatalog();
  });

  // Quick shortcut from Dashboard to Grammar lesson
  document.getElementById('dash-open-grammar-btn').addEventListener('click', () => {
    showScreen('training-screen');
    startLesson('corporate-grammar');
  });
}

/* =========================================================
   EXAM / ASSESSMENT MODULE
   ========================================================= */
function showExamIntro() {
  stopExamTimer();
  state.examInProgress = false;
  document.getElementById('exam-intro-view').classList.remove('hidden');
  document.getElementById('exam-active-view').classList.add('hidden');
  document.getElementById('exam-total-q-spec').textContent = `${EXAM_QUESTIONS.length} вопросов`;
}

function startExam() {
  state.examInProgress = true;
  state.examCurrentIndex = 0;
  state.examAnswers = new Array(EXAM_QUESTIONS.length).fill(null);
  state.examTimeRemaining = EXAM_DURATION_SECONDS;

  document.getElementById('exam-intro-view').classList.add('hidden');
  document.getElementById('exam-active-view').classList.remove('hidden');

  updateTimerDisplay();
  startExamTimer();
  renderExamQuestion();
}

function startExamTimer() {
  stopExamTimer();
  state.examTimerId = setInterval(() => {
    state.examTimeRemaining -= 1;
    updateTimerDisplay();

    if (state.examTimeRemaining <= 0) {
      stopExamTimer();
      finishExam();
    }
  }, 1000);
}

function stopExamTimer() {
  if (state.examTimerId !== null) {
    clearInterval(state.examTimerId);
    state.examTimerId = null;
  }
}

function formatSeconds(sec) {
  const safe = Math.max(0, sec);
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  const timerBox = document.getElementById('exam-timer-box');
  const display = document.getElementById('exam-timer-display');
  display.textContent = formatSeconds(state.examTimeRemaining);

  timerBox.classList.remove('is-warning', 'is-danger');
  if (state.examTimeRemaining <= 20) {
    timerBox.classList.add('is-danger');
  } else if (state.examTimeRemaining <= 60) {
    timerBox.classList.add('is-warning');
  }
}

function renderExamQuestion() {
  const q = EXAM_QUESTIONS[state.examCurrentIndex];
  const total = EXAM_QUESTIONS.length;
  const idx = state.examCurrentIndex;

  document.getElementById('exam-q-counter').textContent = `Вопрос ${idx + 1} из ${total}`;
  document.getElementById('exam-progress-bar').style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  document.getElementById('exam-q-category').textContent = q.category;
  document.getElementById('exam-q-number-label').textContent = `Вопрос #${idx + 1}`;
  document.getElementById('exam-q-text').textContent = q.question;

  const optionsContainer = document.getElementById('exam-options-list');
  optionsContainer.innerHTML = '';

  q.options.forEach((opt, optIdx) => {
    const isSelected = state.examAnswers[idx] === optIdx;
    const label = document.createElement('label');
    label.className = `radio-option ${isSelected ? 'selected' : ''}`;

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'exam-question-option';
    radio.value = String(optIdx);
    radio.checked = isSelected;

    radio.addEventListener('change', () => {
      state.examAnswers[idx] = optIdx;
      renderExamQuestion();
    });

    const span = document.createElement('span');
    span.textContent = opt;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainer.appendChild(label);
  });

  // Navigation buttons
  document.getElementById('exam-prev-btn').disabled = idx === 0;
  const nextBtn = document.getElementById('exam-next-btn');
  const submitBtn = document.getElementById('exam-submit-btn');

  if (idx === total - 1) {
    nextBtn.classList.add('hidden');
    submitBtn.classList.remove('hidden');
  } else {
    nextBtn.classList.remove('hidden');
    submitBtn.classList.add('hidden');
  }

  renderQuestionDots();
}

function renderQuestionDots() {
  const grid = document.getElementById('exam-dots-grid');
  grid.innerHTML = '';

  EXAM_QUESTIONS.forEach((_, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'q-dot';
    btn.textContent = String(idx + 1);

    if (state.examAnswers[idx] !== null) {
      btn.classList.add('is-answered');
    }
    if (idx === state.examCurrentIndex) {
      btn.classList.add('is-current');
    }

    btn.addEventListener('click', () => {
      state.examCurrentIndex = idx;
      renderExamQuestion();
    });

    grid.appendChild(btn);
  });
}

function finishExam() {
  stopExamTimer();
  state.examInProgress = false;
  state.examCompletedOnce = true;

  const total = EXAM_QUESTIONS.length;
  let score = 0;
  const categoryStats = {};
  const reviewItems = [];

  EXAM_QUESTIONS.forEach((q, idx) => {
    const userAnswer = state.examAnswers[idx];
    const isCorrect = userAnswer === q.correctIndex;
    if (isCorrect) score += 1;

    if (!categoryStats[q.category]) {
      categoryStats[q.category] = { total: 0, correct: 0 };
    }
    categoryStats[q.category].total += 1;
    if (isCorrect) categoryStats[q.category].correct += 1;

    reviewItems.push({
      number: idx + 1,
      category: q.category,
      question: q.question,
      userAnswerText: userAnswer !== null ? q.options[userAnswer] : 'Ответ не выбран',
      correctAnswerText: q.options[q.correctIndex],
      isCorrect
    });
  });

  const percent = Math.round((score / total) * 100);
  const timeSpentSeconds = EXAM_DURATION_SECONDS - state.examTimeRemaining;
  const passed = percent >= 70;

  let cefr = 'B1';
  if (percent >= 90) cefr = 'C1';
  else if (percent >= 80) cefr = 'B2+';
  else if (percent >= 70) cefr = 'B2';

  state.user.cefrLevel = cefr;

  const categories = Object.keys(categoryStats).map((catName) => ({
    name: catName,
    percent: Math.round((categoryStats[catName].correct / categoryStats[catName].total) * 100)
  }));

  const recommendations = buildRecommendations(categories, passed, percent);

  state.latestResult = {
    isBaselineDemo: false,
    score,
    total,
    percent,
    timeSpentSeconds,
    cefr,
    passed,
    categories,
    recommendations,
    reviewItems
  };

  showScreen('results-screen');
}

function buildRecommendations(categories, passed, percent) {
  const recs = [];
  const weakCategories = categories.filter((c) => c.percent < 75);

  if (passed) {
    recs.push(`Поздравляем! Результат ${percent}% подтверждает соответствие корпоративным языковым требованиям.`);
  } else {
    recs.push(`Результат ${percent}% ниже минимального порога (70%). Рекомендуется повторное прохождение после подготовки.`);
  }

  weakCategories.forEach((cat) => {
    recs.push(`Уделите дополнительное внимание направлению «${cat.name}» (текущая точность: ${cat.percent}%).`);
  });

  if (weakCategories.length === 0) {
    recs.push('Все ключевые бизнес-компетенции пройдены ровно и уверенно. Рекомендуем модуль Presentation Skills (C1) для дальнейшего роста.');
  }

  return recs;
}

function initExamListeners() {
  document.getElementById('start-exam-btn').addEventListener('click', startExam);

  document.getElementById('exam-prev-btn').addEventListener('click', () => {
    if (state.examCurrentIndex > 0) {
      state.examCurrentIndex -= 1;
      renderExamQuestion();
    }
  });

  document.getElementById('exam-next-btn').addEventListener('click', () => {
    if (state.examCurrentIndex < EXAM_QUESTIONS.length - 1) {
      state.examCurrentIndex += 1;
      renderExamQuestion();
    }
  });

  document.getElementById('exam-submit-btn').addEventListener('click', finishExam);
  document.getElementById('exam-finish-early-btn').addEventListener('click', finishExam);
}

/* =========================================================
   RESULTS SCREEN RENDERING
   ========================================================= */
function renderResultsScreen() {
  const res = state.latestResult;

  const subtitle = document.getElementById('results-subtitle');
  subtitle.textContent = res.isBaselineDemo
    ? 'Отображается базовый отчет диагностики Q3 (пройдите текущий экзамен для обновления)'
    : 'Официальный отчет по итогам завершенного тестирования Quarterly Assessment (B2)';

  const statusBadge = document.getElementById('results-status-badge');
  const scoreCircle = document.getElementById('results-score-circle');
  const headline = document.getElementById('results-headline');
  const summaryText = document.getElementById('results-summary-text');

  if (res.passed) {
    statusBadge.textContent = 'АТТЕСТАЦИЯ СДАНА';
    statusBadge.className = 'status-tag status-tag--done';
    scoreCircle.classList.remove('is-fail');
    headline.textContent = `Отличный результат! Подтвержден уровень ${res.cefr}.`;
    summaryText.textContent = 'Вы успешно преодолели корпоративный порог аттестации (70%).';
  } else {
    statusBadge.textContent = 'ТРЕБУЕТСЯ ПЕРЕСДАЧА';
    statusBadge.className = 'status-tag status-tag--fail';
    scoreCircle.classList.add('is-fail');
    headline.textContent = `Порог 70% не достигнут (текущий уровень ${res.cefr}).`;
    summaryText.textContent = 'Пройдите рекомендованные учебные модули и повторите тестирование.';
  }

  document.getElementById('results-percent-display').textContent = `${res.percent}%`;
  document.getElementById('results-fraction-display').textContent = `${res.score} / ${res.total} баллов`;

  document.getElementById('res-points').textContent = `${res.score} из ${res.total}`;
  document.getElementById('res-accuracy').textContent = `${res.percent}%`;
  document.getElementById('res-time').textContent = formatSeconds(res.timeSpentSeconds);
  document.getElementById('res-cefr').textContent = res.cefr;

  // Render category bars
  const barsContainer = document.getElementById('results-categories-bars');
  barsContainer.innerHTML = '';

  res.categories.forEach((cat) => {
    let colorClass = 'progress-fill--blue';
    if (cat.percent >= 80) colorClass = 'progress-fill--green';
    else if (cat.percent < 60) colorClass = 'progress-fill--red';
    else if (cat.percent < 75) colorClass = 'progress-fill--amber';

    const item = document.createElement('div');
    item.className = 'competency-item';
    item.innerHTML = `
      <div class="competency-head">
        <span>${cat.name}</span>
        <strong>${cat.percent}%</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${colorClass}" style="width: ${cat.percent}%"></div>
      </div>
    `;
    barsContainer.appendChild(item);
  });

  // Render recommendations
  const recsList = document.getElementById('results-recommendations-list');
  recsList.innerHTML = '';
  res.recommendations.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    recsList.appendChild(li);
  });

  // Render question-by-question review
  const reviewCard = document.querySelector('.results-review-card');
  const reviewList = document.getElementById('results-review-list');

  if (!res.reviewItems || res.reviewItems.length === 0) {
    reviewCard.classList.add('hidden');
  } else {
    reviewCard.classList.remove('hidden');
    reviewList.innerHTML = '';

    res.reviewItems.forEach((item) => {
      const div = document.createElement('div');
      div.className = `review-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}`;
      div.innerHTML = `
        <div class="review-item-head">
          <span class="badge badge-navy">#${item.number} • ${item.category}</span>
          <span class="status-tag ${item.isCorrect ? 'status-tag--done' : 'status-tag--fail'}">
            ${item.isCorrect ? 'Верно' : 'Ошибка'}
          </span>
        </div>
        <div class="review-q-title">${item.question}</div>
        <div class="review-answers">
          <div>Ваш ответ: <strong class="${item.isCorrect ? 'text-success' : 'text-danger'}">${item.userAnswerText}</strong></div>
          ${!item.isCorrect ? `<div>Правильный ответ: <strong class="text-success">${item.correctAnswerText}</strong></div>` : ''}
        </div>
      `;
      reviewList.appendChild(div);
    });
  }
}

/* =========================================================
   GLOBAL NAVIGATION & INIT
   ========================================================= */
function initNavigationListeners() {
  // Sidebar nav items
  document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target === 'training-screen') {
        state.activeLessonId = null;
      }
      showScreen(target);
    });
  });

  // Generic data-nav buttons across screens
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      if (target === 'training-screen') {
        state.activeLessonId = null;
      }
      showScreen(target);
    });
  });

  // Retake exam button on results screen
  document.getElementById('retake-exam-btn').addEventListener('click', () => {
    state.examInProgress = false;
    showScreen('exam-screen');
  });

  // Mobile menu controls
  document.getElementById('mobile-menu-btn').addEventListener('click', openMobileSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
}

document.addEventListener('DOMContentLoaded', () => {
  initAuthListeners();
  initNavigationListeners();
  initTrainingListeners();
  initExamListeners();
  showScreen('login-screen');
});
