(() => {
  'use strict';

  /* ========================================================================
     Domain Data
     ======================================================================== */

  const PROGRAMS = {
    labs: {
      code: '• ПРОТОКОЛ PR-01 · ТОЧЕЧНАЯ ДИАГНОСТИКА',
      title: 'Разбор анализов и коррекция дефицитов',
      drawerValue: 'Разбор анализов и коррекция дефицитов',
      summary:
        'Если у вас на руках есть свежие бланки и нужно понять, какие показатели действительно требуют внимания, а какие добавки можно спокойно отменить.',
      price: '7 500 ₽',
      duration: '60 минут онлайн',
      artifact: 'Письменный разбор маркеров в PDF',
      deliverables: [
        'Предварительная оценка анкеты и ваших лабораторных бланков',
        'Разбор ключевых дефицитов (ферритин, витамин D, B12, белок) по оптимумам',
        'Понятная схема питания и нутрицевтиков без перегрузки (1–3 позиции)',
        'План контрольной пересдачи через 8–12 недель и письменное резюме'
      ],
      steps: [
        'Присылаете бланки анализов и короткую анкету за 48 часов до созвона',
        'На встрече 60 минут разбираем причины дефицитов и приоритеты',
        'В течение 24 часов получаете PDF-протокол с формами и дозировками'
      ]
    },
    base: {
      code: '• ПРОТОКОЛ PR-02 · КОМПЛЕКСНЫЙ СТАРТ',
      title: 'Базовая консультация и система питания',
      drawerValue: 'Базовая консультация и система питания',
      summary:
        'Соединяем ваши анализы, пятидневный дневник питания и реальный рабочий график в ясную систему на ближайшие два месяца.',
      price: '12 900 ₽',
      duration: '90 минут онлайн + 14 дней в Telegram',
      artifact: 'Персональный PDF-гайд (18–25 страниц)',
      deliverables: [
        'Глубокий аудит дневника питания за 5 дней и свежих бланков анализов',
        'Персональный конструктор тарелки и примеры блюд из обычного магазина',
        'Рекомендации по режиму сна, воды, клетчатки и поддержке ЖКТ',
        'Адресный список нутрицевтиков только при подтверждённой задаче'
      ],
      steps: [
        'Заполняете анкету и дневник за 3–5 дней до созвона',
        'Разбираем причины симптомов и собираем систему на встрече',
        'В течение 24 часов получаете PDF-план и 2 недели обратной связи'
      ]
    },
    mentoring: {
      code: '• ПРОТОКОЛ PR-03 · ГЛУБОКАЯ ПЕРЕСТРОЙКА',
      title: 'Индивидуальное сопровождение',
      drawerValue: 'Индивидуальное сопровождение (6 недель)',
      summary:
        'Спокойная системная работа для тех, кому важна регулярная обратная связь по реальным тарелкам, адаптация рациона в поездках и закрепление привычек.',
      price: '28 000 ₽',
      duration: '6 недель · 4 онлайн-созвона',
      artifact: 'Итоговая карта поддержки и рацион',
      deliverables: [
        'Стартовая сессия 90 минут и три контрольных созвона по 45 минут',
        'Еженедельный разбор реальных тарелок, меню кафе и доставок в Telegram',
        'Мягкая корректировка схемы питания и нутрицевтиков по самочувствию',
        'Итоговый документ для уверенной самостоятельной жизни после программы'
      ],
      steps: [
        'Проводим полную диагностику и фиксируем стартовую систему на 1-й неделе',
        'Каждую неделю адаптируем рацион под нагрузку, поездки и самочувствие',
        'На 6-й неделе оцениваем динамику и фиксируем долгосрочный план'
      ]
    },
    checkin: {
      code: '• ПРОТОКОЛ PR-04 · СВЕРКА ДИНАМИКИ',
      title: 'Контроль динамики и корректировка',
      drawerValue: 'Контроль динамики',
      summary:
        'Короткая повторная встреча через 6–8 недель после базовой консультации: сверяем контрольные анализы, обновляем схему и закрепляем результат.',
      price: '4 900 ₽',
      duration: '45 минут онлайн',
      artifact: 'Обновлённая карта рекомендаций в PDF',
      deliverables: [
        'Сравнение контрольных лабораторных показателей со стартовыми',
        'Оценка изменений по энергии, сну, пищеварению и сытости',
        'Снятие временных позиций добавок и переход на поддерживающий режим',
        'Актуализация конструктора тарелки под новый сезон и график'
      ],
      steps: [
        'Передаёте контрольные бланки и короткий отчёт по самочувствию',
        'За 45 минут оцениваем динамику и убираем лишние шаги',
        'Получаете обновлённый одностраничный протокол поддержки'
      ]
    }
  };

  const METHODOLOGY_STAGES = {
    labs: {
      eyebrow: '• ЭТАП 01 · ДИАГНОСТИКА',
      title: 'Анализы и исходная картина',
      text:
        'Перед встречей вы заполняете подробную анкету, ведёте привычный дневник питания 5 дней и прикрепляете свежие бланки анализов, если они уже есть. Так мы не тратим время консультации на сбор базовых фактов и сразу переходим к причинам.',
      checklist: [
        'Анкета образа жизни, графика и симптомов',
        'Оценка маркеров по функциональным оптимумам',
        'Дневник реального питания за 5 дней без прикрас'
      ],
      artifact: 'Письменный разбор маркеров и приоритетов в PDF',
      outcome: 'Убираем догадки и лишние покупки добавок'
    },
    diet: {
      eyebrow: '• ЭТАП 02 · БАЗОВАЯ СИСТЕМА',
      title: 'Рацион под реальный график',
      text:
        'Вместо жёсткого меню по граммам мы собираем гибкий конструктор тарелки из продуктов ближайшего магазина. Он работает и на домашней кухне за 15 минут, и при заказе в кафе или командировках.',
      checklist: [
        'Конструктор завтраков, обедов и ужинов без кухонных весов',
        'Баланс полноценного белка, полезных жиров и 25–30 растительных волокон',
        'Список базовых заготовок под ваш ритм рабочей недели'
      ],
      artifact: 'Персональный конструктор тарелки и продуктовая корзина',
      outcome: 'Спокойная сытость на 4–5 часов без вечерних срывов'
    },
    habits: {
      eyebrow: '• ЭТАП 03 · РИТМ И ВОССТАНОВЛЕНИЕ',
      title: 'Мягкие бытовые привычки',
      text:
        'Даже идеальный рацион не даёт стабильного тонуса при хаотичных интервалах, нехватке сна и постоянных перекусах на бегу. Мы вводим изменения поэтапно — по одному-двум шагам в неделю.',
      checklist: [
        'Выравнивание циркадного ритма сна и утренней бодрости',
        'Спокойный питьевой режим и комфортная работа ЖКТ',
        'Бережный выход из заедания стресса без чувства вины'
      ],
      artifact: 'Пошаговый трекер внедрения на 4–6 недель',
      outcome: 'Привычки закрепляются и не откатываются через месяц'
    },
    support: {
      eyebrow: '• ЭТАП 04 · ЗАКРЕПЛЕНИЕ',
      title: 'Обратная связь и контроль динамики',
      text:
        'На этапе внедрения возникают живые вопросы: чем заменить продукт, как собрать ужин в дороге, как реагировать на изменение самочувствия. Мы корректируем детали в реальном времени и сверяем результаты.',
      checklist: [
        'Обратная связь по реальным тарелкам и меню в Telegram',
        'Адаптация схемы под самочувствие и уровень нагрузки',
        'Контроль ключевых маркеров и энергии через 6–8 недель'
      ],
      artifact: 'Итоговая карта поддержки для самостоятельной жизни',
      outcome: 'Устойчивое самочувствие без постоянной зависимости от специалиста'
    }
  };

  const MECHANISM_LAYERS = {
    protein:
      'Достаточная порция полноценного белка в завтрак и обед стабилизирует уровень глюкозы и естественно снимает вечернюю тягу к сладкому без силы воли.',
    fiber:
      'Разнообразная тёплая и свежая клетчатка (25–30 растительных позиций в неделю) питает полезный микробиом и постепенно убирает вечернюю тяжесть и вздутие.',
    micro:
      'Адресная коррекция подтверждённых дефицитов (ферритин, витамин D, B12, магний) возвращает базовый энергетический ресурс без десятков случайных банок.'
  };

  const GOAL_LABELS = {
    energy: 'Усталость и спад сил днём',
    cravings: 'Тяга к сладкому и перекусы',
    digestion: 'Дискомфорт и тяжесть в ЖКТ',
    labs: 'Разбор свежих анализов',
    weight: 'Стабильный вес без диет',
    recovery: 'Восстановление ресурса'
  };

  const GOAL_DELIVERABLES = {
    energy: 'Аудит дневника питания и выявление «провалов» по белку, железу и сложным углеводам',
    cravings: 'Выравнивание интервалов еды и сборка сытных завтраков против вечерней тяги к сладкому',
    digestion: 'Мягкая схема клетчатки, ферментированных продуктов и режима для спокойного ЖКТ',
    labs: 'Детальная интерпретация бланков по функциональным оптимумам и отмена лишних БАДов',
    weight: 'Пересборка порций через принцип тарелки без подсчёта калорий и эффекта отката',
    recovery: 'Бережный план восстановления белка, сна и микроэлементов после стресса или нагрузок'
  };

  /* ========================================================================
     Shared Application State
     ======================================================================== */

  const state = {
    activeProgram: 'base',
    quizGoals: ['energy'],
    quizPace: 'plan',
    quizLabs: 'none',
    recommendedFormat: PROGRAMS.base.drawerValue
  };

  /* ========================================================================
     1. Adaptive Floating Navigation & Mobile Menu
     ======================================================================== */

  function initHeader() {
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const darkSections = Array.from(
      document.querySelectorAll('.band-forest, .section-frosted-stage, .site-footer')
    );

    if (header && darkSections.length > 0) {
      let ticking = false;
      const updateNavTheme = () => {
        ticking = false;
        const probeY = 48;
        const isOverDark = darkSections.some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= probeY && rect.bottom >= probeY;
        });
        header.classList.toggle('is-over-dark', isOverDark);
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateNavTheme);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      updateNavTheme();
    }

    if (menuToggle && mobileMenu) {
      const setMenuOpen = (isOpen) => {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.hidden = !isOpen;
      };

      menuToggle.addEventListener('click', () => {
        const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!currentlyOpen);
      });

      mobileMenu.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }
  }

  /* ========================================================================
     2. Interactive Program Shelf & Breakdown Inspector
     ======================================================================== */

  function renderProgramInspector(programKey) {
    const data = PROGRAMS[programKey];
    if (!data) return;

    state.activeProgram = programKey;

    document.querySelectorAll('[data-program-tile]').forEach((tile) => {
      const isMatch = tile.getAttribute('data-program-tile') === programKey;
      tile.classList.toggle('is-selected', isMatch);
    });

    document.querySelectorAll('[data-program-tab]').forEach((tab) => {
      const isMatch = tab.getAttribute('data-program-tab') === programKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    const codeEl = document.getElementById('inspectorCode');
    const titleEl = document.getElementById('inspectorTitle');
    const summaryEl = document.getElementById('inspectorSummary');
    const priceEl = document.getElementById('inspectorPrice');
    const durationEl = document.getElementById('inspectorDuration');
    const artifactEl = document.getElementById('inspectorArtifact');
    const listEl = document.getElementById('inspectorList');
    const stepsEl = document.getElementById('inspectorSteps');
    const bookBtn = document.getElementById('inspectorBookBtn');

    if (codeEl) codeEl.textContent = data.code;
    if (titleEl) titleEl.textContent = data.title;
    if (summaryEl) summaryEl.textContent = data.summary;
    if (priceEl) priceEl.textContent = data.price;
    if (durationEl) durationEl.textContent = data.duration;
    if (artifactEl) artifactEl.textContent = data.artifact;

    if (listEl) {
      listEl.innerHTML = '';
      data.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        listEl.appendChild(li);
      });
    }

    if (stepsEl) {
      stepsEl.innerHTML = '';
      data.steps.forEach((step, idx) => {
        const li = document.createElement('li');
        const num = document.createElement('span');
        num.textContent = String(idx + 1).padStart(2, '0');
        li.appendChild(num);
        li.appendChild(document.createTextNode(step));
        stepsEl.appendChild(li);
      });
    }

    if (bookBtn) {
      bookBtn.setAttribute('data-open-drawer', data.drawerValue);
    }
  }

  function initProgramShelf() {
    document.querySelectorAll('[data-program-tile]').forEach((tile) => {
      tile.addEventListener('click', (event) => {
        const key = tile.getAttribute('data-program-tile');
        if (!key) return;
        renderProgramInspector(key);
        if (event.target.closest('[data-inspect-program]')) {
          const inspector = document.getElementById('program-inspector');
          if (inspector) {
            inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      });
    });

    document.querySelectorAll('[data-program-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-program-tab');
        if (key) renderProgramInspector(key);
      });
    });

    document.querySelectorAll('[data-jump-program]').forEach((link) => {
      link.addEventListener('click', () => {
        const key = link.getAttribute('data-jump-program');
        if (key) renderProgramInspector(key);
      });
    });

    renderProgramInspector(state.activeProgram);
  }

  /* ========================================================================
     3. Interactive Symptom Quiz & Personal Recommendation
     ======================================================================== */

  function computeRecommendation() {
    const goals = state.quizGoals;
    const pace = state.quizPace;
    const hasLabs = state.quizLabs === 'ready';

    let programKey = 'base';
    let badgeText = 'Оптимальный старт';
    let reason =
      'Оптимальная точка входа: соединим оценку базовых маркеров с пересборкой завтраков, обедов и режима дня, чтобы вернуть ровный тонус без жёстких запретов.';

    if (pace === 'guided' || goals.length >= 3 || (goals.includes('weight') && goals.includes('cravings'))) {
      programKey = 'mentoring';
      badgeText = 'Системный результат';
      reason =
        'При комплексном запросе или желании двигаться с регулярной обратной связью 6-недельное сопровождение даёт самый устойчивый результат: мы адаптируем рацион к реальной жизни каждую неделю.';
    } else if (pace === 'focused' || (goals.length === 1 && goals[0] === 'labs')) {
      programKey = 'labs';
      badgeText = 'Точечный разбор';
      reason =
        'Не нужно переплачивать за полную программу: за 60 минут разберём лабораторные маркеры по оптимумам, оставим только нужные позиции и составим план контрольной пересдачи.';
    } else if (goals.includes('digestion')) {
      programKey = 'base';
      badgeText = 'Рацион + ЖКТ';
      reason =
        'Для спокойного пищеварения важно увидеть связь между интервалами еды, составом тарелки и симптомами. Базовая система даст мягкий план без жёстких исключений.';
    } else if (goals.includes('recovery')) {
      programKey = 'base';
      badgeText = 'Восстановление';
      reason =
        'Начнём с бережной оценки ресурса, белкового баланса и режима сна, чтобы возвращать силы постепенно и без дополнительного стресса от строгих правил.';
    }

    const program = PROGRAMS[programKey];

    const customDeliverables = goals
      .map((goal) => GOAL_DELIVERABLES[goal])
      .filter(Boolean)
      .slice(0, 3);

    while (customDeliverables.length < 3) {
      const fallback = program.deliverables[customDeliverables.length];
      if (fallback && !customDeliverables.includes(fallback)) {
        customDeliverables.push(fallback);
      } else {
        break;
      }
    }

    const labsNote = hasLabs
      ? 'Отлично — прикрепите свежие бланки к анкете до созвона, чтобы мы сразу разобрали показатели на встрече.'
      : 'Сдавать анализы заранее не нужно — после оценки анкеты вы получите короткий адресный список показателей без лишних трат.';

    return {
      programKey,
      program,
      badgeText,
      reason,
      deliverables: customDeliverables,
      labsNote
    };
  }

  function syncQuizToForms() {
    const summaryText =
      state.quizGoals.length > 0
        ? state.quizGoals.map((g) => GOAL_LABELS[g]).join(' · ') +
          (state.quizLabs === 'ready' ? ' · Анализы на руках' : ' · Без свежих анализов')
        : '';

    document.querySelectorAll('[data-quiz-summary]').forEach((box) => {
      const textEl = box.querySelector('[data-quiz-summary-text]');
      if (!textEl) return;
      if (summaryText) {
        textEl.textContent = summaryText;
        box.hidden = false;
      } else {
        textEl.textContent = '';
        box.hidden = true;
      }
    });
  }

  function renderQuiz() {
    const counterEl = document.getElementById('quizCounter');
    const limitHint = document.getElementById('quizLimitHint');

    if (counterEl) {
      counterEl.textContent = `ВЫБРАНО: ${state.quizGoals.length} / 3`;
    }

    if (limitHint) {
      limitHint.textContent =
        state.quizGoals.length >= 3
          ? 'ВЫБРАНО МАКСИМУМ (3) — СНИМИТЕ ПУНКТ, ЧТОБЫ ЗАМЕНИТЬ'
          : 'МАКСИМУМ 3 СИМПТОМА ДЛЯ ТОЧНОГО ПОДБОРА';
    }

    document.querySelectorAll('#quizGoalOptions .symptom-capsule').forEach((btn) => {
      const goal = btn.getAttribute('data-goal');
      const selected = state.quizGoals.includes(goal);
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    document.querySelectorAll('[data-pace]').forEach((btn) => {
      const selected = btn.getAttribute('data-pace') === state.quizPace;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
    });

    document.querySelectorAll('[data-labs]').forEach((btn) => {
      const selected = btn.getAttribute('data-labs') === state.quizLabs;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
    });

    const rec = computeRecommendation();
    state.recommendedFormat = rec.program.drawerValue;

    const codeEl = document.getElementById('resultCode');
    const tagEl = document.getElementById('resultTag');
    const titleEl = document.getElementById('resultTitle');
    const priceEl = document.getElementById('resultPrice');
    const durationEl = document.getElementById('resultDuration');
    const reasonEl = document.getElementById('resultReason');
    const listEl = document.getElementById('resultList');
    const labsNoteEl = document.getElementById('resultLabsNote');

    if (codeEl) codeEl.textContent = `• РЕКОМЕНДАЦИЯ · ${rec.program.code.split('·')[0].replace('• ПРОТОКОЛ', '').trim()}`;
    if (tagEl) tagEl.textContent = rec.badgeText;
    if (titleEl) titleEl.textContent = rec.program.title;
    if (priceEl) priceEl.textContent = rec.program.price;
    if (durationEl) durationEl.textContent = rec.program.duration;
    if (reasonEl) reasonEl.textContent = rec.reason;
    if (labsNoteEl) labsNoteEl.textContent = rec.labsNote;

    if (listEl) {
      listEl.innerHTML = '';
      rec.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        listEl.appendChild(li);
      });
    }

    syncQuizToForms();
  }

  function initQuiz() {
    document.querySelectorAll('#quizGoalOptions .symptom-capsule').forEach((btn) => {
      btn.addEventListener('click', () => {
        const goal = btn.getAttribute('data-goal');
        if (!goal) return;

        if (state.quizGoals.includes(goal)) {
          if (state.quizGoals.length > 1) {
            state.quizGoals = state.quizGoals.filter((item) => item !== goal);
          }
        } else if (state.quizGoals.length < 3) {
          state.quizGoals = [...state.quizGoals, goal];
        } else {
          // Replace the oldest selected goal to keep flow frictionless
          state.quizGoals = [...state.quizGoals.slice(1), goal];
        }

        renderQuiz();
      });
    });

    document.querySelectorAll('[data-pace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pace = btn.getAttribute('data-pace');
        if (!pace) return;
        state.quizPace = pace;
        renderQuiz();
      });
    });

    document.querySelectorAll('[data-labs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const labs = btn.getAttribute('data-labs');
        if (!labs) return;
        state.quizLabs = labs;
        renderQuiz();
      });
    });

    const resetBtn = document.getElementById('quizReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.quizGoals = ['energy'];
        state.quizPace = 'plan';
        state.quizLabs = 'none';
        renderQuiz();
      });
    }

    const quizBookBtn = document.getElementById('quizBookBtn');
    if (quizBookBtn) {
      quizBookBtn.addEventListener('click', () => {
        openDrawer(state.recommendedFormat);
      });
    }

    renderQuiz();
  }

  /* ========================================================================
     4. Interactive Frosted Exhibit Mechanism Layers
     ======================================================================== */

  function initMechanismExhibit() {
    const diagram = document.querySelector('.exhibit-diagram');
    const explanation = document.getElementById('layerExplanation');
    const buttons = document.querySelectorAll('.layer-pill[data-layer]');

    if (!diagram || buttons.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const layer = btn.getAttribute('data-layer');
        if (!layer || !MECHANISM_LAYERS[layer]) return;

        diagram.setAttribute('data-active-layer', layer);
        if (explanation) {
          explanation.textContent = MECHANISM_LAYERS[layer];
        }

        buttons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', String(active));
        });
      });
    });
  }

  /* ========================================================================
     5. Interactive 4-Stage Methodology Chapter
     ======================================================================== */

  function initMethodology() {
    const tabs = document.querySelectorAll('.method-tab[data-stage]');
    if (tabs.length === 0) return;

    const eyebrowEl = document.getElementById('stageEyebrow');
    const titleEl = document.getElementById('stageTitle');
    const textEl = document.getElementById('stageText');
    const checklistEl = document.getElementById('stageChecklist');
    const artifactEl = document.getElementById('stageArtifact');
    const outcomeEl = document.getElementById('stageOutcome');

    const selectStage = (stageKey) => {
      const data = METHODOLOGY_STAGES[stageKey];
      if (!data) return;

      tabs.forEach((tab) => {
        const active = tab.getAttribute('data-stage') === stageKey;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
      if (titleEl) titleEl.textContent = data.title;
      if (textEl) textEl.textContent = data.text;
      if (artifactEl) artifactEl.textContent = data.artifact;
      if (outcomeEl) outcomeEl.textContent = data.outcome;

      if (checklistEl) {
        checklistEl.innerHTML = '';
        data.checklist.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          checklistEl.appendChild(li);
        });
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-stage');
        if (key) selectStage(key);
      });
    });
  }

  /* ========================================================================
     6. Client Stories Filter
     ======================================================================== */

  function initStoryFilter() {
    const filterButtons = document.querySelectorAll('[data-story-filter]');
    const cards = document.querySelectorAll('#storiesGrid .story-card');

    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-story-filter');
        if (!category) return;

        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          const cardCat = card.getAttribute('data-story-category');
          const visible = category === 'all' || cardCat === category;
          card.hidden = !visible;
        });
      });
    });
  }

  /* ========================================================================
     7. Ruled FAQ Accordion
     ======================================================================== */

  function initFaqAccordion() {
    const triggers = document.querySelectorAll('#faqAccordion .accordion-trigger');
    if (triggers.length === 0) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        trigger.setAttribute('aria-expanded', String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });
  }

  /* ========================================================================
     8. Booking Forms (Inline + Slide-Over Drawer) & Validation
     ======================================================================== */

  let lastFocusedTrigger = null;

  function setSelectFormat(selectEl, formatValue) {
    if (!selectEl || !formatValue) return;
    const match = Array.from(selectEl.options).find((opt) => opt.value === formatValue);
    if (match) {
      selectEl.value = formatValue;
    }
  }

  function openDrawer(formatValue) {
    const drawer = document.getElementById('bookingDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const drawerForm = document.getElementById('drawerBookingForm');
    const drawerSuccess = drawer ? drawer.querySelector('[data-booking-success]') : null;
    const drawerFormat = document.getElementById('drawerFormat');

    if (!drawer || !backdrop) return;

    lastFocusedTrigger = document.activeElement;

    if (drawerForm && drawerSuccess) {
      drawerForm.hidden = false;
      drawerSuccess.hidden = true;
    }

    if (formatValue) {
      setSelectFormat(drawerFormat, formatValue);
      setSelectFormat(document.getElementById('inlineFormat'), formatValue);
    }

    syncQuizToForms();

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';

    const focusTarget = document.getElementById('drawerName') || document.getElementById('drawerClose');
    if (focusTarget) {
      focusTarget.focus();
    }
  }

  function closeDrawer() {
    const drawer = document.getElementById('bookingDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (!drawer || !backdrop) return;

    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = '';

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function validateContact(value) {
    const cleaned = value.trim();
    if (!cleaned) return false;
    // Accept @telegram handle (min 4 chars) or phone with >= 10 digits or email
    if (/^@[a-zA-Z0-9_]{3,}$/.test(cleaned)) return true;
    const digits = cleaned.replace(/\D/g, '');
    if (digits.length >= 10) return true;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) return true;
    return false;
  }

  function bindBookingForm(formEl) {
    const container = formEl.parentElement;
    if (!container) return;

    const successPanel = container.querySelector('[data-booking-success]');
    const summaryEl = container.querySelector('[data-success-summary]');
    const slotButtons = formEl.querySelectorAll('.slot-capsule[data-slot]');
    const slotInput = formEl.querySelector('input[name="slot"]');

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-slot');
        if (!value) return;

        slotButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-selected', active);
          other.setAttribute('aria-checked', String(active));
        });

        if (slotInput) slotInput.value = value;
      });
    });

    const clearError = (fieldName) => {
      const input = formEl.querySelector(`[name="${fieldName}"]`);
      const errorEl = formEl.querySelector(`[data-error="${fieldName}"]`);
      if (input) input.classList.remove('is-invalid');
      if (errorEl) errorEl.textContent = '';
    };

    const setError = (fieldName, message) => {
      const input = formEl.querySelector(`[name="${fieldName}"]`);
      const errorEl = formEl.querySelector(`[data-error="${fieldName}"]`);
      if (input) input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
    };

    ['name', 'contact'].forEach((fieldName) => {
      const input = formEl.querySelector(`[name="${fieldName}"]`);
      if (input) {
        input.addEventListener('input', () => clearError(fieldName));
      }
    });

    formEl.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = formEl.querySelector('input[name="name"]');
      const contactInput = formEl.querySelector('input[name="contact"]');
      const formatSelect = formEl.querySelector('select[name="format"]');

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const contactVal = contactInput ? contactInput.value.trim() : '';
      const formatVal = formatSelect ? formatSelect.value : PROGRAMS.base.drawerValue;
      const slotVal = slotInput ? slotInput.value : 'День (13:00–17:00)';

      let firstInvalid = null;

      if (nameVal.length < 2) {
        setError('name', 'Пожалуйста, укажите имя (минимум 2 символа).');
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearError('name');
      }

      if (!validateContact(contactVal)) {
        setError('contact', 'Укажите корректный Telegram (@username) или номер телефона.');
        firstInvalid = firstInvalid || contactInput;
      } else {
        clearError('contact');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (summaryEl) {
        const goalsText =
          state.quizGoals.length > 0
            ? ` Запросы из самопроверки: ${state.quizGoals.map((g) => GOAL_LABELS[g]).join(', ')}.`
            : '';
        summaryEl.textContent = `${nameVal}, заявка на программу «${formatVal}» принята. Удобное окно: ${slotVal}. Свяжусь с вами по контакту ${contactVal}.${goalsText}`;
      }

      formEl.hidden = true;
      if (successPanel) {
        successPanel.hidden = false;
      }
    });

    const resetBtn = container.querySelector('[data-reset-form]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        formEl.reset();
        formEl.hidden = false;
        if (successPanel) successPanel.hidden = true;
        const firstInput = formEl.querySelector('input[name="name"]');
        if (firstInput) firstInput.focus();
      });
    }
  }

  function initBooking() {
    document.querySelectorAll('[data-booking-form]').forEach(bindBookingForm);

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-drawer]');
      if (!trigger) return;
      const formatValue = trigger.getAttribute('data-open-drawer');
      openDrawer(formatValue);
    });

    const drawerClose = document.getElementById('drawerClose');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const drawerDoneBtn = document.getElementById('drawerDoneBtn');

    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    if (drawerDoneBtn) drawerDoneBtn.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (event) => {
      const drawer = document.getElementById('bookingDrawer');
      if (event.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* ========================================================================
     9. Footer Newsletter Form
     ======================================================================== */

  function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');

    if (!form || !emailInput || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = emailInput.value.trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        feedback.textContent = 'Проверьте формат адреса — например, name@domain.ru';
        emailInput.focus();
        return;
      }

      feedback.textContent = `Готово: ${value} добавлен в список заметок о питании.`;
      emailInput.value = '';
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initProgramShelf();
    initQuiz();
    initMechanismExhibit();
    initMethodology();
    initStoryFilter();
    initFaqAccordion();
    initBooking();
    initNewsletter();
  });
})();
