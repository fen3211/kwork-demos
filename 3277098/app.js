(function () {
  'use strict';

  const RING_CIRCUMFERENCE = 2 * Math.PI * 76;
  const TOTAL_FOCUS_SECONDS = 25 * 60;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Optional Tactile Web Audio Feedback ────────────────────────────────────
  let soundEnabled = true;
  let audioCtx = null;

  function playTone(freq, duration, type, gainValue, delaySeconds) {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime + (delaySeconds || 0);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainValue || 0.06, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Audio playback is optional and non-blocking
    }
  }

  function playClick() {
    playTone(520, 0.07, 'triangle', 0.04, 0);
  }

  function playStepCheck(index) {
    const notes = [523.25, 659.25, 783.99];
    playTone(notes[index % notes.length], 0.14, 'sine', 0.055, 0);
  }

  function playCelebration() {
    playTone(523.25, 0.18, 'triangle', 0.06, 0);
    playTone(659.25, 0.2, 'triangle', 0.06, 0.1);
    playTone(783.99, 0.3, 'sine', 0.065, 0.2);
  }

  // ── Domain Data ────────────────────────────────────────────────────────────
  const TASK_PRESETS = {
    inbox: {
      title: 'Разобрать 200 писем',
      steps: [
        { text: 'Удалить рассылки и уведомления по фильтру за 5 минут', mins: 5 },
        { text: 'Ответить на 5 самых коротких писем от живых людей', mins: 12 },
        { text: 'Сложить остальное в папку «На потом» без чувства вины', mins: 8 }
      ],
      gentleSteps: [
        { text: 'Открыть почту и удалить ровно 15 лишних рассылок', mins: 4 },
        { text: 'Отметить звёздочкой только 2 действительно важных письма', mins: 9 },
        { text: 'Ответить на одно письмо и закрыть вкладку', mins: 12 }
      ],
      reflection: '«Ты боялся открывать почту два дня, а порядок начался с первых пяти минут. Голова стала заметно тише.»'
    },
    report: {
      title: 'Начать отчёт с нуля',
      steps: [
        { text: 'Создать файл и выписать 3 грубых заголовка без редактуры', mins: 5 },
        { text: 'Накидать черновые тезисы и цифры в первый раздел', mins: 13 },
        { text: 'Оставить заметку, с какой фразы продолжить завтра', mins: 7 }
      ],
      gentleSteps: [
        { text: 'Открыть чистый документ и дать ему простое рабочее имя', mins: 3 },
        { text: 'Написать 5 коротких мыслей списком, как другу в чате', mins: 12 },
        { text: 'Подсветить один абзац, которым уже можно гордиться', mins: 10 }
      ],
      reflection: '«Чистый лист перестал пугать в ту секунду, когда на нём появилась первая черновая строчка.»'
    },
    room: {
      title: 'Убраться в комнате',
      steps: [
        { text: 'Собрать кружки, бумаги и лишние вещи с рабочего стола', mins: 6 },
        { text: 'Разложить одежду в одну аккуратную стопку или корзину', mins: 11 },
        { text: 'Протереть стол и проветрить комнату перед отдыхом', mins: 8 }
      ],
      gentleSteps: [
        { text: 'Освободить только один угол стола — ради чистого взгляда', mins: 5 },
        { text: 'Убрать вещи, которые лежат прямо на виду', mins: 12 },
        { text: 'Поставить таймер на паузу и выпить стакан воды в порядке', mins: 8 }
      ],
      reflection: '«Даже один чистый стол меняет ощущение всего вечера. Пространство вокруг тебя теперь дышит.»'
    },
    study: {
      title: 'Выучить сложную тему',
      steps: [
        { text: 'Прочитать один короткий раздел и выделить 3 ключевых термина', mins: 7 },
        { text: 'Пересказать суть своими словами в 4 строчках заметки', mins: 12 },
        { text: 'Придумать один простой вопрос для самопроверки завтра', mins: 6 }
      ],
      gentleSteps: [
        { text: 'Открыть конспект и просмотреть только подзаголовки', mins: 5 },
        { text: 'Разобрать один самый понятный пример из темы', mins: 12 },
        { text: 'Записать, что именно стало яснее за эти минуты', mins: 8 }
      ],
      reflection: '«Сложная тема сдаётся не штурмом, а спокойным разбором. Сегодня ты сделал самую трудную часть — вошёл в неё.»'
    }
  };

  function buildCustomBreakdown(rawTask, isGentle) {
    const clean = rawTask.trim() || 'Сдвинуть важное дело с места';
    if (isGentle) {
      return {
        title: clean,
        steps: [
          { text: 'Подготовить рабочее место и открыть всё нужное для задачи «' + clean + '»', mins: 4 },
          { text: 'Сделать самый маленький черновой фрагмент без стремления к идеалу', mins: 13 },
          { text: 'Зафиксировать результат и наметить мягкую точку входа на следующий раз', mins: 8 }
        ],
        reflection: '«Задача «' + clean + '» перестала быть тяжёлым облаком. Ты уже внутри движения — это главное.»'
      };
    }
    return {
      title: clean,
      steps: [
        { text: 'Определить один видимый итог по задаче «' + clean + '» на ближайшие 25 минут', mins: 5 },
        { text: 'Пройти центральный черновой кусок, не отвлекаясь на мелкую правку', mins: 14 },
        { text: 'Закрепить сделанное и спокойно закрыть сессию', mins: 6 }
      ],
      reflection: '«Ты перевёл «' + clean + '» из тревожных мыслей в реальный шаг. Время потрачено не зря.»'
    };
  }

  const EVOLUTION_STAGES = [
    {
      name: 'Зёрнышко',
      reqSessions: 0,
      mood: 'Любопытный',
      baseEnergy: 42,
      stamina: '1 спокойная сессия в день',
      perk: 'Тёплая заметка после дела',
      desc: 'Совёнок только проснулся и знакомится с твоим темпом. Первая короткая задача уже даёт живой росток.',
      quote: '«Не нужно геройствовать с первого дня. Достаточно перевернуть часы один раз.»',
      petMood: 'Довольно щурится',
      petQuote: '«Мягко и тепло! Похоже, мы отлично сработаемся.»'
    },
    {
      name: 'Два листка',
      reqSessions: 1,
      mood: 'Воодушевлённый',
      baseEnergy: 64,
      stamina: '2 сессии + 1 щит отдыха',
      perk: 'Авто-щит на трудный день',
      desc: 'Росток окреп, а золотые песочные часы светятся ровнее. Совёнок уже знает, когда лучше предложить короткий шаг.',
      quote: '«Два листка выросли не от гонки, а от одного спокойного фокуса. Держим этот ритм.»',
      petMood: 'Сияет от радости',
      petQuote: '«Листочки шелестят! Я уже берегу твой щит на случай усталого дня.»'
    },
    {
      name: 'Ветвистый побег',
      reqSessions: 3,
      mood: 'Уверенный',
      baseEnergy: 78,
      stamina: '3 сессии + режим «Тихий день»',
      perk: 'Мягкий шаг за 3 минуты',
      desc: 'Над головой крепнет живой стебель с первым бутоном. Привычка возвращаться перестаёт требовать силы воли.',
      quote: '«Даже если сегодня мало сил, трёхминутный шаг оставит нашу тропинку открытой.»',
      petMood: 'Спокойно мурлычет',
      petQuote: '«Бутон вот-вот раскроется. Спасибо, что возвращаешься без спешки.»'
    },
    {
      name: 'Цветущая крона',
      reqSessions: 7,
      mood: 'Вдохновлённый',
      baseEnergy: 91,
      stamina: 'Устойчивый ритм + вечерний фонарь',
      perk: 'Тёплый фонарь поляны',
      desc: 'Вокруг ростка распускаются медовые цветы, а вечером на поляне зажигается янтарный фонарик спокойных побед.',
      quote: '«Посмотри, сколько дел сдвинулось без надрыва. Вечерний фонарь горит для тебя.»',
      petMood: 'Греется в лучах',
      petQuote: '«Цветы пахнут медовым чаем. Ты создал место, куда приятно возвращаться.»'
    },
    {
      name: 'Хранитель ритма',
      reqSessions: 14,
      mood: 'В потоке',
      baseEnergy: 100,
      stamina: 'Свой темп + двойной запас щитов',
      perk: 'Сезонная поляна и капсула месяца',
      desc: 'Полная сияющая крона и золотой компас времени. Совёнок хранит историю твоих спокойных шагов и бережёт баланс.',
      quote: '«Настоящий ритм — это не идеальная прямая, а умение бережно продолжать.»',
      petMood: 'Светлое спокойствие',
      petQuote: '«Компас показывает ровно на твой комфорт. Всё самое важное уже в пути.»'
    }
  ];

  const HORIZON_DATA = {
    7: {
      badge: 'Горизонт 7 дней: Мягкий разгон',
      title: 'Первая неделя без выгорания',
      desc: 'На первой неделе важно снять страх ошибки. Один щит отдыха автоматически страхует среду, чтобы возвращение в четверг было лёгким.',
      pattern: ['focus', 'focus', 'shield', 'focus', 'quiet', 'focus', 'focus'],
      unlocks: [
        'Переход совёнка на стадию «Два листка» после первых сессий',
        '1 бесплатный щит отдыха — пропуск не обнуляет серию',
        'Первая личная заметка дня в дневнике поляны'
      ]
    },
    14: {
      badge: 'Горизонт 14 дней: Устойчивый ритм',
      title: 'Две недели с «Тихим днём»',
      desc: 'Когда стартовый энтузиазм спадает на 8–10 день, включается 3-минутный режим «Тихий день» — он держит нить привычки без давления.',
      pattern: [
        'focus', 'focus', 'quiet', 'focus', 'shield', 'focus', 'focus',
        'quiet', 'focus', 'focus', 'shield', 'focus', 'quiet', 'focus'
      ],
      unlocks: [
        'Стадия «Ветвистый побег» и адаптивный шаг на 3 минуты',
        'Вечерний фонарь зажигается после каждой спокойной недели',
        'Капсула двух недель: короткий рассказ о том, что ты сдвинул'
      ]
    },
    30: {
      badge: 'Горизонт 30 дней: Своя экосистема',
      title: 'Месяц живого спокойного фокуса',
      desc: 'За месяц формируется честный ритм с реальными выходными, тихими днями и глубокими сессиями. Поляна компаньона расцветает вместе с тобой.',
      pattern: [
        'focus', 'focus', 'quiet', 'focus', 'shield', 'focus', 'focus',
        'focus', 'quiet', 'focus', 'focus', 'shield', 'rest', 'focus',
        'focus', 'focus', 'quiet', 'focus', 'focus', 'shield', 'focus',
        'quiet', 'focus', 'focus', 'focus', 'shield', 'focus', 'quiet',
        'focus', 'focus'
      ],
      unlocks: [
        'Стадия «Хранитель ритма» с золотым компасом и цветущей поляной',
        'Двойной запас щитов отдыха на загруженные рабочие недели',
        'Итоговая капсула месяца с сохранёнными шёпотами совёнка'
      ]
    }
  };

  const ENERGY_MODES = {
    low: {
      name: 'Микро-шаг на 3 минуты',
      time: '03:00',
      task: 'Открыть документ, написать ровно одно предложение и закрыть с чистой совестью.',
      reward: 'Награда: серия сохраняется, совёнок оставляет тёплую записку на вечер.'
    },
    mid: {
      name: 'Спокойный подход на 15 минут',
      time: '15:00',
      task: 'Пройти два из трёх микро-шагов в ровном темпе и зафиксировать точку продолжения.',
      reward: 'Награда: +14% энергии поляны и половина заряда нового щита отдыха.'
    },
    high: {
      name: 'Полный цикл на 25 минут',
      time: '25:00',
      task: 'Закрыть все три шага задачи за один глубокий подход без лишних переключений.',
      reward: 'Награда: ускоренный рост совёнка, +1 полный щит отдыха и редкая заметка дня.'
    }
  };

  const ARTIFACTS = {
    whisper: {
      title: 'Шёпот после сессии',
      text: 'Вместо обезличенного «+50 XP» совёнок запоминает, с какой именно задачей ты справился, и оставляет короткую человечную мысль в дневнике дня.',
      sample: '«Ты боялся открывать почту два дня, а разобрал главное за 14 минут. Вечер теперь твой.»',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 18L4 21L8 19.5C9.2 19.8 10.6 20 12 20C16.97 20 21 16.42 21 12C21 7.58 16.97 4 12 4C7.03 4 3 7.58 3 12C3 14.3 4.06 16.38 5.78 17.85" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 11.5H15.5M8.5 14.5H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    lantern: {
      title: 'Тёплый фонарь поляны',
      text: 'Когда ты заканчиваешь вечернюю задачу, рядом с совёнком загорается мягкий янтарный свет — видимый знак, что день прожит не зря.',
      sample: '«Фонарь горит мягким золотом 4-й вечер подряд. Пора переключиться на отдых.»',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 5H15M10 5V3.5C10 3.22 10.22 3 10.5 3H13.5C13.78 3 14 3.22 14 3.5V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="7" y="5" width="10" height="13" rx="4" stroke="currentColor" stroke-width="2"/><path d="M12 9V14M10 11.5H14" stroke="#C77E14" stroke-width="2" stroke-linecap="round"/><path d="M9 21H15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    capsule: {
      title: 'Капсула спокойных побед',
      text: 'В воскресенье приложение собирает не график продуктивности, а тёплую карточку из 3–5 дел, которые раньше казались тяжёлыми.',
      sample: '«За эту неделю ты разобрал почту, начал отчёт и 2 раза выбрал Тихий день вместо выгорания.»',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="15" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8 3V7M16 3V7M4 10H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 14.5L11 16.5L15.5 12" stroke="#357A38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    }
  };

  // ── App State ──────────────────────────────────────────────────────────────
  const state = {
    selectedPreset: 'inbox',
    gentleMode: false,
    currentTask: TASK_PRESETS.inbox.title,
    currentBreakdown: TASK_PRESETS.inbox,
    checkedSteps: [false, false, false],
    timerSeconds: TOTAL_FOCUS_SECONDS,
    timerRunning: false,
    timerId: null,
    fastSkipId: null,

    sessionsCompleted: 0,
    streakDays: 4,
    shieldsCount: 1,
    companionStageIndex: 0,
    viewingStageIndex: 0,
    bonusEnergy: 0,

    activeHorizon: 7,
    horizonStates: {
      7: HORIZON_DATA[7].pattern.slice(),
      14: HORIZON_DATA[14].pattern.slice(),
      30: HORIZON_DATA[30].pattern.slice()
    }
  };

  // ── DOM References ─────────────────────────────────────────────────────────
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const iconSoundOn = soundToggleBtn.querySelector('.icon-sound-on');
  const iconSoundOff = soundToggleBtn.querySelector('.icon-sound-off');

  const heroStageBadge = document.getElementById('hero-stage-badge');
  const heroShieldCount = document.getElementById('hero-shield-count');
  const heroOwlSpeech = document.getElementById('hero-owl-speech');
  const heroMoodLabel = document.getElementById('hero-mood-label');
  const heroEnergyFill = document.getElementById('hero-energy-fill');
  const heroEnergyPct = document.getElementById('hero-energy-pct');
  const phoneStreakDays = document.getElementById('phone-streak-days');

  const stepperItems = Array.from(document.querySelectorAll('.loop-step'));
  const panelUnload = document.getElementById('sim-step-unload');
  const panelBreakdown = document.getElementById('sim-step-breakdown');
  const panelFocus = document.getElementById('sim-step-focus');
  const panelReward = document.getElementById('sim-step-reward');

  const taskChips = Array.from(document.querySelectorAll('.task-chip'));
  const unloadForm = document.getElementById('unload-form');
  const taskInput = document.getElementById('task-input');
  const simSessionCount = document.getElementById('sim-session-count');

  const breakdownTaskTitle = document.getElementById('breakdown-task-title');
  const breakdownSubtitle = document.getElementById('breakdown-subtitle');
  const gentleModeBtn = document.getElementById('gentle-mode-btn');
  const aiThinking = document.getElementById('ai-thinking');
  const breakdownList = document.getElementById('breakdown-list');
  const startFocusBtn = document.getElementById('start-focus-btn');
  const backToUnloadBtn = document.getElementById('back-to-unload-btn');

  const focusTaskName = document.getElementById('focus-task-name');
  const focusStateTag = document.getElementById('focus-state-tag');
  const timerDisplay = document.getElementById('timer-display');
  const timerCaption = document.getElementById('timer-caption');
  const timerRingProgress = document.getElementById('timer-ring-progress');
  const focusChecklist = document.getElementById('focus-checklist');
  const pauseTimerBtn = document.getElementById('pause-timer-btn');
  const fastSkipBtn = document.getElementById('fast-skip-btn');

  const rewardBurst = document.getElementById('reward-burst');
  const rewardHeadline = document.getElementById('reward-headline');
  const rewardSubline = document.getElementById('reward-subline');
  const rewardStageTitle = document.getElementById('reward-stage-title');
  const rewardStageNote = document.getElementById('reward-stage-note');
  const rewardShieldNote = document.getElementById('reward-shield-note');
  const rewardReflectionText = document.getElementById('reward-reflection-text');
  const saveNoteBtn = document.getElementById('save-note-btn');
  const nextCycleBtn = document.getElementById('next-cycle-btn');
  const jumpEvolutionBtn = document.getElementById('jump-evolution-btn');

  // Evolution Explorer refs
  const stageNodes = Array.from(document.querySelectorAll('.stage-node'));
  const terrariumStage = document.getElementById('terrarium-stage');
  const terrariumSvgHost = document.getElementById('terrarium-svg-host');
  const petOwlBtn = document.getElementById('pet-owl-btn');
  const waterSproutBtn = document.getElementById('water-sprout-btn');
  const evoStageTitle = document.getElementById('evo-stage-title');
  const evoStageUnlock = document.getElementById('evo-stage-unlock');
  const evoStageDesc = document.getElementById('evo-stage-desc');
  const evoMoodValue = document.getElementById('evo-mood-value');
  const evoEnergyBar = document.getElementById('evo-energy-bar');
  const evoEnergyValue = document.getElementById('evo-energy-value');
  const evoStaminaValue = document.getElementById('evo-stamina-value');
  const evoPerkValue = document.getElementById('evo-perk-value');
  const evoOwlQuote = document.getElementById('evo-owl-quote');

  // Retention Explorer refs
  const horizonTabs = Array.from(document.querySelectorAll('.horizon-tab'));
  const simulateMissBtn = document.getElementById('simulate-miss-btn');
  const rhythmGrid = document.getElementById('rhythm-grid');
  const missAlertBanner = document.getElementById('miss-alert-banner');
  const horizonBadge = document.getElementById('horizon-badge');
  const horizonTitle = document.getElementById('horizon-title');
  const horizonDesc = document.getElementById('horizon-desc');
  const retAliveDays = document.getElementById('ret-alive-days');
  const retShieldsUsed = document.getElementById('ret-shields-used');
  const retOwlStatus = document.getElementById('ret-owl-status');
  const horizonUnlocksList = document.getElementById('horizon-unlocks-list');

  // Low-Energy Rescue & Artifacts refs
  const energyBtns = Array.from(document.querySelectorAll('.energy-btn'));
  const rescueModeName = document.getElementById('rescue-mode-name');
  const rescueTimeTag = document.getElementById('rescue-time-tag');
  const rescueModeTask = document.getElementById('rescue-mode-task');
  const rescueModeReward = document.getElementById('rescue-mode-reward');

  const artifactTabs = Array.from(document.querySelectorAll('.artifact-tab'));
  const artifactIconWrap = document.getElementById('artifact-icon-wrap');
  const artifactTitle = document.getElementById('artifact-title');
  const artifactText = document.getElementById('artifact-text');
  const artifactSample = document.getElementById('artifact-sample');

  // ── Formatting Helpers ─────────────────────────────────────────────────────
  function pluralDays(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return n + ' день';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return n + ' дня';
    return n + ' дней';
  }

  function pluralShields(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return n + ' щит отдыха';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return n + ' щита отдыха';
    return n + ' щитов отдыха';
  }

  function formatTime(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  // ── Companion Sync Helpers ─────────────────────────────────────────────────
  function getStageEnergy(stageIdx) {
    const base = EVOLUTION_STAGES[stageIdx].baseEnergy;
    return Math.min(100, base + state.bonusEnergy);
  }

  function updateHeroCompanionCard(speechOverride, moodOverride) {
    const stage = EVOLUTION_STAGES[state.companionStageIndex];
    const energy = getStageEnergy(state.companionStageIndex);
    heroStageBadge.textContent = 'Стадия ' + (state.companionStageIndex + 1) + ': ' + stage.name;
    heroShieldCount.textContent = pluralShields(state.shieldsCount);
    heroMoodLabel.textContent = moodOverride || stage.mood;
    heroEnergyFill.style.width = energy + '%';
    heroEnergyPct.textContent = energy + '%';
    phoneStreakDays.textContent = pluralDays(state.streakDays);
    simSessionCount.textContent = String(state.sessionsCompleted);
    if (speechOverride) {
      heroOwlSpeech.textContent = speechOverride;
    }
  }

  // ── Core Loop Simulator Navigation ─────────────────────────────────────────
  const STEP_ORDER = ['unload', 'breakdown', 'focus', 'reward'];

  function showSimStep(stepName) {
    const activeIdx = STEP_ORDER.indexOf(stepName);
    panelUnload.hidden = stepName !== 'unload';
    panelBreakdown.hidden = stepName !== 'breakdown';
    panelFocus.hidden = stepName !== 'focus';
    panelReward.hidden = stepName !== 'reward';

    stepperItems.forEach(function (item) {
      const idx = STEP_ORDER.indexOf(item.dataset.loopStep);
      item.classList.toggle('is-current', idx === activeIdx);
      item.classList.toggle('is-done', idx < activeIdx);
    });
  }

  function stopAllTimers() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
    if (state.fastSkipId) {
      window.clearInterval(state.fastSkipId);
      state.fastSkipId = null;
    }
    state.timerRunning = false;
  }

  function resolveCurrentBreakdown() {
    const typed = taskInput.value.trim();
    const presetObj = state.selectedPreset ? TASK_PRESETS[state.selectedPreset] : null;
    if (presetObj && typed === presetObj.title) {
      return {
        title: presetObj.title,
        steps: state.gentleMode ? presetObj.gentleSteps : presetObj.steps,
        reflection: presetObj.reflection
      };
    }
    return buildCustomBreakdown(typed || TASK_PRESETS.inbox.title, state.gentleMode);
  }

  function renderBreakdownSteps(data) {
    breakdownTaskTitle.textContent = data.title;
    breakdownSubtitle.textContent = state.gentleMode
      ? 'Смягчённый план: минимальный порог входа, чтобы легко тронуться с места.'
      : 'ИИ оставил только три ясных опоры — без перегруза и сложных списков.';
    gentleModeBtn.textContent = state.gentleMode ? 'Вернуть стандартный темп' : 'Сделать ещё мягче';

    breakdownList.innerHTML = '';
    data.steps.forEach(function (step, idx) {
      const li = document.createElement('li');
      li.className = 'micro-step-card';

      const main = document.createElement('div');
      main.className = 'micro-step-card__main';

      const badge = document.createElement('span');
      badge.className = 'micro-step-index num';
      badge.textContent = String(idx + 1);

      const title = document.createElement('span');
      title.className = 'micro-step-title';
      title.textContent = step.text;

      const mins = document.createElement('span');
      mins.className = 'micro-step-mins num';
      mins.textContent = step.mins + ' мин';

      main.appendChild(badge);
      main.appendChild(title);
      li.appendChild(main);
      li.appendChild(mins);
      breakdownList.appendChild(li);
    });
  }

  function openBreakdownStep() {
    playClick();
    state.currentTask = taskInput.value.trim() || TASK_PRESETS.inbox.title;
    taskInput.value = state.currentTask;
    state.gentleMode = false;
    state.currentBreakdown = resolveCurrentBreakdown();

    showSimStep('breakdown');
    updateHeroCompanionCard(
      '«Смотри: большая задача «' + state.currentBreakdown.title + '» теперь состоит всего из трёх ясных шагов.»',
      'Готов к фокусу'
    );

    if (prefersReducedMotion) {
      aiThinking.hidden = true;
      renderBreakdownSteps(state.currentBreakdown);
      return;
    }

    aiThinking.hidden = false;
    breakdownList.innerHTML = '';
    startFocusBtn.disabled = true;

    window.setTimeout(function () {
      aiThinking.hidden = true;
      renderBreakdownSteps(state.currentBreakdown);
      startFocusBtn.disabled = false;
    }, 380);
  }

  function renderFocusChecklist() {
    focusChecklist.innerHTML = '';
    state.currentBreakdown.steps.forEach(function (step, idx) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'focus-check-btn' + (state.checkedSteps[idx] ? ' is-checked' : '');
      btn.setAttribute('aria-pressed', String(state.checkedSteps[idx]));

      const box = document.createElement('span');
      box.className = 'focus-check-box';
      box.innerHTML = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

      const text = document.createElement('span');
      text.className = 'focus-check-text';
      text.textContent = step.text;

      btn.appendChild(box);
      btn.appendChild(text);

      btn.addEventListener('click', function () {
        state.checkedSteps[idx] = !state.checkedSteps[idx];
        btn.classList.toggle('is-checked', state.checkedSteps[idx]);
        btn.setAttribute('aria-pressed', String(state.checkedSteps[idx]));
        playStepCheck(idx);

        const doneCount = state.checkedSteps.filter(Boolean).length;
        if (doneCount === 1) {
          updateHeroCompanionCard('«Первый микро-шаг готов! Самое трудное уже позади.»', 'Радуется старту');
        } else if (doneCount === 2) {
          updateHeroCompanionCard('«Два шага из трёх позади — остаётся лёгкий финиш.»', 'В потоке');
        } else if (doneCount === 3) {
          updateHeroCompanionCard('«Все три шага отмечены! Можно завершать фокус или нажать ускорение.»', 'Гордится тобой');
        }
      });

      li.appendChild(btn);
      focusChecklist.appendChild(li);
    });
  }

  function updateTimerVisuals() {
    timerDisplay.textContent = formatTime(state.timerSeconds);
    const ratio = state.timerSeconds / TOTAL_FOCUS_SECONDS;
    const offset = RING_CIRCUMFERENCE * (1 - ratio);
    timerRingProgress.style.strokeDashoffset = String(offset.toFixed(2));
  }

  function startFocusSession() {
    playClick();
    stopAllTimers();
    state.timerSeconds = TOTAL_FOCUS_SECONDS;
    state.checkedSteps = [false, false, false];
    state.timerRunning = true;

    focusTaskName.textContent = state.currentBreakdown.title;
    focusStateTag.textContent = 'Идёт фокус';
    focusStateTag.classList.remove('is-paused');
    pauseTimerBtn.textContent = 'Пауза';
    fastSkipBtn.disabled = false;
    timerCaption.textContent = 'Песок течёт ровно';

    renderFocusChecklist();
    updateTimerVisuals();
    showSimStep('focus');

    updateHeroCompanionCard(
      '«Я перевернул песочные часы. Иди спокойно по первому шагу — я рядом.»',
      'Стережёт фокус'
    );

    state.timerId = window.setInterval(function () {
      if (!state.timerRunning) return;
      state.timerSeconds -= 1;
      updateTimerVisuals();
      if (state.timerSeconds <= 0) {
        finishFocusSession();
      }
    }, 1000);
  }

  function togglePauseTimer() {
    playClick();
    if (state.fastSkipId) return;
    state.timerRunning = !state.timerRunning;
    if (state.timerRunning) {
      focusStateTag.textContent = 'Идёт фокус';
      focusStateTag.classList.remove('is-paused');
      pauseTimerBtn.textContent = 'Пауза';
      timerCaption.textContent = 'Песок течёт ровно';
      updateHeroCompanionCard('«Снова в ритме. Продолжаем ровно с того места, где остановились.»', 'Стережёт фокус');
    } else {
      focusStateTag.textContent = 'На паузе';
      focusStateTag.classList.add('is-paused');
      pauseTimerBtn.textContent = 'Продолжить';
      timerCaption.textContent = 'Таймер ждёт тебя';
      updateHeroCompanionCard('«Короткая передышка — это нормально. Часы подождут.»', 'Терпеливо ждёт');
    }
  }

  function runFastDemoSkip() {
    if (state.fastSkipId) return;
    playClick();
    stopAllTimers();
    fastSkipBtn.disabled = true;
    focusStateTag.textContent = 'Ускоряем демо';
    timerCaption.textContent = 'Проматываем 25 минут';

    if (prefersReducedMotion) {
      state.checkedSteps = [true, true, true];
      state.timerSeconds = 0;
      updateTimerVisuals();
      finishFocusSession();
      return;
    }

    const totalFrames = 24;
    let frame = 0;
    const startSec = state.timerSeconds;

    state.fastSkipId = window.setInterval(function () {
      frame += 1;
      const progress = frame / totalFrames;
      state.timerSeconds = Math.max(0, Math.round(startSec * (1 - progress)));
      updateTimerVisuals();

      if (frame === 8 && !state.checkedSteps[0]) {
        state.checkedSteps[0] = true;
        renderFocusChecklist();
        playStepCheck(0);
      } else if (frame === 16 && !state.checkedSteps[1]) {
        state.checkedSteps[1] = true;
        renderFocusChecklist();
        playStepCheck(1);
      } else if (frame === 22 && !state.checkedSteps[2]) {
        state.checkedSteps[2] = true;
        renderFocusChecklist();
        playStepCheck(2);
      }

      if (frame >= totalFrames) {
        stopAllTimers();
        state.timerSeconds = 0;
        updateTimerVisuals();
        finishFocusSession();
      }
    }, 32);
  }

  function finishFocusSession() {
    stopAllTimers();
    playCelebration();

    state.sessionsCompleted += 1;
    state.streakDays += 1;
    state.shieldsCount += 1;
    state.bonusEnergy = Math.min(20, state.bonusEnergy + 8);

    const prevStage = state.companionStageIndex;
    const nextStage = Math.min(EVOLUTION_STAGES.length - 1, state.companionStageIndex + 1);
    const evolved = nextStage > prevStage;
    state.companionStageIndex = nextStage;
    state.viewingStageIndex = nextStage;

    const stageObj = EVOLUTION_STAGES[nextStage];

    rewardHeadline.textContent = evolved
      ? 'Совёнок вырос: ' + stageObj.name
      : 'Сессия завершена не зря';
    rewardSubline.textContent = evolved
      ? 'Новая стадия спутника открыта, а в запасе появился ещё один щит отдыха.'
      : 'Хранитель ритма сияет на полную мощность, а запас щитов вырос.';
    rewardStageTitle.textContent = 'Стадия ' + (nextStage + 1) + ': ' + stageObj.name;
    rewardStageNote.textContent = 'Настрой: ' + stageObj.mood + ' • Энергия ' + getStageEnergy(nextStage) + '%';
    rewardShieldNote.textContent = 'Теперь у тебя ' + pluralShields(state.shieldsCount) + ' на сложные дни';
    rewardReflectionText.textContent = state.currentBreakdown.reflection;

    saveNoteBtn.setAttribute('aria-pressed', 'false');
    saveNoteBtn.textContent = 'Сохранить';

    rewardBurst.classList.remove('is-popping');
    void rewardBurst.offsetWidth;
    rewardBurst.classList.add('is-popping');

    showSimStep('reward');
    updateHeroCompanionCard(
      '«Ура! ' + stageObj.name + ' — мой новый облик. И я положил в копилку ещё один щит отдыха!»',
      stageObj.mood
    );
    renderEvolutionExplorer(state.viewingStageIndex);
  }

  // ── Companion Evolution Explorer (Stages 1–5) ──────────────────────────────
  function renderStageSvg(stageIdx) {
    // Handcrafted expressive botanical owl stage emblem that visibly evolves 1 -> 5
    const halo = stageIdx >= 4
      ? '<circle cx="115" cy="112" r="88" fill="#FFF3C8" opacity="0.65"/><circle cx="115" cy="112" r="76" stroke="#E0A12C" stroke-width="2.5" stroke-dasharray="6 6"/>'
      : stageIdx >= 3
        ? '<circle cx="115" cy="116" r="78" fill="#FFF6DC" opacity="0.72"/>'
        : '';

    const sproutByStage = [
      // Stage 1: Seed & tiny shoot
      '<path d="M115 76V61" stroke="#4D8A34" stroke-width="4" stroke-linecap="round"/><path d="M115 64C115 56 108 51 101 52C101 59 107 64 115 64Z" fill="#6AA844"/>',
      // Stage 2: Twin fresh leaves
      '<path d="M115 76V55" stroke="#4D8A34" stroke-width="4.5" stroke-linecap="round"/><path d="M115 59C115 47 103 39 91 41C92 52 102 60 115 59Z" fill="#63A33F"/><path d="M115 57C115 45 127 37 139 39C138 50 128 58 115 57Z" fill="#7AC04E"/>',
      // Stage 3: Branching shoot + bud
      '<path d="M115 76V46" stroke="#3E7C2B" stroke-width="5" stroke-linecap="round"/><path d="M115 60C106 54 96 50 86 52C88 61 98 65 115 62Z" fill="#5D9E3B"/><path d="M115 57C124 51 134 47 144 49C142 58 132 62 115 59Z" fill="#74B94A"/><circle cx="115" cy="40" r="9" fill="#F6BC42" stroke="#D18A15" stroke-width="2.5"/>',
      // Stage 4: Blooming flower crown + lantern
      '<path d="M115 76V44" stroke="#377327" stroke-width="5" stroke-linecap="round"/><path d="M115 58C103 48 90 45 79 49C83 60 96 65 115 61Z" fill="#559636"/><path d="M115 56C127 46 140 43 151 47C147 58 134 63 115 59Z" fill="#6FB447"/><circle cx="115" cy="38" r="10" fill="#F8C64E"/><circle cx="102" cy="44" r="6.5" fill="#F4A77A"/><circle cx="128" cy="44" r="6.5" fill="#F4A77A"/><circle cx="115" cy="38" r="4.5" fill="#FFF7DE"/><g transform="translate(182 126)"><rect x="0" y="0" width="24" height="30" rx="8" fill="#FFF2C2" stroke="#CC8816" stroke-width="2.5"/><circle cx="12" cy="15" r="5" fill="#F2A922"/><path d="M7 0V-5H17V0" stroke="#8C6220" stroke-width="2.2" stroke-linecap="round"/></g>',
      // Stage 5: Radiant Guardian Crown + Time Compass
      '<path d="M115 76V40" stroke="#2D6A23" stroke-width="5.5" stroke-linecap="round"/><path d="M115 59C101 47 86 44 74 49C79 62 94 67 115 62Z" fill="#4C8F32"/><path d="M115 57C129 45 144 42 156 47C151 60 136 65 115 60Z" fill="#6BB344"/><circle cx="115" cy="34" r="11" fill="#F6BC42" stroke="#C98212" stroke-width="2.5"/><circle cx="98" cy="42" r="7" fill="#F4A87B"/><circle cx="132" cy="42" r="7" fill="#F4A87B"/><circle cx="115" cy="34" r="4.5" fill="#FFF9E6"/><g transform="translate(180 120)"><circle cx="15" cy="15" r="15" fill="#FFF3C8" stroke="#C98212" stroke-width="2.5"/><path d="M15 5L18.5 15L15 25L11.5 15L15 5Z" fill="#357A38"/><circle cx="15" cy="15" r="2.8" fill="#C98212"/></g>'
    ];

    const bodyColor = stageIdx >= 4 ? '#84A372' : stageIdx >= 2 ? '#8EA87B' : '#96AE85';

    return (
      '<svg viewBox="0 0 240 226" width="232" height="218" role="img" aria-label="Иллюстрация стадии ' + EVOLUTION_STAGES[stageIdx].name + '">' +
        halo +
        sproutByStage[stageIdx] +
        // Feet
        '<ellipse cx="97" cy="186" rx="14" ry="8" fill="#779065"/>' +
        '<ellipse cx="133" cy="186" rx="14" ry="8" fill="#779065"/>' +
        // Owl round body
        '<rect x="64" y="72" width="102" height="114" rx="48" fill="' + bodyColor + '"/>' +
        // Ear tufts
        '<path d="M74 88C68 77 72 70 83 76Z" fill="' + bodyColor + '"/>' +
        '<path d="M156 88C162 77 158 70 147 76Z" fill="' + bodyColor + '"/>' +
        // Cream belly & face
        '<ellipse cx="115" cy="128" rx="39" ry="46" fill="#F3EBD6"/>' +
        // Cheeks
        '<ellipse cx="86" cy="122" rx="10" ry="6.5" fill="#F2AA83" opacity="0.72"/>' +
        '<ellipse cx="144" cy="122" rx="10" ry="6.5" fill="#F2AA83" opacity="0.72"/>' +
        // Eyes
        '<circle cx="96" cy="109" r="11" fill="#332722"/>' +
        '<circle cx="134" cy="109" r="11" fill="#332722"/>' +
        '<circle cx="99" cy="105" r="3.5" fill="#FFFFFF"/>' +
        '<circle cx="137" cy="105" r="3.5" fill="#FFFFFF"/>' +
        '<circle cx="93" cy="113" r="1.8" fill="#FFF3C8"/>' +
        '<circle cx="131" cy="113" r="1.8" fill="#FFF3C8"/>' +
        // Beak
        '<path d="M110 116Q115 111 120 116L115 125Z" fill="#E39732"/>' +
        // Wings holding golden hourglass
        '<ellipse cx="78" cy="145" rx="18" ry="12" transform="rotate(18 78 145)" fill="#7E996B"/>' +
        '<ellipse cx="152" cy="145" rx="18" ry="12" transform="rotate(-18 152 145)" fill="#7E996B"/>' +
        // Golden hourglass
        '<rect x="103" y="131" width="24" height="4.5" rx="2.2" fill="#D99B29"/>' +
        '<rect x="103" y="160.5" width="24" height="4.5" rx="2.2" fill="#D99B29"/>' +
        '<path d="M106 135.5H124L116.5 148L124 160.5H106L113.5 148L106 135.5Z" fill="#FFE6A3" stroke="#D99B29" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M110 159H120L115 151.5Z" fill="#E59B22"/>' +
      '</svg>'
    );
  }

  function renderEvolutionExplorer(stageIdx, customMood, customQuote) {
    state.viewingStageIndex = stageIdx;
    const stage = EVOLUTION_STAGES[stageIdx];
    const energy = getStageEnergy(stageIdx);

    stageNodes.forEach(function (node) {
      const idx = Number(node.dataset.stageIndex);
      const selected = idx === stageIdx;
      node.classList.toggle('is-selected', selected);
      node.setAttribute('aria-selected', String(selected));
    });

    terrariumStage.dataset.stage = String(stageIdx);
    terrariumSvgHost.innerHTML = renderStageSvg(stageIdx);

    evoStageTitle.textContent = 'Стадия ' + (stageIdx + 1) + ': ' + stage.name;
    if (stageIdx <= state.companionStageIndex) {
      evoStageUnlock.textContent = stageIdx === state.companionStageIndex ? 'Твоя текущая стадия' : 'Уже пройдено';
      evoStageUnlock.classList.remove('is-preview');
    } else {
      evoStageUnlock.textContent = 'Предпросмотр роста';
      evoStageUnlock.classList.add('is-preview');
    }

    evoStageDesc.textContent = stage.desc;
    evoMoodValue.textContent = customMood || stage.mood;
    evoEnergyBar.style.width = energy + '%';
    evoEnergyValue.textContent = energy + '%';
    evoStaminaValue.textContent = stage.stamina;
    evoPerkValue.textContent = stage.perk;
    evoOwlQuote.textContent = customQuote || stage.quote;
  }

  function triggerTerrariumBounce() {
    terrariumStage.classList.remove('is-happy');
    void terrariumStage.offsetWidth;
    terrariumStage.classList.add('is-happy');
    window.setTimeout(function () {
      terrariumStage.classList.remove('is-happy');
    }, 340);
  }

  // ── 7 / 14 / 30 Day Retention Explorer ─────────────────────────────────────
  const DAY_CYCLE = ['focus', 'shield', 'quiet', 'rest'];
  const DAY_META = {
    focus: {
      cls: 'is-focus',
      tag: '25 мин',
      label: 'Фокус 25 минут',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 12C12 8 8.8 5.2 5 5.6C5.1 9.4 8 12.2 12 12Z" fill="currentColor"/><path d="M12 11C12 7 15.2 4.2 19 4.6C18.9 8.4 16 11.2 12 11Z" fill="currentColor"/></svg>'
    },
    shield: {
      cls: 'is-shield',
      tag: 'Щит',
      label: 'Щит отдыха — серия сохранена',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3L19 6V11.5C19 16.2 16 19.8 12 21C8 19.8 5 16.2 5 11.5V6L12 3Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'
    },
    quiet: {
      cls: 'is-quiet',
      tag: '3 мин',
      label: 'Тихий день 3 минуты',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2.2"/><path d="M12 8V12L14.5 14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    rest: {
      cls: 'is-rest',
      tag: 'Пауза',
      label: 'Пауза без щита',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 12H18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
    }
  };

  function renderRetentionExplorer(horizon) {
    state.activeHorizon = horizon;
    const config = HORIZON_DATA[horizon];
    const days = state.horizonStates[horizon];

    horizonTabs.forEach(function (tab) {
      const selected = Number(tab.dataset.horizon) === horizon;
      tab.classList.toggle('is-selected', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    horizonBadge.textContent = config.badge;
    horizonTitle.textContent = config.title;
    horizonDesc.textContent = config.desc;

    horizonUnlocksList.innerHTML = '';
    config.unlocks.forEach(function (text) {
      const li = document.createElement('li');
      const dot = document.createElement('span');
      dot.className = 'unlocks-bullet';
      dot.setAttribute('aria-hidden', 'true');
      const span = document.createElement('span');
      span.textContent = text;
      li.appendChild(dot);
      li.appendChild(span);
      horizonUnlocksList.appendChild(li);
    });

    rhythmGrid.innerHTML = '';
    let aliveCount = 0;
    let shieldCount = 0;

    days.forEach(function (dayState, idx) {
      if (dayState !== 'rest') aliveCount += 1;
      if (dayState === 'shield') shieldCount += 1;

      const meta = DAY_META[dayState];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-tile ' + meta.cls;
      btn.setAttribute('aria-label', 'День ' + (idx + 1) + ': ' + meta.label + '. Нажми, чтобы изменить состояние.');
      btn.innerHTML =
        '<span class="day-tile__num num">Д' + (idx + 1) + '</span>' +
        meta.icon +
        '<span class="day-tile__tag">' + meta.tag + '</span>';

      btn.addEventListener('click', function () {
        playClick();
        const nextIdx = (DAY_CYCLE.indexOf(days[idx]) + 1) % DAY_CYCLE.length;
        days[idx] = DAY_CYCLE[nextIdx];
        renderRetentionExplorer(horizon);
      });

      rhythmGrid.appendChild(btn);
    });

    retAliveDays.textContent = aliveCount + ' из ' + horizon;
    retShieldsUsed.textContent = String(shieldCount);

    const aliveRatio = aliveCount / horizon;
    if (aliveRatio >= 0.85) {
      retOwlStatus.textContent = 'Сияет и бодро растёт';
    } else if (aliveRatio >= 0.6) {
      retOwlStatus.textContent = 'Спокоен, ритм держится';
    } else {
      retOwlStatus.textContent = 'Ждёт мягкого возвращения';
    }
  }

  // ── Low-Energy Rescue & Emotional Artifacts ────────────────────────────────
  function renderEnergyMode(level) {
    const mode = ENERGY_MODES[level];
    energyBtns.forEach(function (btn) {
      const selected = btn.dataset.energyLevel === level;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
    rescueModeName.textContent = mode.name;
    rescueTimeTag.textContent = mode.time;
    rescueModeTask.textContent = mode.task;
    rescueModeReward.textContent = mode.reward;
  }

  function renderArtifact(key) {
    const item = ARTIFACTS[key];
    artifactTabs.forEach(function (tab) {
      const selected = tab.dataset.artifact === key;
      tab.classList.toggle('is-selected', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    artifactIconWrap.innerHTML = item.iconSvg;
    artifactTitle.textContent = item.title;
    artifactText.textContent = item.text;
    artifactSample.textContent = item.sample;
  }

  // ── Event Wiring ───────────────────────────────────────────────────────────
  soundToggleBtn.addEventListener('click', function () {
    soundEnabled = !soundEnabled;
    soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundToggleBtn.setAttribute('aria-label', soundEnabled ? 'Тактильные звуки включены' : 'Тактильные звуки выключены');
    iconSoundOn.hidden = !soundEnabled;
    iconSoundOff.hidden = soundEnabled;
    if (soundEnabled) playClick();
  });

  taskChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      playClick();
      const key = chip.dataset.preset;
      state.selectedPreset = key;
      taskChips.forEach(function (c) {
        c.classList.toggle('is-selected', c === chip);
      });
      taskInput.value = TASK_PRESETS[key].title;
      updateHeroCompanionCard(
        '«Отличный выбор: «' + TASK_PRESETS[key].title + '». Нажми «Разбить с ИИ», чтобы убрать лишний шум.»'
      );
    });
  });

  taskInput.addEventListener('input', function () {
    const val = taskInput.value.trim();
    let matchedKey = null;
    Object.keys(TASK_PRESETS).forEach(function (key) {
      if (TASK_PRESETS[key].title === val) matchedKey = key;
    });
    state.selectedPreset = matchedKey;
    taskChips.forEach(function (c) {
      c.classList.toggle('is-selected', c.dataset.preset === matchedKey);
    });
  });

  unloadForm.addEventListener('submit', function (event) {
    event.preventDefault();
    openBreakdownStep();
  });

  gentleModeBtn.addEventListener('click', function () {
    playClick();
    state.gentleMode = !state.gentleMode;
    state.currentBreakdown = resolveCurrentBreakdown();
    renderBreakdownSteps(state.currentBreakdown);
    updateHeroCompanionCard(
      state.gentleMode
        ? '«Сделал шаги ещё мягче — в них легко войти даже в усталый вечер.»'
        : '«Вернул стандартный ритм на 25 минут. Выглядит спокойно и чётко.»'
    );
  });

  backToUnloadBtn.addEventListener('click', function () {
    playClick();
    showSimStep('unload');
    taskInput.focus();
  });

  startFocusBtn.addEventListener('click', startFocusSession);
  pauseTimerBtn.addEventListener('click', togglePauseTimer);
  fastSkipBtn.addEventListener('click', runFastDemoSkip);

  saveNoteBtn.addEventListener('click', function () {
    playClick();
    const isSaved = saveNoteBtn.getAttribute('aria-pressed') === 'true';
    saveNoteBtn.setAttribute('aria-pressed', String(!isSaved));
    saveNoteBtn.textContent = !isSaved ? 'Сохранено' : 'Сохранить';
  });

  nextCycleBtn.addEventListener('click', function () {
    playClick();
    const keys = Object.keys(TASK_PRESETS);
    const nextKey = keys[(keys.indexOf(state.selectedPreset || 'inbox') + 1) % keys.length];
    state.selectedPreset = nextKey;
    taskInput.value = TASK_PRESETS[nextKey].title;
    taskChips.forEach(function (c) {
      c.classList.toggle('is-selected', c.dataset.preset === nextKey);
    });
    showSimStep('unload');
    updateHeroCompanionCard('«Готов к новому шагу! Выбирай следующую задачу или впиши свою.»');
  });

  jumpEvolutionBtn.addEventListener('click', function () {
    playClick();
    renderEvolutionExplorer(state.companionStageIndex);
  });

  stageNodes.forEach(function (node) {
    node.addEventListener('click', function () {
      playClick();
      const idx = Number(node.dataset.stageIndex);
      renderEvolutionExplorer(idx);
    });
  });

  petOwlBtn.addEventListener('click', function () {
    playTone(620, 0.14, 'sine', 0.055, 0);
    playTone(780, 0.16, 'sine', 0.05, 0.07);
    const stage = EVOLUTION_STAGES[state.viewingStageIndex];
    triggerTerrariumBounce();
    renderEvolutionExplorer(state.viewingStageIndex, stage.petMood, stage.petQuote);
    if (state.viewingStageIndex === state.companionStageIndex) {
      updateHeroCompanionCard(stage.petQuote, stage.petMood);
    }
  });

  waterSproutBtn.addEventListener('click', function () {
    playTone(460, 0.1, 'triangle', 0.05, 0);
    playTone(680, 0.14, 'sine', 0.05, 0.08);
    state.bonusEnergy = Math.min(35, state.bonusEnergy + 7);
    triggerTerrariumBounce();
    const stage = EVOLUTION_STAGES[state.viewingStageIndex];
    renderEvolutionExplorer(
      state.viewingStageIndex,
      'Свежий прилив сил',
      '«Спасибо за воду! Листья расправились, энергия поляны поднялась до ' + getStageEnergy(state.viewingStageIndex) + '%.»'
    );
    updateHeroCompanionCard();
  });

  horizonTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      playClick();
      missAlertBanner.hidden = true;
      renderRetentionExplorer(Number(tab.dataset.horizon));
    });
  });

  simulateMissBtn.addEventListener('click', function () {
    playTone(392, 0.14, 'triangle', 0.05, 0);
    playTone(523.25, 0.2, 'sine', 0.055, 0.1);
    const days = state.horizonStates[state.activeHorizon];
    let targetIdx = Math.max(0, days.length - 2);
    for (let i = days.length - 2; i >= 0; i -= 1) {
      if (days[i] === 'focus') {
        targetIdx = i;
        break;
      }
    }
    days[targetIdx] = 'shield';
    renderRetentionExplorer(state.activeHorizon);
    missAlertBanner.hidden = false;
  });

  energyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      playClick();
      renderEnergyMode(btn.dataset.energyLevel);
    });
  });

  artifactTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      playClick();
      renderArtifact(tab.dataset.artifact);
    });
  });

  // ── Initial Hydration ──────────────────────────────────────────────────────
  timerRingProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE.toFixed(2));
  timerRingProgress.style.strokeDashoffset = '0';
  updateHeroCompanionCard();
  renderEvolutionExplorer(0);
  renderRetentionExplorer(7);
  renderEnergyMode('low');
  renderArtifact('whisper');
})();
