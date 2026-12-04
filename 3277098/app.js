(() => {
  'use strict';

  // --- SVG COMPANION RENDERER (4 Evolution Stages) ---
  function getCompanionSVG(stage, size = 76, happy = false) {
    const moodPath = happy
      ? 'M34 50C37 55 49 55 52 50'
      : 'M36 52C39 54.5 47 54.5 49 52';
    const crownLeaf = stage >= 2
      ? '<path d="M43 17C43 9.5 51 6.5 54 12C57 17.5 48.5 22 43 17Z" fill="#2D7D5E" stroke="#1E1B18" stroke-width="2"/>'
      : '<path d="M43 18C43 13 47 11 49 14C51 17 46 20 43 18Z" fill="#2D7D5E" stroke="#1E1B18" stroke-width="2"/>';
    const aura = stage >= 3
      ? '<circle cx="43" cy="45" r="34" stroke="#FF6B35" stroke-width="2" stroke-dasharray="5 5" fill="none"/>'
      : '';
    const scarf = stage >= 4
      ? '<path d="M23 58C29 63 57 63 63 58L59 66C51 69 35 69 27 66L23 58Z" fill="#2D7D5E" stroke="#1E1B18" stroke-width="2"/>'
      : '';

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 86 86" fill="none" aria-hidden="true">
        ${aura}
        <circle cx="43" cy="46" r="26" fill="#FF6B35" stroke="#1E1B18" stroke-width="2.5"/>
        ${crownLeaf}
        <ellipse cx="34" cy="43" rx="3" ry="4.2" fill="#1E1B18"/>
        <ellipse cx="52" cy="43" rx="3" ry="4.2" fill="#1E1B18"/>
        <circle cx="35" cy="41.5" r="1" fill="#FAF6EE"/>
        <circle cx="53" cy="41.5" r="1" fill="#FAF6EE"/>
        <path d="${moodPath}" stroke="#1E1B18" stroke-width="2.5" stroke-linecap="round"/>
        ${scarf}
      </svg>
    `;
  }

  // --- STATE ---
  const state = {
    step: 1,
    streak: 4,
    stage: 2,
    xp: 45,
    selectedTask: null,
    timerRunning: false,
    timerSeconds: 25 * 60,
    totalSeconds: 25 * 60,
    timerInterval: null,
    completedCycles: 0,
    artifacts: [
      'Компас ясности — за первую выгрузку головы',
      'Лист тишины — за фокус без уведомлений'
    ]
  };

  const STAGE_NAMES = {
    1: 'Искра (Зародыш)',
    2: 'Росток внимания',
    3: 'Тёплый маяк',
    4: 'Хранитель ритма'
  };

  const REWARDS_POOL = [
    {
      title: 'Искра нашла «Тёплый фонарь»',
      desc: 'Дело закрыто без надрыва. Спутник вырос и сохранил воспоминание о сегодняшнем фокусе.',
      artifact: 'Тёплый фонарь — за 25 минут чистого фокуса'
    },
    {
      title: 'Искра вырастила «Янтарный лист»',
      desc: 'Ты не утонул в 10 мелких делах, а дожал одно главное. Ритм недели укреплён.',
      artifact: 'Янтарный лист — за выбор 1 главного дела'
    },
    {
      title: 'Искра открыла «Тихую гавань»',
      desc: 'Ещё один спокойный шаг без выгорания. Щит отдыха заряжен на завтра.',
      artifact: 'Тихая гавань — за бережную серию дней'
    }
  ];

  // --- DOM REFERENCES ---
  const toastEl = document.getElementById('toast');
  const miniAvatar = document.getElementById('mini-avatar');
  const companionBigSvg = document.getElementById('companion-big-svg');
  const rewardMascotStage = document.getElementById('reward-mascot-stage');
  const simStreakCount = document.getElementById('sim-streak-count');
  const simCompanionName = document.getElementById('sim-companion-name');
  const simStageLabel = document.getElementById('sim-stage-label');
  const simXpBar = document.getElementById('sim-xp-bar');
  const companionStagePill = document.getElementById('companion-stage-pill');
  const artifactsList = document.getElementById('artifacts-list');

  const dumpInput = document.getElementById('brain-dump-input');
  const analyzeBtn = document.getElementById('analyze-dump-btn');
  const triageList = document.getElementById('triage-list');
  const startFocusBtn = document.getElementById('start-focus-step-btn');
  const focusTaskBadge = document.getElementById('focus-task-badge');

  const timerCircle = document.getElementById('timer-progress-circle');
  const timerReadout = document.getElementById('timer-readout');
  const timerHint = document.getElementById('timer-hint');
  const timerToggleBtn = document.getElementById('timer-toggle-btn');
  const timerFastForwardBtn = document.getElementById('timer-fastforward-btn');
  const timerSprout = document.getElementById('timer-sprout');

  const finishCycleBtn = document.getElementById('finish-cycle-btn');
  const resetSimBtn = document.getElementById('reset-sim-btn');

  // --- TOAST ---
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // --- RENDER COMPANION & HEADER ---
  function renderCompanion(happy = false) {
    if (miniAvatar) miniAvatar.innerHTML = getCompanionSVG(state.stage, 34, happy);
    if (companionBigSvg) companionBigSvg.innerHTML = getCompanionSVG(state.stage, 104, happy);
    if (rewardMascotStage) rewardMascotStage.innerHTML = getCompanionSVG(state.stage, 76, true);
    if (timerSprout) timerSprout.innerHTML = getCompanionSVG(state.stage, 36, happy);

    if (simStreakCount) simStreakCount.textContent = String(state.streak);
    if (simCompanionName) simCompanionName.textContent = `Искра, ур. ${state.stage}`;
    if (simStageLabel) simStageLabel.textContent = STAGE_NAMES[state.stage] || STAGE_NAMES[4];
    if (simXpBar) simXpBar.style.width = `${Math.min(100, state.xp)}%`;
    if (companionStagePill) {
      companionStagePill.textContent = `Стадия ${state.stage} из 4 — ${STAGE_NAMES[state.stage]}`;
    }
    if (artifactsList) {
      artifactsList.innerHTML = state.artifacts
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- STEPPER & TABS ---
  function goToStep(stepNum) {
    state.step = stepNum;
    document.querySelectorAll('.sim-step').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.simStep) === stepNum);
    });
    document.querySelectorAll('.step-dot').forEach((btn) => {
      const idx = Number(btn.dataset.stepJump);
      btn.classList.toggle('is-active', idx === stepNum);
      btn.classList.toggle('is-done', idx < stepNum);
    });
  }

  document.querySelectorAll('.step-dot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.stepJump);
      if (target === 2 && !triageList.children.length) {
        runAiTriage();
      }
      if ((target === 3 || target === 4) && !state.selectedTask) {
        showToast('Сначала выбери 1 главное дело на шаге 2');
        return;
      }
      goToStep(target);
    });
  });

  document.querySelectorAll('.phone-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.phoneTab;
      document.querySelectorAll('.phone-nav-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      document.querySelectorAll('.phone-tab-panel').forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.tabPanel === targetTab);
      });
    });
  });

  // --- STEP 1: BRAIN DUMP -> AI TRIAGE ---
  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      dumpInput.value = chip.dataset.preset || '';
      dumpInput.focus();
    });
  });

  function classifySphere(text) {
    const lower = text.toLowerCase();
    if (/смета|клиент|созвон|презент|прототип|rustore|фич|почт|работ/.test(lower)) return 'Работа';
    if (/прогул|врач|вод|сон|спорт|бег|здоров|тел/.test(lower)) return 'Здоровье';
    if (/книг|глав|учеб|иде|личн/.test(lower)) return 'Развитие';
    return 'Быт и порядок';
  }

  function runAiTriage() {
    const raw = (dumpInput.value || '').trim() ||
      'Ответить клиенту по смете, подготовить тезисы к созвону в 16:00, забрать посылку';
    const parts = raw
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4);

    if (parts.length === 1) {
      parts.push('Разобрать 5 входящих сообщений', 'Выйти на 15-мин прогулку');
    }

    triageList.innerHTML = '';
    state.selectedTask = null;
    startFocusBtn.disabled = true;

    parts.forEach((taskText, idx) => {
      const sphere = classifySphere(taskText);
      const isPick = idx === 0;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'triage-item';
      item.innerHTML = `
        <span class="triage-meta">
          <span>${escapeHtml(sphere)} (25 мин)</span>
          ${isPick ? '<span class="triage-ai-pick">AI советует</span>' : ''}
        </span>
        <span class="triage-title">${escapeHtml(taskText)}</span>
      `;
      item.addEventListener('click', () => {
        document.querySelectorAll('.triage-item').forEach((el) => el.classList.remove('is-selected'));
        item.classList.add('is-selected');
        state.selectedTask = taskText;
        startFocusBtn.disabled = false;
      });
      triageList.appendChild(item);

      if (isPick) {
        item.click();
      }
    });

    goToStep(2);
  }

  analyzeBtn.addEventListener('click', runAiTriage);

  startFocusBtn.addEventListener('click', () => {
    if (!state.selectedTask) return;
    focusTaskBadge.textContent = state.selectedTask;
    resetTimerState();
    goToStep(3);
  });

  // --- STEP 3: 25-MIN FOCUS TIMER ---
  const CIRCUMFERENCE = 2 * Math.PI * 72; // ~452.39

  function updateTimerUI() {
    const mins = Math.floor(state.timerSeconds / 60);
    const secs = state.timerSeconds % 60;
    timerReadout.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const progress = 1 - state.timerSeconds / state.totalSeconds;
    timerCircle.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
  }

  function stopTimerInterval() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.timerRunning = false;
  }

  function resetTimerState() {
    stopTimerInterval();
    state.timerSeconds = state.totalSeconds;
    timerToggleBtn.textContent = 'Запустить 25 мин';
    timerHint.textContent = 'Искра ждёт старта';
    updateTimerUI();
  }

  function completeFocusSession() {
    stopTimerInterval();
    state.timerSeconds = 0;
    updateTimerUI();

    state.completedCycles += 1;
    state.streak += 1;
    state.xp += 35;
    if (state.xp >= 100 && state.stage < 4) {
      state.stage += 1;
      state.xp -= 100;
    }

    const reward = REWARDS_POOL[(state.completedCycles - 1) % REWARDS_POOL.length];
    document.getElementById('reward-title').textContent = reward.title;
    document.getElementById('reward-desc').textContent = reward.desc;
    if (!state.artifacts.includes(reward.artifact)) {
      state.artifacts.unshift(reward.artifact);
    }

    const mapTodayNode = document.getElementById('map-today-node');
    const mapTodayStatus = document.getElementById('map-today-status');
    if (mapTodayNode && mapTodayStatus) {
      mapTodayNode.classList.remove('is-active');
      mapTodayNode.classList.add('is-done');
      mapTodayNode.querySelector('.node-dot').textContent = '✓';
      mapTodayStatus.textContent = `Закрыто: ${state.selectedTask}`;
    }

    renderCompanion(true);
    goToStep(4);
    showToast('Сессия 25 мин завершена! Спутник вырос.');
  }

  timerToggleBtn.addEventListener('click', () => {
    if (state.timerRunning) {
      stopTimerInterval();
      timerToggleBtn.textContent = 'Продолжить фокус';
      timerHint.textContent = 'Пауза — ритм сохранён';
      return;
    }

    state.timerRunning = true;
    timerToggleBtn.textContent = 'Пауза';
    timerHint.textContent = 'Искра в потоке вместе с тобой';
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds <= 1) {
        completeFocusSession();
      } else {
        state.timerSeconds -= 1;
        updateTimerUI();
      }
    }, 1000);
  });

  timerFastForwardBtn.addEventListener('click', () => {
    stopTimerInterval();
    timerToggleBtn.textContent = 'Идёт демо-ускорение...';
    timerHint.textContent = 'Симуляция 25 минут за 3 секунды';
    const stepDrop = Math.max(25, Math.ceil(state.timerSeconds / 24));
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds <= stepDrop) {
        completeFocusSession();
      } else {
        state.timerSeconds -= stepDrop;
        updateTimerUI();
      }
    }, 110);
  });

  // --- STEP 4: MOOD CHECK & NEXT CYCLE ---
  document.querySelectorAll('.mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach((b) => b.classList.remove('is-picked'));
      btn.classList.add('is-picked');
      showToast(`Состояние «${btn.dataset.mood}» записано в память Искры`);
    });
  });

  finishCycleBtn.addEventListener('click', () => {
    dumpInput.value = '';
    state.selectedTask = null;
    resetTimerState();
    goToStep(1);
  });

  resetSimBtn.addEventListener('click', () => {
    state.streak = 4;
    state.stage = 2;
    state.xp = 45;
    state.completedCycles = 0;
    state.selectedTask = null;
    dumpInput.value = '';
    resetTimerState();
    renderCompanion(false);
    goToStep(1);
    showToast('Симулятор сброшен к началу дня');
  });

  // Companion petting
  const SPEECHES = [
    '«Даже одно закрытое дело за 25 минут уже меняет день. Я рядом.»',
    '«Не нужно делать всё сразу. Достаточно одного честного шага.»',
    '«Если устанешь — включим Щит отдыха. Твой прогресс не сгорит.»'
  ];
  let speechIdx = 0;
  document.getElementById('companion-pet-btn').addEventListener('click', () => {
    speechIdx = (speechIdx + 1) % SPEECHES.length;
    document.getElementById('companion-speech').textContent = SPEECHES[speechIdx];
    renderCompanion(true);
  });

  // --- RETENTION LOOP MAP ---
  const RETENTION_DATA = {
    trigger: {
      badge: 'Утро (08:30–10:30)',
      title: 'Утренний ритуал без давления',
      psychology: 'Вместо тревожного пуша «У тебя 12 просроченных задач» пользователь получает мягкое приглашение выгрузить шум из головы за 40 секунд.',
      antiSlop: 'Никаких красных счётчиков долга и чувства вины на старте дня.',
      metric: 'Целевой эффект: +28% к утреннему открытию приложения (D1→D3).'
    },
    triage: {
      badge: 'AI-ядро: снятие трения',
      title: 'AI-отсев до 1 главного дела',
      psychology: 'Паралич выбора убивает действие. AI группирует поток по сферам жизни и предлагает одну посильную точку входа на 25 минут.',
      antiSlop: 'Не заставляем вручную заполнять 5 полей (тег, приоритет, дедлайн, проект).',
      metric: 'Целевой эффект: конверсия из открытия в запуск таймера вырастает в 2.1×.'
    },
    focus: {
      badge: '25 минут: механика Forest',
      title: 'Акт созидания вместо сухого таймера',
      psychology: 'Пока идёт фокус, спутник «Искра» строит/растит элемент своего мира. Выход из фокуса не наказывается «смертью дерева», а мягко ставится на паузу.',
      antiSlop: 'Без токсичного стыда за отвлечение — только поддержка возврата.',
      metric: 'Целевой эффект: до 64% пользователей доводят первую 25-мин сессию до конца.'
    },
    reward: {
      badge: 'Вечер и возврат (Finch + Duolingo)',
      title: 'Эмоциональное открытие и Щит отдыха',
      psychology: 'Вместо «+10 XP» пользователь получает артефакт дня и короткую рефлексию облегчения. Пропуск дня закрывается «Щитом отдыха» — стрик не сгорает.',
      antiSlop: 'Запрет на обнуление многодневного прогресса из-за одного сложного дня.',
      metric: 'Целевой эффект: D7 Retention растёт на +35–50% за счёт сохранённых стриков.'
    }
  };

  const retInspector = document.getElementById('ret-inspector');
  function renderRetentionInspector(key) {
    const item = RETENTION_DATA[key];
    if (!item || !retInspector) return;
    retInspector.innerHTML = `
      <div class="insp-badge-row">
        <span class="tag-pill tag-pill-warm">${escapeHtml(item.badge)}</span>
      </div>
      <h3 class="insp-title">${escapeHtml(item.title)}</h3>
      <div class="insp-block">
        <h4>Психологический механизм</h4>
        <p>${escapeHtml(item.psychology)}</p>
      </div>
      <div class="insp-block">
        <h4>Правило против формальных бейджей</h4>
        <p>${escapeHtml(item.antiSlop)}</p>
      </div>
      <div class="insp-block">
        <h4>Влияние на метрики</h4>
        <p><strong>${escapeHtml(item.metric)}</strong></p>
      </div>
    `;
  }

  document.querySelectorAll('.ret-node').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('.ret-node').forEach((n) => {
        n.classList.remove('is-active');
        n.setAttribute('aria-selected', 'false');
      });
      node.classList.add('is-active');
      node.setAttribute('aria-selected', 'true');
      renderRetentionInspector(node.dataset.retId);
    });
  });

  // --- DAU IMPACT CALCULATOR ---
  const mauSlider = document.getElementById('calc-mau');
  const d7Slider = document.getElementById('calc-d7');
  const upliftSlider = document.getElementById('calc-uplift');

  function updateCalculator() {
    const mau = Number(mauSlider.value);
    const d7 = Number(d7Slider.value);
    const uplift = Number(upliftSlider.value);

    document.getElementById('calc-mau-val').textContent = mau.toLocaleString('ru-RU');
    document.getElementById('calc-d7-val').textContent = `${d7}%`;
    document.getElementById('calc-uplift-val').textContent = `+${uplift}%`;

    const baseDau = Math.round(mau * (0.09 + d7 * 0.01));
    const newDau = Math.round(baseDau * (1 + uplift / 100));
    const delta = newDau - baseDau;
    const weeklySessions = Math.round(newDau * 0.5 * 7);

    document.getElementById('res-dau').textContent = `${baseDau.toLocaleString('ru-RU')} → ${newDau.toLocaleString('ru-RU')}`;
    document.getElementById('res-dau-delta').textContent = `+${delta.toLocaleString('ru-RU')} ежедневных пользователей`;
    document.getElementById('res-sessions').textContent = weeklySessions.toLocaleString('ru-RU');
  }

  [mauSlider, d7Slider, upliftSlider].forEach((slider) => {
    slider.addEventListener('input', updateCalculator);
  });

  // --- MOBILE DRAWER ---
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  burgerBtn.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    burgerBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // --- MODAL & FORM VALIDATION ---
  const modal = document.getElementById('brief-modal');
  document.querySelectorAll('[data-open-modal="brief-modal"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.hidden = false;
      document.getElementById('fb-name').focus();
    });
  });

  modal.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.hidden = true;
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
  });

  document.getElementById('feedback-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('fb-name');
    const commentInput = document.getElementById('fb-comment');
    if (!nameInput.value.trim() || !commentInput.value.trim()) {
      showToast('Заполни имя и комментарий перед отправкой');
      return;
    }
    modal.hidden = true;
    e.target.reset();
    showToast('Комментарий зафиксирован! Готовы к Этапу 2.');
  });

  // --- INIT ---
  renderCompanion(false);
  updateTimerUI();
  renderRetentionInspector('trigger');
  updateCalculator();
})();
