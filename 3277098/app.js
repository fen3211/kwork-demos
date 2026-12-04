(() => {
  'use strict';

  const state = {
    view: 'core',
    phoneStep: 1,
    streak: 12,
    energy: 140,
    stage: 2,
    task: 'Разобрать завал по работе',
    selectedMicroStep: 0,
    timerSeconds: 25 * 60,
    totalSeconds: 25 * 60,
    timerRunning: false,
    speedMultiplier: 1,
    timerInterval: null,
    retentionDay: 1,
  };

  const AI_BREAKDOWNS = {
    'Разобрать завал по работе': [
      { text: 'Выписать 3 срочных дела на лист', mins: '5 мин' },
      { text: 'Закрыть самую мелкую задачу за раз', mins: '15 мин' },
      { text: 'Ответить на 2 зависших сообщения', mins: '5 мин' },
    ],
    'Подготовить отчёт за квартал': [
      { text: 'Собрать 3 ключевые цифры в таблицу', mins: '10 мин' },
      { text: 'Написать черновик выводов (4 строки)', mins: '10 мин' },
      { text: 'Сверить графики и отправить', mins: '5 мин' },
    ],
    'Навести порядок на столе и в почте': [
      { text: 'Убрать всё лишнее со стола в 1 коробку', mins: '5 мин' },
      { text: 'Архивировать 15 старых писем', mins: '15 мин' },
      { text: 'Поставить стакан воды рядом', mins: '5 мин' },
    ],
  };

  const REWARDS = [
    {
      title: 'Совёнок нашёл тёплый фонарик',
      desc: '«Ты не отложил важное на завтра. Росток на голове стал ярче!»',
    },
    {
      title: 'Открытие: тихая библиотека',
      desc: '«Мы вдвоём убрали шум. Ещё один спокойный шаг к новой стадии!»',
    },
    {
      title: 'Найден золотой песок для часов',
      desc: '«Время сегодня работало на тебя, а не против. Серия растёт!»',
    },
  ];

  const EVOLUTION_STAGES = {
    1: { name: 'Яйцо-росток', quote: '«Внутри тепло. Сделай один короткий фокус, чтобы я проклюнулся!»', scale: 0.88, mood: 'Дремлет' },
    2: { name: 'Любопытный совёнок', quote: '«Когда ты фокусируешься хотя бы на 15 минут, мой росток тянется к свету.»', scale: 1.0, mood: 'Любопытный' },
    3: { name: 'Хранитель часов', quote: '«Я уже умею беречь твои 25-минутные спринты от прокрастинации.»', scale: 1.06, mood: 'Собранный' },
    4: { name: 'Лесной навигатор', quote: '«Большие задачи больше не пугают — мы режем их на спокойные шаги.»', scale: 1.11, mood: 'Уверенный' },
    5: { name: 'Мудрый филин', quote: '«30 дней ритма. Твои дела идут ровно, а каждый день прожит не зря!»', scale: 1.16, mood: 'В потоке' },
  };

  const SVG_ICONS = {
    lamp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    compass: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    map: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
    circle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg>',
  };

  const DISCOVERIES = [
    { icon: SVG_ICONS.lamp, title: 'Тёплый фонарик', desc: 'Открывается после первого 25-минутного фокуса', minStage: 1 },
    { icon: SVG_ICONS.clock, title: 'Песочные часы ритма', desc: 'Появляются на 2-й стадии за серию 3+ дня', minStage: 2 },
    { icon: SVG_ICONS.compass, title: 'Компас без тревоги', desc: 'Награда за 5 выгруженных и завершённых задач', minStage: 3 },
    { icon: SVG_ICONS.map, title: 'Карта лесных троп', desc: 'Открывается на 14-й день регулярного возвращения', minStage: 4 },
  ];

  const RETENTION_DAYS = {
    1: {
      tag: 'День 1: Анти-барьер',
      title: 'Вход за 15 секунд и первая микро-победа',
      text: 'Пользователь не заполняет анкету на 10 экранов. Он сразу выгружает тревожную мысль, AI дробит её на 3 шага, и через 2 минуты совёнок уже реагирует на действие.',
      hook: 'Триггер возврата: лёгкое вечернее напоминание «Совёнок ждёт 1 короткий шаг перед сном».',
    },
    7: {
      tag: 'День 7: Эмоциональная привязанность',
      title: 'Первая эволюция компаньона и артефакт',
      text: 'На 7-й день заканчивается эффект новизны. В этот момент совёнок переходит на новую стадию и приносит уникальное открытие с историей — не сухой бейдж.',
      hook: 'Триггер возврата: Live Activity на экране блокировки показывает прогресс роста в реальном времени.',
    },
    14: {
      tag: 'День 14: Защита от срыва',
      title: 'Заморозка серии без чувства вины',
      text: 'Пропуск одного дня — главная причина отвала. Вместо обнуления и красного креста совёнок укрывается пледом и предлагает мягкий 5-минутный «восстановительный шаг».',
      hook: 'Триггер возврата: «Ничего страшного, серия под щитом. Разберём одну мелочь за 5 минут?»',
    },
    30: {
      tag: 'День 30: Долгосрочный ритуал',
      title: 'Сезонные экспедиции и личная история',
      text: 'Через месяц у пользователя накапливается карта открытий и своя летопись сделанных дел — видно, что месяц прошёл «НЕ ЗРЯ».',
      hook: 'Триггер возврата: ежемесячный визуальный отчёт со всеми открытиями.',
    },
  };

  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `view-${viewName}`);
    });
    document.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setPhoneStep(step) {
    state.phoneStep = step;
    document.querySelectorAll('.phone-step').forEach((el) => {
      el.classList.toggle('is-active', el.id === `pstep-${step}`);
    });
    const stepCounter = document.getElementById('phone-step-counter');
    if (stepCounter) stepCounter.textContent = `Шаг ${step} из 4`;
    document.querySelectorAll('.route-node').forEach((node) => {
      node.classList.toggle('is-active', Number(node.dataset.jumpStep) === step);
    });

    const island = document.getElementById('island-status');
    if (step === 1) island.textContent = 'AI готов';
    if (step === 2) island.textContent = '3 шага готовы';
    if (step === 3) island.textContent = 'Фокус идёт';
    if (step === 4) island.textContent = 'Рост +25';
  }

  function renderMicroSteps() {
    const container = document.getElementById('micro-steps');
    const titleEl = document.getElementById('ai-task-title');
    titleEl.textContent = state.task;

    const steps = AI_BREAKDOWNS[state.task] || [
      { text: `Сформулировать первый шаг для «${state.task.slice(0, 22)}»`, mins: '5 мин' },
      { text: 'Сделать основной 15-минутный рывок без отвлечений', mins: '15 мин' },
      { text: 'Зафиксировать итог и похвалить себя', mins: '5 мин' },
    ];

    container.innerHTML = steps
      .map(
        (item, idx) => `
      <button type="button" class="micro-step-item ${idx === state.selectedMicroStep ? 'is-selected' : ''}" data-midx="${idx}">
        <span class="micro-check" aria-hidden="true">${idx === state.selectedMicroStep ? SVG_ICONS.check : SVG_ICONS.circle}</span>
        <span>${item.text}</span>
        <span class="micro-time">${item.mins}</span>
      </button>
    `
      )
      .join('');

    container.querySelectorAll('.micro-step-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedMicroStep = Number(btn.dataset.midx);
        renderMicroSteps();
      });
    });
  }

  function updateTimerUI() {
    const formatted = formatTime(state.timerSeconds);
    const pct = Math.min(100, Math.round(((state.totalSeconds - state.timerSeconds) / state.totalSeconds) * 100));

    document.getElementById('focus-clock').textContent = formatted;
    document.getElementById('focus-progress-fill').style.width = `${pct}%`;

    document.getElementById('lw-timer-val').textContent = formatted;
    document.getElementById('lw-bar-fill').style.width = `${pct}%`;
    document.getElementById('lw-pulse').classList.toggle('is-running', state.timerRunning);
    document.getElementById('lw-focus-label').textContent = state.timerRunning ? `Фокус ${formatted}` : 'Фокус 25:00';
    document.getElementById('lw-focus-sub').textContent = state.timerRunning
      ? `Идёт шаг (×${state.speedMultiplier})`
      : 'Готов к запуску';
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
    updateTimerUI();
  }

  function completeFocusSession() {
    stopTimer();
    state.streak += 1;
    state.energy += 25;
    if (state.energy >= 200 && state.stage < 5) {
      state.stage += 1;
    }

    const reward = REWARDS[state.streak % REWARDS.length];
    document.getElementById('reward-title').textContent = reward.title;
    document.getElementById('reward-desc').textContent = reward.desc;
    document.getElementById('reward-streak').textContent = `${state.streak} дн.`;

    syncGlobalTelemetry();
    setPhoneStep(4);
  }

  function startFocusTimer() {
    stopTimer();
    state.timerSeconds = state.totalSeconds;
    state.timerRunning = true;
    state.speedMultiplier = 1;
    document.getElementById('btn-toggle-timer').textContent = 'Пауза';
    document.getElementById('btn-speed-timer').textContent = 'Ускорить ×60';

    const steps = AI_BREAKDOWNS[state.task];
    const stepText = steps ? steps[state.selectedMicroStep]?.text : state.task;
    document.getElementById('focus-step-name').textContent = `Шаг ${state.selectedMicroStep + 1}: ${stepText}`;

    setPhoneStep(3);
    updateTimerUI();

    state.timerInterval = setInterval(() => {
      if (!state.timerRunning) return;
      state.timerSeconds = Math.max(0, state.timerSeconds - state.speedMultiplier);
      updateTimerUI();
      if (state.timerSeconds <= 0) {
        completeFocusSession();
      }
    }, 1000);
  }

  function syncGlobalTelemetry() {
    document.getElementById('top-streak').textContent = state.streak;
    document.getElementById('top-energy').textContent = state.energy;
    document.getElementById('lw-streak-days').textContent = state.streak;
    document.getElementById('lw-stage-num').textContent = state.stage;
    document.getElementById('lw-mood').textContent = EVOLUTION_STAGES[state.stage].mood;
    renderEvolution();
  }

  function renderEvolution() {
    const info = EVOLUTION_STAGES[state.stage];
    document.getElementById('evo-stage-badge').textContent = `Стадия ${state.stage} из 5`;
    document.getElementById('evo-name').textContent = info.name;
    document.getElementById('evo-quote').textContent = info.quote;
    document.getElementById('evo-mascot-img').style.transform = `scale(${info.scale})`;

    const xpCap = state.stage * 100;
    const xpPct = Math.min(100, Math.round((state.energy / xpCap) * 100));
    document.getElementById('evo-xp-label').textContent = `${state.energy} / ${xpCap} ед.`;
    document.getElementById('evo-meter-fill').style.width = `${xpPct}%`;

    document.querySelectorAll('.stage-pill').forEach((pill) => {
      pill.classList.toggle('is-active', Number(pill.dataset.stage) === state.stage);
    });

    const list = document.getElementById('discoveries-list');
    list.innerHTML = DISCOVERIES.map((d) => {
      const unlocked = state.stage >= d.minStage;
      return `
        <div class="discovery-row ${unlocked ? '' : 'is-locked'}">
          <div class="discovery-ico" aria-hidden="true">${unlocked ? d.icon : SVG_ICONS.lock}</div>
          <div>
            <div class="discovery-title">${d.title}</div>
            <div class="discovery-desc">${unlocked ? d.desc : `Откроется на стадии ${d.minStage}`}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderRetentionDetail() {
    const data = RETENTION_DAYS[state.retentionDay];
    const panel = document.getElementById('ret-detail-panel');
    panel.innerHTML = `
      <span class="ret-detail-tag">${data.tag}</span>
      <h3 class="ret-detail-title">${data.title}</h3>
      <p class="ret-detail-text">${data.text}</p>
      <div class="ret-hook-box">${data.hook}</div>
    `;
    document.querySelectorAll('.ret-day').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.rday) === state.retentionDay);
    });
  }

  function recalcRetention() {
    let boost = 0;
    document.querySelectorAll('#ret-toggles input[type="checkbox"]').forEach((cb) => {
      if (cb.checked) boost += Number(cb.dataset.boost || 0);
    });
    const d30 = 9 + boost;
    const d14 = Math.min(82, 17 + boost);
    const d7 = Math.min(90, 29 + boost);

    document.getElementById('ret-d30-val').textContent = `${d30}%`;
    document.getElementById('ret-delta-val').textContent = `+${boost} п.п. к базе`;
    document.getElementById('val-d7').textContent = `${d7}%`;
    document.getElementById('bar-d7').style.width = `${d7}%`;
    document.getElementById('val-d14').textContent = `${d14}%`;
    document.getElementById('bar-d14').style.width = `${d14}%`;
    document.getElementById('val-d30').textContent = `${d30}%`;
    document.getElementById('bar-d30').style.width = `${d30}%`;
  }

  function bindEvents() {
    document.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('btn-jump-sim').addEventListener('click', () => {
      const phone = document.getElementById('phone-frame');
      phone.classList.add('is-focused');
      phone.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('task-input').focus();
    });

    document.getElementById('btn-fast-demo').addEventListener('click', () => {
      renderMicroSteps();
      startFocusTimer();
      state.speedMultiplier = 180;
      document.getElementById('btn-speed-timer').textContent = '×180 Демо';
    });

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        state.task = chip.dataset.task;
        document.getElementById('task-input').value = state.task;
      });
    });

    document.getElementById('task-input').addEventListener('input', (e) => {
      state.task = e.target.value.trim() || 'Сделать первый спокойный шаг';
    });

    document.getElementById('btn-ai-split').addEventListener('click', () => {
      const inputVal = document.getElementById('task-input').value.trim();
      if (inputVal) state.task = inputVal;
      state.selectedMicroStep = 0;
      renderMicroSteps();
      setPhoneStep(2);
    });

    document.getElementById('btn-back-1').addEventListener('click', () => setPhoneStep(1));
    document.getElementById('btn-start-focus').addEventListener('click', startFocusTimer);

    document.getElementById('btn-toggle-timer').addEventListener('click', () => {
      state.timerRunning = !state.timerRunning;
      document.getElementById('btn-toggle-timer').textContent = state.timerRunning ? 'Пауза' : 'Продолжить';
      updateTimerUI();
    });

    document.getElementById('btn-speed-timer').addEventListener('click', () => {
      state.speedMultiplier = state.speedMultiplier === 1 ? 60 : 1;
      document.getElementById('btn-speed-timer').textContent = state.speedMultiplier === 60 ? 'Обычная ×1' : 'Ускорить ×60';
      updateTimerUI();
    });

    document.getElementById('btn-finish-now').addEventListener('click', completeFocusSession);

    document.getElementById('btn-new-cycle').addEventListener('click', () => {
      stopTimer();
      state.timerSeconds = state.totalSeconds;
      updateTimerUI();
      setPhoneStep(1);
    });

    document.querySelectorAll('.route-node').forEach((node) => {
      node.addEventListener('click', () => {
        const target = Number(node.dataset.jumpStep);
        if (target === 2) renderMicroSteps();
        if (target === 3) {
          startFocusTimer();
          return;
        }
        if (target === 4) {
          completeFocusSession();
          return;
        }
        stopTimer();
        setPhoneStep(target);
      });
    });

    document.querySelectorAll('.stage-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.stage = Number(pill.dataset.stage);
        syncGlobalTelemetry();
      });
    });

    document.getElementById('btn-feed-companion').addEventListener('click', () => {
      state.energy += 30;
      if (state.energy >= state.stage * 100 && state.stage < 5) {
        state.stage += 1;
      }
      syncGlobalTelemetry();
    });

    document.querySelectorAll('.ret-day').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.retentionDay = Number(btn.dataset.rday);
        renderRetentionDetail();
      });
    });

    document.querySelectorAll('#ret-toggles input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', recalcRetention);
    });
  }

  bindEvents();
  syncGlobalTelemetry();
  renderRetentionDetail();
  recalcRetention();
  updateTimerUI();
})();
