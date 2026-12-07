(() => {
  'use strict';

  const STAGE_DATA = {
    labs: {
      eyebrow: 'Этап диагностики',
      title: 'Анализы и исходная картина',
      text: 'Перед встречей вы заполняете подробную анкету, ведёте привычный дневник питания 5 дней и прикрепляете свежие бланки анализов, если они уже есть. Так мы не тратим время консультации на сбор базовых фактов и сразу переходим к причинам.',
      artifact: 'Письменный разбор маркеров и приоритетов',
      outcome: 'Убираем догадки и лишние покупки добавок'
    },
    diet: {
      eyebrow: 'Этап системы питания',
      title: 'Реалистичный рацион без подсчётов',
      text: 'На основе ваших вкусов, графика и бюджета собираем конструктор тарелки. Вы видите конкретные пропорции белка, сложных углеводов, полезных жиров и клетчатки — и легко применяете их дома, в офисе или в кафе.',
      artifact: 'Конструктор тарелки и корзина продуктов',
      outcome: 'Ровная сытость на 3,5–4 часа без срывов'
    },
    habits: {
      eyebrow: 'Этап образа жизни',
      title: 'Привычки, сон и ритм дня',
      text: 'Питание не работает отдельно от сна, стресса и пауз в течение дня. Мы вводим 2–3 посильных изменения за раз: утренний старт, водный режим, мягкую гигиену сна и понятную стратегию при эмоциональном переедании.',
      artifact: 'Пошаговый план внедрения на 4–6 недель',
      outcome: 'Изменения закрепляются без силы воли'
    },
    support: {
      eyebrow: 'Этап закрепления',
      title: 'Сопровождение и контроль динамики',
      text: 'Во время внедрения возникают живые вопросы: что выбрать в поездке, как скорректировать ужин после тренировки, почему изменилось самочувствие. Регулярная обратная связь помогает спокойно докрутить систему под вашу реальность.',
      artifact: 'Обратная связь по тарелкам и итоговая карта',
      outcome: 'Устойчивый результат, который остаётся с вами'
    }
  };

  const GOAL_LABELS = {
    energy: 'усталость и спад сил днём',
    cravings: 'тяга к сладкому и перекусы',
    digestion: 'дискомфорт и тяжесть в ЖКТ',
    labs: 'разбор свежих анализов и дефицитов',
    weight: 'стабилизация веса без жёстких диет',
    recovery: 'восстановление ресурса после нагрузок'
  };

  const FORMATS = {
    labs: {
      name: 'Разбор анализов и коррекция дефицитов',
      price: '7 500 ₽',
      duration: '60 минут онлайн',
      deliverables: [
        'Оценка ваших бланков анализов по оптимальным, а не только «крайним» значениям',
        'Понятная приоритетная схема восполнения дефицитов без лишних банок',
        'Письменное PDF-резюме встречи и перечень контрольных маркеров'
      ]
    },
    base: {
      name: 'Базовая консультация и система питания',
      price: '12 900 ₽',
      duration: '90 минут онлайн + 14 дней в чате',
      deliverables: [
        'Анализ дневника питания за 5 дней и поиск причин спадов энергии или тяги к сладкому',
        'Персональный конструктор тарелки под ваш график, семью и вкусовые привычки',
        'Подробный PDF-план и 2 недели ответов на вопросы по внедрению в Telegram'
      ]
    },
    guided: {
      name: 'Индивидуальное сопровождение (6 недель)',
      price: '28 000 ₽',
      duration: '6 недель · 4 онлайн-встречи',
      deliverables: [
        'Стартовая диагностическая сессия 90 минут и 3 контрольных созвона раз в 2 недели',
        'Спокойная обратная связь по реальным тарелкам, кафе и поездкам в чате',
        'Корректировка схемы по самочувствию и итоговая карта для самостоятельной жизни'
      ]
    }
  };

  const state = {
    selectedGoals: ['energy'],
    pace: 'plan',
    recommendedFormat: FORMATS.base.name,
    lastFocusedElement: null
  };

  function initHeader() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (header) {
      const syncScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      syncScroll();
      window.addEventListener('scroll', syncScroll, { passive: true });
    }

    if (toggle && mobileMenu) {
      const closeMenu = () => {
        toggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      };

      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        mobileMenu.hidden = isOpen;
      });

      mobileMenu.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', closeMenu);
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
          closeMenu();
        }
      });
    }
  }

  function initReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!revealEls.length) {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  function initMethodology() {
    const stageButtons = Array.from(document.querySelectorAll('.diagram-stage'));
    const eyebrowEl = document.getElementById('stageEyebrow');
    const titleEl = document.getElementById('stageTitle');
    const textEl = document.getElementById('stageText');
    const artifactEl = document.getElementById('stageArtifact');
    const outcomeEl = document.getElementById('stageOutcome');

    if (!stageButtons.length || !eyebrowEl || !titleEl || !textEl || !artifactEl || !outcomeEl) {
      return;
    }

    const selectStage = (btn) => {
      const key = btn.dataset.stage;
      const data = STAGE_DATA[key];
      if (!data) {
        return;
      }

      stageButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });

      eyebrowEl.textContent = data.eyebrow;
      titleEl.textContent = data.title;
      textEl.textContent = data.text;
      artifactEl.textContent = data.artifact;
      outcomeEl.textContent = data.outcome;
    };

    stageButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectStage(btn));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          const next = stageButtons[(idx + 1) % stageButtons.length];
          selectStage(next);
          next.focus();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          const prev = stageButtons[(idx - 1 + stageButtons.length) % stageButtons.length];
          selectStage(prev);
          prev.focus();
        }
      });
    });
  }

  function buildRecommendation(goals, pace) {
    const hasLabs = goals.includes('labs');
    const hasComplex = goals.some((g) => ['weight', 'digestion', 'recovery', 'cravings'].includes(g));

    let formatKey = 'base';
    if (pace === 'guided') {
      formatKey = 'guided';
    } else if (pace === 'focused' && (hasLabs || goals.length <= 1)) {
      formatKey = 'labs';
    } else if (goals.length === 1 && hasLabs && pace !== 'guided') {
      formatKey = 'labs';
    } else if (goals.length >= 3 && hasComplex) {
      formatKey = 'guided';
    } else {
      formatKey = 'base';
    }

    const format = FORMATS[formatKey];
    const readableGoals = goals.map((g) => GOAL_LABELS[g]).filter(Boolean);

    let reason = '';
    if (!readableGoals.length) {
      reason = 'Базовая консультация подойдёт как спокойная точка входа: разберём ваш текущий рацион, образ жизни и при необходимости составим адресный список анализов.';
    } else if (formatKey === 'labs') {
      reason = `При фокусе на теме «${readableGoals.join(' и ')}» достаточно точечной встречи: спокойно разберём бланки, отсечём лишние добавки и наметим приоритеты без переплаты за лишний объём.`;
    } else if (formatKey === 'guided') {
      reason = `Вы отметили комплексный запрос (${readableGoals.join(', ')}). Формат 6-недельного сопровождения позволит внедрять изменения постепенно и корректировать рацион по живому самочувствию.`;
    } else {
      reason = `Оптимальное решение под ваш запрос (${readableGoals.join(', ')}): соединим оценку анализов с пересборкой ежедневной тарелки, чтобы вы сразу получили ясный план действий.`;
    }

    return { format, reason, readableGoals };
  }

  function initQuiz(openDrawer) {
    const goalButtons = Array.from(document.querySelectorAll('.quiz-chip'));
    const paceButtons = Array.from(document.querySelectorAll('.pace-pill'));
    const counterEl = document.getElementById('quizCounter');
    const limitHintEl = document.getElementById('quizLimitHint');
    const resetBtn = document.getElementById('quizReset');
    const resultTitle = document.getElementById('resultTitle');
    const resultPrice = document.getElementById('resultPrice');
    const resultDuration = document.getElementById('resultDuration');
    const resultReason = document.getElementById('resultReason');
    const resultList = document.getElementById('resultList');
    const bookBtn = document.getElementById('quizBookBtn');

    if (!goalButtons.length || !resultTitle || !resultList || !bookBtn) {
      return;
    }

    const renderQuiz = () => {
      goalButtons.forEach((btn) => {
        const selected = state.selectedGoals.includes(btn.dataset.goal);
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });

      paceButtons.forEach((btn) => {
        const selected = btn.dataset.pace === state.pace;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-checked', String(selected));
      });

      if (counterEl) {
        counterEl.textContent = `Выбрано: ${state.selectedGoals.length}`;
      }
      if (limitHintEl) {
        limitHintEl.textContent = state.selectedGoals.length >= 3
          ? 'Выбрано максимум 3 запроса — снимите один, чтобы заменить'
          : 'Можно выбрать до 3 запросов';
      }

      const { format, reason } = buildRecommendation(state.selectedGoals, state.pace);
      state.recommendedFormat = format.name;

      resultTitle.textContent = format.name;
      if (resultPrice) resultPrice.textContent = format.price;
      if (resultDuration) resultDuration.textContent = format.duration;
      if (resultReason) resultReason.textContent = reason;

      resultList.innerHTML = '';
      format.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        resultList.appendChild(li);
      });
    };

    goalButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const goal = btn.dataset.goal;
        if (!goal) {
          return;
        }
        const idx = state.selectedGoals.indexOf(goal);
        if (idx >= 0) {
          state.selectedGoals.splice(idx, 1);
        } else if (state.selectedGoals.length < 3) {
          state.selectedGoals.push(goal);
        }
        renderQuiz();
      });
    });

    paceButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.pace) {
          return;
        }
        state.pace = btn.dataset.pace;
        renderQuiz();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.selectedGoals = [];
        state.pace = 'plan';
        renderQuiz();
      });
    }

    bookBtn.addEventListener('click', () => {
      const labels = state.selectedGoals.map((g) => GOAL_LABELS[g]).filter(Boolean);
      openDrawer({
        format: state.recommendedFormat,
        quizSummary: labels.length ? labels.join('; ') : ''
      });
    });

    renderQuiz();
  }

  function initFaq() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) {
      return;
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        triggers.forEach((other) => {
          const panelId = other.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;
          other.setAttribute('aria-expanded', 'false');
          if (panel) {
            panel.hidden = true;
          }
        });

        if (!isExpanded) {
          const panelId = trigger.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;
          trigger.setAttribute('aria-expanded', 'true');
          if (panel) {
            panel.hidden = false;
          }
        }
      });
    });
  }

  function initBookingDrawer() {
    const drawer = document.getElementById('bookingDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerClose');
    const doneBtn = document.getElementById('drawerDoneBtn');
    const form = document.getElementById('bookingForm');
    const successView = document.getElementById('drawerSuccess');
    const successSummary = document.getElementById('successSummary');
    const formatSelect = document.getElementById('bookingFormat');
    const quizSummaryBox = document.getElementById('drawerQuizSummary');
    const quizSummaryText = document.getElementById('drawerQuizText');
    const nameInput = document.getElementById('bookingName');
    const contactInput = document.getElementById('bookingContact');
    const slotInput = document.getElementById('bookingSlot');
    const errorName = document.getElementById('errorName');
    const errorContact = document.getElementById('errorContact');
    const slotButtons = Array.from(document.querySelectorAll('.slot-btn'));

    if (!drawer || !backdrop || !form) {
      return () => {};
    }

    const clearErrors = () => {
      if (errorName) errorName.textContent = '';
      if (errorContact) errorContact.textContent = '';
      if (nameInput) nameInput.classList.remove('has-error');
      if (contactInput) contactInput.classList.remove('has-error');
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.classList.remove('drawer-open');
      window.setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      }, 280);

      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
        state.lastFocusedElement.focus();
      }
    };

    const openDrawer = ({ format, quizSummary } = {}) => {
      state.lastFocusedElement = document.activeElement;
      clearErrors();

      form.hidden = false;
      if (successView) {
        successView.hidden = true;
      }

      if (format && formatSelect) {
        const matchingOption = Array.from(formatSelect.options).find((opt) => opt.value === format);
        if (matchingOption) {
          formatSelect.value = format;
        }
      }

      if (quizSummaryBox && quizSummaryText) {
        if (quizSummary) {
          quizSummaryText.textContent = quizSummary;
          quizSummaryBox.hidden = false;
        } else {
          quizSummaryText.textContent = '';
          quizSummaryBox.hidden = true;
        }
      }

      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.classList.add('drawer-open');

      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        if (nameInput) {
          nameInput.focus();
        }
      });
    };

    document.querySelectorAll('[data-open-drawer]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openDrawer({
          format: trigger.getAttribute('data-open-drawer') || FORMATS.base.name,
          quizSummary: ''
        });
      });
    });

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.slot || '';
        slotButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-selected', active);
          other.setAttribute('aria-checked', String(active));
        });
        if (slotInput) {
          slotInput.value = value;
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (doneBtn) doneBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (errorName) errorName.textContent = '';
        nameInput.classList.remove('has-error');
      });
    }

    if (contactInput) {
      contactInput.addEventListener('input', () => {
        if (errorContact) errorContact.textContent = '';
        contactInput.classList.remove('has-error');
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const contactVal = contactInput ? contactInput.value.trim() : '';
      let valid = true;

      if (nameVal.length < 2) {
        if (errorName) errorName.textContent = 'Укажите, пожалуйста, как к вам обращаться.';
        if (nameInput) nameInput.classList.add('has-error');
        valid = false;
      }

      if (contactVal.length < 4) {
        if (errorContact) errorContact.textContent = 'Оставьте Telegram @username или номер телефона для связи.';
        if (contactInput) contactInput.classList.add('has-error');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector('.has-error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedFormat = formatSelect ? formatSelect.value : FORMATS.base.name;
      const selectedSlot = slotInput ? slotInput.value : 'День';

      if (successSummary) {
        successSummary.textContent = `${nameVal}, заявка на «${selectedFormat}» (${selectedSlot}) сохранена. Свяжусь с вами по контакту ${contactVal}.`;
      }

      form.reset();
      if (slotInput) {
        slotInput.value = 'День (13:00–17:00)';
      }
      slotButtons.forEach((btn) => {
        const isDefault = btn.dataset.slot === 'День (13:00–17:00)';
        btn.classList.toggle('is-selected', isDefault);
        btn.setAttribute('aria-checked', String(isDefault));
      });

      form.hidden = true;
      if (successView) {
        successView.hidden = false;
      }
    });

    return openDrawer;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initReveal();
    initMethodology();
    initFaq();
    const openDrawer = initBookingDrawer();
    initQuiz(openDrawer);
  });
})();
