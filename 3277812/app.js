(() => {
  'use strict';

  const MACHINE_META = {
    domestic: {
      codeLabel: 'БЫТОВАЯ',
      selectValue: 'Бытовая швейная машина',
      priceFactor: 1.0,
      timeDelta: 0
    },
    industrial: {
      codeLabel: 'ПРОМЫШЛЕННАЯ',
      selectValue: 'Промышленная машина',
      priceFactor: 1.45,
      timeDelta: 15
    },
    overlock: {
      codeLabel: 'ОВЕРЛОК',
      selectValue: 'Оверлок / коверлок',
      priceFactor: 1.3,
      timeDelta: 15
    },
    embroidery: {
      codeLabel: 'ВЫШИВАЛЬНАЯ',
      selectValue: 'Вышивальная машина',
      priceFactor: 1.55,
      timeDelta: 25
    }
  };

  const SYMPTOMS = {
    'thread-break': {
      code: 'СМП-01',
      title: 'Рвёт верхнюю или нижнюю нить',
      selectValue: 'Рвёт верхнюю или нижнюю нить',
      visitRate: '96% за 1 визит',
      cause: 'Микрозаусенец на носике челнока или отверстии игольной пластины после удара иглы, забитый пылью регулятор верхнего натяжения либо смещение фазы нитепритягивателя.',
      steps: [
        'Разборка и очистка челночного отсека и тарелочек натяжителя',
        'Шлифовка и полировка заусенцев на носике челнока и игольной пластине',
        'Калибровка натяжения верхней и нижней нити на тестовой ткани'
      ],
      priceMin: 1400,
      priceMax: 2200,
      timeMin: 45,
      timeMax: 60
    },
    'skip-stitch': {
      code: 'СМП-02',
      title: 'Пропускает стежки на строчке',
      selectValue: 'Пропускает стежки',
      visitRate: '95% за 1 визит',
      cause: 'Увеличенный зазор между иглой и носиком челнока (или петлителя), сбитая высота игловодителя после шитья толстых швов либо люфт в шестерне нижнего вала.',
      steps: [
        'Замер и выставление высоты игловодителя по контрольным меткам',
        'Регулировка зазора «игла — носик челнока» до 0,05–0,1 мм',
        'Контрольная прошивка на трикотаже, шифоне и плотном дениме'
      ],
      priceMin: 1700,
      priceMax: 2600,
      timeMin: 50,
      timeMax: 75
    },
    'hook-knock': {
      code: 'СМП-03',
      title: 'Стучит челнок или заклинило вал',
      selectValue: 'Стучит челнок / заклинило вал',
      visitRate: '91% за 1 визит',
      cause: 'Намотавшаяся и спрессованная нить на оси челнока, проворот шестерни синхронизации, выработка втулки или пересохшая смазка в главном валу.',
      steps: [
        'Демонтаж челночного механизма и удаление заклинивших нитей и налёта',
        'Восстановление фазы синхронизации главного и нижнего валов',
        'Промывка узлов, смазка синтетическим маслом и проверка на максимальных оборотах'
      ],
      priceMin: 1900,
      priceMax: 3100,
      timeMin: 60,
      timeMax: 90
    },
    'no-feed': {
      code: 'СМП-04',
      title: 'Не тянет ткань или буксует на месте',
      selectValue: 'Не тянет ткань / буксует',
      visitRate: '97% за 1 визит',
      cause: 'Опущена или изношена зубчатая рейка транспортера, забита спрессованным пухом между зубьями либо ослабла пружина прижимной лапки.',
      steps: [
        'Очистка транспортера ткани и проверка эксцентрика подачи',
        'Выставление высоты подъёма зубчатой рейки над игольной пластиной',
        'Настройка давления лапки и длины стежка без пробуксовки на стыках'
      ],
      priceMin: 1400,
      priceMax: 2300,
      timeMin: 40,
      timeMax: 65
    },
    'loops-bottom': {
      code: 'СМП-05',
      title: 'Петляет строчка и путает нить снизу',
      selectValue: 'Петляет строчка снизу',
      visitRate: '98% за 1 визит',
      cause: 'Нет рабочего сжатия в регуляторе верхней нити, ослаблен винт пластинчатой пружины шпульного колпачка или застревает компенсационная пружина.',
      steps: [
        'Ревизия и очистка узла верхнего натяжения и компенсационной пружины',
        'Настройка шпульного колпачка по динамометру натяжения',
        'Балансировка переплетения нитей ровно внутри слоя ткани'
      ],
      priceMin: 1300,
      priceMax: 2100,
      timeMin: 40,
      timeMax: 55
    },
    'pedal-motor': {
      code: 'СМП-06',
      title: 'Не работает педаль или греется мотор',
      selectValue: 'Не работает педаль / греется мотор',
      visitRate: '90% за 1 визит',
      cause: 'Износ графитовых щёток электропривода, подгорание контактов реостата педали, обрыв провода у штекера или растяжение приводного ремня.',
      steps: [
        'Диагностика педали, шнура питания и электродвигателя мультиметром',
        'Замена угольных щёток / ремня либо ремонт платы и контактов педали',
        'Проверка плавности старта на малых оборотах и нагрева под нагрузкой'
      ],
      priceMin: 1600,
      priceMax: 2900,
      timeMin: 50,
      timeMax: 85
    }
  };

  let activeDiagMachine = 'domestic';
  let activeSymptomKey = 'thread-break';
  let lastTriggerEl = null;

  function roundToHundred(value) {
    return Math.round(value / 100) * 100;
  }

  function formatNum(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function formatRub(value) {
    return `${formatNum(value)} ₽`;
  }

  function getCurrentTimeStr() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function computeDiagnostic(machineKey, symptomKey) {
    const machine = MACHINE_META[machineKey] || MACHINE_META.domestic;
    const symptom = SYMPTOMS[symptomKey] || SYMPTOMS['thread-break'];
    const pMin = roundToHundred(symptom.priceMin * machine.priceFactor);
    const pMax = roundToHundred(symptom.priceMax * machine.priceFactor);
    const tMin = symptom.timeMin + machine.timeDelta;
    const tMax = symptom.timeMax + machine.timeDelta;

    return {
      machine,
      symptom,
      priceText: `${formatNum(pMin)} – ${formatNum(pMax)} ₽`,
      timeText: `${tMin}–${tMax} мин`
    };
  }

  function findMachineKeyBySelectValue(val) {
    for (const [key, meta] of Object.entries(MACHINE_META)) {
      if (meta.selectValue === val) return key;
    }
    return 'domestic';
  }

  function findSymptomKeyBySelectValue(val) {
    for (const [key, item] of Object.entries(SYMPTOMS)) {
      if (item.selectValue === val) return key;
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Workshop Perimeter Markings: Left 64px Calibration Ruler & Scroll Rail
  // ---------------------------------------------------------------------------
  const benchRuler = document.getElementById('benchRuler');
  const masthead = document.getElementById('masthead');
  const railThumb = document.getElementById('railThumb');
  const railReadout = document.getElementById('railReadout');

  function buildBenchRuler() {
    if (!benchRuler) return;
    benchRuler.innerHTML = '';
    const height = window.innerHeight || 900;
    const step = 64;
    let index = 0;
    for (let y = 72; y < height - 16; y += step) {
      const mark = document.createElement('div');
      mark.className = index % 4 === 0 ? 'ruler-mark is-red' : 'ruler-mark';
      mark.style.top = `${y}px`;
      const label = document.createElement('span');
      label.textContent = String(index * step).padStart(2, '0');
      mark.appendChild(label);
      benchRuler.appendChild(mark);
      index += 1;
    }
  }

  function updateScrollChrome() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    if (masthead) {
      masthead.classList.toggle('is-scrolled', scrollY > 12);
    }

    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (railThumb && railThumb.parentElement) {
      const trackHeight = railThumb.parentElement.clientHeight || 0;
      const travel = Math.max(0, trackHeight - 5);
      railThumb.style.transform = `translate(-50%, ${Math.round(ratio * travel)}px)`;
    }
    if (railReadout) {
      railReadout.textContent = `${String(Math.round(ratio * 100)).padStart(2, '0')}%`;
    }
  }

  buildBenchRuler();
  updateScrollChrome();
  window.addEventListener('resize', buildBenchRuler, { passive: true });
  window.addEventListener('scroll', updateScrollChrome, { passive: true });

  // Subtle physical tilt on the hero calibration loupe (desktop fine pointer only)
  const heroLoupe = document.getElementById('heroLoupe');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (heroLoupe && !prefersReducedMotion && hasFinePointer) {
    const heroSection = heroLoupe.closest('.hero');
    if (heroSection) {
      heroSection.addEventListener('mousemove', (event) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        heroLoupe.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }, { passive: true });

      heroSection.addEventListener('mouseleave', () => {
        heroLoupe.style.transform = 'translate3d(0, 0, 0)';
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Split Masthead Navigation Drawer
  // ---------------------------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const navDrawer = document.getElementById('navDrawer');

  function closeNavDrawer() {
    if (!menuToggle || !navDrawer) return;
    navDrawer.classList.remove('is-open');
    navDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('is-open');
      navDrawer.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeNavDrawer);
    });
  }

  // ---------------------------------------------------------------------------
  // Accessible Equipment Tabs (Keyboard ArrowLeft / ArrowRight / Home / End)
  // ---------------------------------------------------------------------------
  const equipTabs = Array.from(document.querySelectorAll('[data-equip-tab]'));
  const equipPanels = Array.from(document.querySelectorAll('.equip-panel'));

  function activateEquipTab(tabEl) {
    if (!tabEl) return;
    const targetId = tabEl.getAttribute('aria-controls');

    equipTabs.forEach((tab) => {
      const isSelected = tab === tabEl;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    equipPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  }

  equipTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateEquipTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (index + 1) % equipTabs.length;
      if (event.key === 'ArrowLeft') nextIdx = (index - 1 + equipTabs.length) % equipTabs.length;
      if (event.key === 'Home') nextIdx = 0;
      if (event.key === 'End') nextIdx = equipTabs.length - 1;
      if (nextIdx !== null) {
        event.preventDefault();
        activateEquipTab(equipTabs[nextIdx]);
        equipTabs[nextIdx].focus();
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Interactive Diagnostic Calculator
  // ---------------------------------------------------------------------------
  const machineChips = Array.from(document.querySelectorAll('[data-diag-machine]'));
  const symptomButtons = Array.from(document.querySelectorAll('[data-symptom]'));
  const diagCodeEl = document.getElementById('diagCode');
  const diagTitleEl = document.getElementById('diagTitle');
  const diagVisitRateEl = document.getElementById('diagVisitRate');
  const diagCauseEl = document.getElementById('diagCause');
  const diagStepsEl = document.getElementById('diagSteps');
  const diagPriceEl = document.getElementById('diagPrice');
  const diagTimeEl = document.getElementById('diagTime');

  function renderDiagnostic() {
    const result = computeDiagnostic(activeDiagMachine, activeSymptomKey);
    if (diagCodeEl) {
      diagCodeEl.textContent = `КАРТА ДИАГНОСТИКИ · ${result.symptom.code} · ${result.machine.codeLabel}`;
    }
    if (diagTitleEl) diagTitleEl.textContent = result.symptom.title;
    if (diagVisitRateEl) diagVisitRateEl.textContent = result.symptom.visitRate;
    if (diagCauseEl) diagCauseEl.textContent = result.symptom.cause;
    if (diagPriceEl) diagPriceEl.textContent = result.priceText;
    if (diagTimeEl) diagTimeEl.textContent = result.timeText;

    if (diagStepsEl) {
      diagStepsEl.innerHTML = '';
      result.symptom.steps.forEach((stepText) => {
        const li = document.createElement('li');
        li.textContent = stepText;
        diagStepsEl.appendChild(li);
      });
    }
  }

  machineChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeDiagMachine = chip.getAttribute('data-diag-machine') || 'domestic';
      machineChips.forEach((btn) => {
        const isCurrent = btn === chip;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });
      renderDiagnostic();
    });
  });

  symptomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSymptomKey = btn.getAttribute('data-symptom') || 'thread-break';
      symptomButtons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-pressed', String(isCurrent));
      });
      renderDiagnostic();
    });
  });

  // ---------------------------------------------------------------------------
  // Main Order Form & Live Telegram Preview
  // ---------------------------------------------------------------------------
  const orderForm = document.getElementById('orderForm');
  const orderName = document.getElementById('orderName');
  const orderPhone = document.getElementById('orderPhone');
  const orderMachineType = document.getElementById('orderMachineType');
  const orderModel = document.getElementById('orderModel');
  const orderSymptom = document.getElementById('orderSymptom');
  const orderComment = document.getElementById('orderComment');
  const errOrderName = document.getElementById('errOrderName');
  const errOrderPhone = document.getElementById('errOrderPhone');
  const orderStatus = document.getElementById('orderStatus');
  const orderStatusTitle = document.getElementById('orderStatusTitle');
  const orderStatusText = document.getElementById('orderStatusText');

  const tgTicketHeader = document.getElementById('tgTicketHeader');
  const tgName = document.getElementById('tgName');
  const tgPhone = document.getElementById('tgPhone');
  const tgMachine = document.getElementById('tgMachine');
  const tgModel = document.getElementById('tgModel');
  const tgSymptom = document.getElementById('tgSymptom');
  const tgEstimate = document.getElementById('tgEstimate');
  const tgUrgency = document.getElementById('tgUrgency');
  const tgComment = document.getElementById('tgComment');
  const tgTime = document.getElementById('tgTime');
  const tgDeliveryState = document.getElementById('tgDeliveryState');
  const tgMasterReply = document.getElementById('tgMasterReply');
  const copyTgBtn = document.getElementById('copyTgBtn');
  const copyTgLabel = document.getElementById('copyTgLabel');

  function getSelectedUrgency() {
    if (!orderForm) return 'Срочно сегодня (за 90 мин)';
    const checked = orderForm.querySelector('input[name="urgency"]:checked');
    return checked ? checked.value : 'Срочно сегодня (за 90 мин)';
  }

  function setPreviewField(el, value, fallbackText) {
    if (!el) return;
    const trimmed = (value || '').trim();
    if (trimmed) {
      el.textContent = trimmed;
      el.classList.remove('is-placeholder');
    } else {
      el.textContent = fallbackText;
      el.classList.add('is-placeholder');
    }
  }

  function getEstimateTextForOrder(machineSelectVal, symptomSelectVal) {
    const machineKey = findMachineKeyBySelectValue(machineSelectVal);
    const symptomKey = findSymptomKeyBySelectValue(symptomSelectVal);
    if (!symptomKey) {
      const base = roundToHundred(1400 * (MACHINE_META[machineKey]?.priceFactor || 1));
      return `от ${formatRub(base)} · 45–60 мин`;
    }
    const diag = computeDiagnostic(machineKey, symptomKey);
    return `${diag.priceText} · ${diag.timeText}`;
  }

  function updateMainTelegramPreview(sentTicketId) {
    const nameVal = orderName ? orderName.value : '';
    const phoneVal = orderPhone ? orderPhone.value : '';
    const machineVal = orderMachineType ? orderMachineType.value : 'Бытовая швейная машина';
    const modelVal = orderModel ? orderModel.value : '';
    const symptomVal = orderSymptom ? orderSymptom.value : 'Рвёт верхнюю или нижнюю нить';
    const urgencyVal = getSelectedUrgency();
    const commentVal = orderComment ? orderComment.value : '';

    setPreviewField(tgName, nameVal, 'Не указано');
    setPreviewField(tgPhone, phoneVal, '+7 (___) ___-__-__');
    if (tgMachine) tgMachine.textContent = machineVal;
    setPreviewField(tgModel, modelVal, 'Уточнит при звонке');
    if (tgSymptom) tgSymptom.textContent = symptomVal;
    if (tgEstimate) tgEstimate.textContent = getEstimateTextForOrder(machineVal, symptomVal);
    if (tgUrgency) tgUrgency.textContent = urgencyVal;
    setPreviewField(tgComment, commentVal, 'Без комментария');
    if (tgTime) tgTime.textContent = getCurrentTimeStr();

    if (sentTicketId) {
      if (tgTicketHeader) tgTicketHeader.textContent = `Заявка #${sentTicketId} · Отправлено`;
      if (tgDeliveryState) {
        tgDeliveryState.classList.add('is-sent');
        tgDeliveryState.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="18 6 9 17 4 12"/><polyline points="22 10 13 21 11 19"/></svg>' +
          '<span>Доставлено мастеру</span>';
      }
      if (tgMasterReply) tgMasterReply.hidden = false;
    } else {
      if (tgTicketHeader) tgTicketHeader.textContent = 'Новая заявка · Черновик';
      if (tgDeliveryState) {
        tgDeliveryState.classList.remove('is-sent');
        tgDeliveryState.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' +
          '<span>Готово к отправке</span>';
      }
      if (tgMasterReply) tgMasterReply.hidden = true;
    }
  }

  function buildPlainTelegramText() {
    const machineVal = orderMachineType ? orderMachineType.value : 'Бытовая швейная машина';
    const symptomVal = orderSymptom ? orderSymptom.value : '';
    const lines = [
      'Заявка на ремонт швейного оборудования (Громов Сервис)',
      `Клиент: ${(orderName?.value || '').trim() || 'Не указано'}`,
      `Контакт: ${(orderPhone?.value || '').trim() || 'Не указан'}`,
      `Техника: ${machineVal}`,
      `Модель: ${(orderModel?.value || '').trim() || 'Уточнит при звонке'}`,
      `Симптом: ${symptomVal}`,
      `Ориентир: ${getEstimateTextForOrder(machineVal, symptomVal)}`,
      `Срочность: ${getSelectedUrgency()}`,
      `Комментарий: ${(orderComment?.value || '').trim() || 'Без комментария'}`
    ];
    return lines.join('\n');
  }

  function validateContact(value) {
    const clean = (value || '').trim();
    if (!clean) return false;
    if (clean.startsWith('@') && clean.length >= 4) return true;
    const digits = clean.replace(/\D/g, '');
    return digits.length >= 10;
  }

  if (orderForm) {
    orderForm.addEventListener('input', () => {
      if (errOrderName && orderName.value.trim()) errOrderName.textContent = '';
      if (errOrderPhone && validateContact(orderPhone.value)) errOrderPhone.textContent = '';
      if (orderStatus) orderStatus.hidden = true;
      updateMainTelegramPreview(null);
    });

    orderForm.addEventListener('change', () => {
      if (orderStatus) orderStatus.hidden = true;
      updateMainTelegramPreview(null);
    });

    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;

      if (!orderName || orderName.value.trim().length < 2) {
        if (errOrderName) errOrderName.textContent = 'Укажите имя (минимум 2 символа).';
        isValid = false;
      } else if (errOrderName) {
        errOrderName.textContent = '';
      }

      if (!orderPhone || !validateContact(orderPhone.value)) {
        if (errOrderPhone) errOrderPhone.textContent = 'Введите телефон (от 10 цифр) или @username в Telegram.';
        isValid = false;
      } else if (errOrderPhone) {
        errOrderPhone.textContent = '';
      }

      if (!isValid) {
        if (errOrderName && errOrderName.textContent) orderName?.focus();
        else orderPhone?.focus();
        return;
      }

      const ticketNum = `SM-${Math.floor(4200 + Math.random() * 5000)}`;
      updateMainTelegramPreview(ticketNum);

      if (orderStatus && orderStatusTitle && orderStatusText) {
        orderStatusTitle.textContent = `Заявка #${ticketNum} отправлена мастеру в Telegram`;
        orderStatusText.textContent = `Алексей Громов получил карточку по «${orderMachineType.value}» и перезвонит на ${orderPhone.value.trim()} в течение 10 минут.`;
        orderStatus.hidden = false;
      }
    });
  }

  if (copyTgBtn && copyTgLabel) {
    copyTgBtn.addEventListener('click', async () => {
      const text = buildPlainTelegramText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        copyTgLabel.textContent = 'Скопировано';
        window.setTimeout(() => {
          copyTgLabel.textContent = 'Скопировать текст';
        }, 2000);
      } catch (_err) {
        copyTgLabel.textContent = 'Текст готов в форме';
      }
    });
  }

  // Prefill from Equipment Tabs -> Main Order Form
  document.querySelectorAll('[data-order-machine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const machineLabel = btn.getAttribute('data-order-machine');
      if (orderMachineType && machineLabel) {
        orderMachineType.value = machineLabel;
        updateMainTelegramPreview(null);
      }
      const orderSection = document.getElementById('order');
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => orderName?.focus(), 450);
    });
  });

  // Prefill from Diagnostic Calculator -> Main Order Form
  const applyDiagBtn = document.getElementById('applyDiagBtn');
  if (applyDiagBtn) {
    applyDiagBtn.addEventListener('click', () => {
      const result = computeDiagnostic(activeDiagMachine, activeSymptomKey);
      if (orderMachineType) orderMachineType.value = result.machine.selectValue;
      if (orderSymptom) orderSymptom.value = result.symptom.selectValue;
      if (orderComment && !orderComment.value.trim()) {
        orderComment.value = `Из калькулятора: ${result.symptom.title} (ориентир ${result.priceText}).`;
      }
      updateMainTelegramPreview(null);
      const orderSection = document.getElementById('order');
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => orderName?.focus(), 450);
    });
  }

  // ---------------------------------------------------------------------------
  // Quick Call Modal & Mini Telegram Preview
  // ---------------------------------------------------------------------------
  const callModal = document.getElementById('callModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalOrderForm = document.getElementById('modalOrderForm');
  const modalName = document.getElementById('modalName');
  const modalPhone = document.getElementById('modalPhone');
  const modalMachine = document.getElementById('modalMachine');
  const modalSymptom = document.getElementById('modalSymptom');
  const errModalName = document.getElementById('errModalName');
  const errModalPhone = document.getElementById('errModalPhone');
  const modalStatus = document.getElementById('modalStatus');
  const modalStatusTitle = document.getElementById('modalStatusTitle');
  const modalStatusText = document.getElementById('modalStatusText');

  const modalTgTitle = document.getElementById('modalTgTitle');
  const modalTgName = document.getElementById('modalTgName');
  const modalTgPhone = document.getElementById('modalTgPhone');
  const modalTgMachine = document.getElementById('modalTgMachine');
  const modalTgSymptom = document.getElementById('modalTgSymptom');
  const modalTgTime = document.getElementById('modalTgTime');
  const modalTgDelivery = document.getElementById('modalTgDelivery');

  function updateModalTelegramPreview(ticketId) {
    setPreviewField(modalTgName, modalName?.value || '', 'Не указано');
    setPreviewField(modalTgPhone, modalPhone?.value || '', '+7 (___) ___-__-__');
    if (modalTgMachine && modalMachine) modalTgMachine.textContent = modalMachine.value;
    if (modalTgSymptom && modalSymptom) modalTgSymptom.textContent = modalSymptom.value;
    if (modalTgTime) modalTgTime.textContent = getCurrentTimeStr();

    if (ticketId) {
      if (modalTgTitle) modalTgTitle.textContent = `Срочный вызов #${ticketId}`;
      if (modalTgDelivery) {
        modalTgDelivery.classList.add('is-sent');
        modalTgDelivery.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="18 6 9 17 4 12"/><polyline points="22 10 13 21 11 19"/></svg>' +
          '<span>Доставлено</span>';
      }
    } else {
      if (modalTgTitle) modalTgTitle.textContent = 'Срочный вызов · Черновик';
      if (modalTgDelivery) {
        modalTgDelivery.classList.remove('is-sent');
        modalTgDelivery.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' +
          '<span>Ожидает отправки</span>';
      }
    }
  }

  function openCallModal(prefill) {
    if (!callModal) return;
    closeNavDrawer();
    lastTriggerEl = document.activeElement;
    if (prefill && prefill.machine && modalMachine) {
      modalMachine.value = prefill.machine;
    }
    if (prefill && prefill.symptom && modalSymptom) {
      modalSymptom.value = prefill.symptom;
    }
    if (modalStatus) modalStatus.hidden = true;
    if (errModalName) errModalName.textContent = '';
    if (errModalPhone) errModalPhone.textContent = '';
    updateModalTelegramPreview(null);

    callModal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => modalName?.focus(), 40);
  }

  function closeCallModal() {
    if (!callModal || callModal.hidden) return;
    callModal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-modal="call"]').forEach((trigger) => {
    trigger.addEventListener('click', () => openCallModal());
  });

  const openDiagModalBtn = document.getElementById('openDiagModalBtn');
  if (openDiagModalBtn) {
    openDiagModalBtn.addEventListener('click', () => {
      const result = computeDiagnostic(activeDiagMachine, activeSymptomKey);
      openCallModal({
        machine: result.machine.selectValue,
        symptom: result.symptom.selectValue
      });
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeCallModal);
  }

  if (callModal) {
    callModal.addEventListener('click', (event) => {
      if (event.target === callModal) closeCallModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (callModal && !callModal.hidden) {
        closeCallModal();
      } else if (navDrawer && navDrawer.classList.contains('is-open')) {
        closeNavDrawer();
      }
    }
  });

  if (modalOrderForm) {
    modalOrderForm.addEventListener('input', () => {
      if (errModalName && modalName.value.trim()) errModalName.textContent = '';
      if (errModalPhone && validateContact(modalPhone.value)) errModalPhone.textContent = '';
      if (modalStatus) modalStatus.hidden = true;
      updateModalTelegramPreview(null);
    });

    modalOrderForm.addEventListener('change', () => {
      if (modalStatus) modalStatus.hidden = true;
      updateModalTelegramPreview(null);
    });

    modalOrderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;

      if (!modalName || modalName.value.trim().length < 2) {
        if (errModalName) errModalName.textContent = 'Укажите ваше имя.';
        isValid = false;
      } else if (errModalName) {
        errModalName.textContent = '';
      }

      if (!modalPhone || !validateContact(modalPhone.value)) {
        if (errModalPhone) errModalPhone.textContent = 'Введите телефон (от 10 цифр) или @username.';
        isValid = false;
      } else if (errModalPhone) {
        errModalPhone.textContent = '';
      }

      if (!isValid) {
        if (errModalName && errModalName.textContent) modalName?.focus();
        else modalPhone?.focus();
        return;
      }

      const ticketNum = `SM-${Math.floor(4200 + Math.random() * 5000)}`;
      updateModalTelegramPreview(ticketNum);

      // Sync to main order form too
      if (orderName) orderName.value = modalName.value.trim();
      if (orderPhone) orderPhone.value = modalPhone.value.trim();
      if (orderMachineType && modalMachine) orderMachineType.value = modalMachine.value;
      if (orderSymptom && modalSymptom) orderSymptom.value = modalSymptom.value;
      updateMainTelegramPreview(ticketNum);

      if (modalStatus && modalStatusTitle && modalStatusText) {
        modalStatusTitle.textContent = `Заявка #${ticketNum} доставлена мастеру`;
        modalStatusText.textContent = `Перезвоним на ${modalPhone.value.trim()} в ближайшие 5–10 минут.`;
        modalStatus.hidden = false;
      }
    });
  }

  // Initial render
  renderDiagnostic();
  updateMainTelegramPreview(null);
  updateModalTelegramPreview(null);
})();
