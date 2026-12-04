(() => {
  'use strict';

  const CATALOG_DATA = {
    windows: {
      title: 'Пластиковые окна Rehau',
      desc: 'Тёплые окна для квартир и домов в Йошкар-Оле. Изготовление по вашим размерам от 5 дней, фурнитура Roto NX и Siegenia.',
      price: 'от 5 490 ₽/м²',
      links: [
        'Rehau Blitz New (60 мм, 3 камеры)',
        'Rehau Blitz Энерго (i-стекло 32 мм)',
        'Rehau Grazio (70 мм, 5 камер)',
        'Rehau Delight-Design (больше света)'
      ]
    },
    balconies: {
      title: 'Балконы и лоджии под ключ',
      desc: 'Тёплое ПВХ-остекление или лёгкие раздвижные алюминиевые рамы Alutech. Вынос по подоконнику, утепление и отделка.',
      price: 'от 24 800 ₽',
      links: [
        'Тёплое остекление Rehau Blitz',
        'Раздвижное алюминиевое Alutech',
        'Утепление и внутренняя обшивка',
        'Вынос балкона и крыша на верхних этажах'
      ]
    },
    doors: {
      title: 'Двери и перегородки',
      desc: 'Входные группы для магазинов, офисов и коттеджей. Усиленные петли, доводчики, многозапорные замки.',
      price: 'от 18 900 ₽',
      links: [
        'Входные ПВХ-двери для коттеджа',
        'Тёплые алюминиевые входные группы',
        'Межкомнатные и балконные двери',
        'Офисные стеклянные перегородки'
      ]
    },
    houses: {
      title: 'Дома, террасы и фасады',
      desc: 'Панорамное остекление загородных домов и веранд в Марий Эл. Ламинация под дерево и антрацит, раздвижные порталы.',
      price: 'от 7 800 ₽/м²',
      links: [
        'Остекление коттеджей с ламинацией',
        'Раздвижные порталы HS / PSK',
        'Террасы, веранды и беседки',
        'Арочные и трапециевидные окна'
      ]
    },
    repair: {
      title: 'Ремонт и сервис окон',
      desc: 'Быстрое устранение продувания и промерзания. Выезд мастера по Йошкар-Оле в день обращения.',
      price: 'от 950 ₽',
      links: [
        'Регулировка и смазка фурнитуры',
        'Замена уплотнителя на EPDM',
        'Замена треснувшего стеклопакета',
        'Установка детских замков и ручек'
      ]
    },
    blinds: {
      title: 'Жалюзи и рулонные шторы',
      desc: 'Системы с креплением на каждую створку без сверления рамы. Точный замер и монтаж за 1 визит.',
      price: 'от 1 450 ₽',
      links: [
        'Кассетные рулонные шторы UNI-2',
        'Системы «День-Ночь» (Зебра)',
        'Горизонтальные алюминиевые жалюзи',
        'Ткани Blackout для спальни'
      ]
    },
    b2b: {
      title: 'Юрлицам и застройщикам',
      desc: 'Остекление коммерческих объектов, школ, офисов и жилых комплексов. Работаем с НДС по ЭДО.',
      price: 'Смета за 24 ч',
      links: [
        'Коммерческое предложение по ТЗ',
        'Тендерное сопровождение 44-ФЗ / 223-ФЗ',
        'Паспорта качества и сертификаты ГОСТ',
        'Сервисное обслуживание объектов'
      ]
    }
  };

  const PROFILE_LABELS = {
    'blitz-std': { name: 'Rehau Blitz Стандарт (60 мм)', depth: '60 мм', baseM2: 5490 },
    'blitz-energo': { name: 'Rehau Blitz Энерго (60 мм)', depth: '60 мм', baseM2: 6350 },
    'grazio': { name: 'Rehau Grazio (70 мм)', depth: '70 мм', baseM2: 7600 }
  };

  const CATEGORY_LABELS = {
    windows: 'Окна в квартиру',
    balconies: 'Балкон или лоджия',
    houses: 'Коттедж, терраса, фасад',
    doors: 'Двери и перегородки',
    repair: 'Ремонт окон',
    blinds: 'Жалюзи и рулонные шторы',
    b2b: 'Юрлицам'
  };

  // =========================================================
  // TOAST
  // =========================================================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 4200);
  }

  // =========================================================
  // 2-LEVEL CATALOG DROPDOWN
  // =========================================================
  const catalogNavList = document.getElementById('catalogNavList');
  const catalogDropdown = document.getElementById('catalogDropdown');
  const catalogDropdownContent = document.getElementById('catalogDropdownContent');
  let activeDropdownCat = null;

  function closeDropdown() {
    if (!catalogDropdown) return;
    catalogDropdown.hidden = true;
    activeDropdownCat = null;
    catalogNavList?.querySelectorAll('.catalog-nav__btn').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function openDropdown(catKey) {
    const data = CATALOG_DATA[catKey];
    if (!data || !catalogDropdown || !catalogDropdownContent) return;

    catalogNavList?.querySelectorAll('.catalog-nav__item').forEach((item) => {
      const btn = item.querySelector('.catalog-nav__btn');
      const isMatch = item.dataset.cat === catKey;
      btn?.setAttribute('aria-expanded', isMatch ? 'true' : 'false');
    });

    catalogDropdownContent.innerHTML = `
      <div>
        <div class="dropdown-title">${data.title}</div>
        <p class="dropdown-desc">${data.desc}</p>
        <button type="button" class="btn btn--secondary btn--sm" data-jump-cat="${catKey}">Перейти к разделу ↓</button>
      </div>
      <div class="dropdown-links">
        ${data.links.map((link) => `<a href="#quiz" data-preset-from-drop="${catKey}">${link}</a>`).join('')}
      </div>
      <div class="dropdown-promo">
        <div class="section-eyebrow">Стоимость</div>
        <div class="dropdown-promo__price">${data.price}</div>
        <button type="button" class="btn btn--primary btn--full btn--sm" data-preset-from-drop="${catKey}">Рассчитать в квизе</button>
      </div>
    `;

    catalogDropdown.hidden = false;
    activeDropdownCat = catKey;
  }

  catalogNavList?.addEventListener('click', (e) => {
    const btn = e.target.closest('.catalog-nav__btn');
    if (!btn) return;
    const item = btn.closest('.catalog-nav__item');
    const catKey = item?.dataset.cat;
    if (!catKey) return;
    if (activeDropdownCat === catKey) {
      closeDropdown();
    } else {
      openDropdown(catKey);
    }
  });

  catalogDropdownContent?.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-cat]');
    if (jumpBtn) {
      const cat = jumpBtn.dataset.jumpCat;
      closeDropdown();
      highlightCatalogCard(cat);
      return;
    }
    const presetLink = e.target.closest('[data-preset-from-drop]');
    if (presetLink) {
      const cat = presetLink.dataset.presetFromDrop;
      closeDropdown();
      presetQuizCategory(cat);
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-catalog')) {
      closeDropdown();
    }
  });

  function highlightCatalogCard(catKey) {
    const cards = document.querySelectorAll('.cat-card');
    cards.forEach((c) => c.classList.remove('is-highlighted'));
    const target = document.querySelector(`.cat-card[data-cat-card="${catKey}"]`);
    if (target) {
      target.classList.add('is-highlighted');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // =========================================================
  // MOBILE DRAWER
  // =========================================================
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn?.addEventListener('click', () => setDrawerOpen(true));
  drawerClose?.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      setDrawerOpen(false);
    }
  });

  document.querySelectorAll('[data-select-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.selectCat;
      if (cat) highlightCatalogCard(cat);
    });
  });

  // =========================================================
  // REHAU PROFILE CARDS & CAD PREVIEW
  // =========================================================
  const winTypeButtons = document.querySelectorAll('[data-win-type]');
  const profileCards = document.querySelectorAll('.profile-card');
  const cadModelLabel = document.getElementById('cadModelLabel');
  const cadDepthText = document.getElementById('cadDepthText');

  winTypeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      winTypeButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const type = btn.dataset.winType; // two | three | balcony
      const cap = type.charAt(0).toUpperCase() + type.slice(1);

      profileCards.forEach((card) => {
        const priceEl = card.querySelector('.profile-card__price');
        const instEl = card.querySelector('.profile-card__installment');
        if (priceEl && priceEl.dataset[`price${cap}`]) {
          priceEl.textContent = priceEl.dataset[`price${cap}`];
        }
        if (instEl && instEl.dataset[`inst${cap}`]) {
          instEl.textContent = instEl.dataset[`inst${cap}`];
        }
      });
    });
  });

  profileCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-pick-profile]')) return;
      selectProfileCard(card.dataset.profile);
    });
  });

  function selectProfileCard(profileKey) {
    profileCards.forEach((c) => {
      c.classList.toggle('is-selected', c.dataset.profile === profileKey);
    });
    const info = PROFILE_LABELS[profileKey];
    if (info && cadModelLabel && cadDepthText) {
      cadModelLabel.textContent = info.name;
      cadDepthText.textContent = info.depth;
    }
  }

  document.querySelectorAll('[data-pick-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pickProfile;
      selectProfileCard(key);
      const radio = document.querySelector(`input[name="quizProfile"][value="${key}"]`);
      if (radio) {
        radio.checked = true;
        updateEstimate();
      }
      document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Профиль «${PROFILE_LABELS[key]?.name}» выбран в калькуляторе`);
    });
  });

  // =========================================================
  // 5-STEP QUIZ & LIVE CALCULATOR
  // =========================================================
  const quizForm = document.getElementById('quizForm');
  const quizSteps = Array.from(document.querySelectorAll('.quiz-step'));
  const quizPrev = document.getElementById('quizPrev');
  const quizNext = document.getElementById('quizNext');
  const quizSubmit = document.getElementById('quizSubmit');
  const quizStepLabel = document.getElementById('quizStepLabel');
  const quizProgressFill = document.getElementById('quizProgressFill');

  const widthRange = document.getElementById('widthRange');
  const heightRange = document.getElementById('heightRange');
  const widthOut = document.getElementById('widthOut');
  const heightOut = document.getElementById('heightOut');
  const qtyInput = document.getElementById('qtyInput');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');

  let currentStep = 1;
  let selectedConfig = '2';

  function goToStep(step) {
    currentStep = Math.max(1, Math.min(5, step));
    quizSteps.forEach((el) => {
      const s = Number(el.dataset.step);
      el.hidden = s !== currentStep;
      el.classList.toggle('is-active', s === currentStep);
    });
    if (quizStepLabel) quizStepLabel.textContent = `Шаг ${currentStep} из 5`;
    if (quizProgressFill) quizProgressFill.style.width = `${currentStep * 20}%`;
    if (quizPrev) quizPrev.disabled = currentStep === 1;
    if (quizNext) quizNext.hidden = currentStep === 5;
    if (quizSubmit) quizSubmit.hidden = currentStep !== 5;
  }

  quizPrev?.addEventListener('click', () => goToStep(currentStep - 1));
  quizNext?.addEventListener('click', () => goToStep(currentStep + 1));

  document.querySelectorAll('#quizConfigGroup .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#quizConfigGroup .pill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedConfig = btn.dataset.config;
      if (selectedConfig === '1' && widthRange) widthRange.value = '800';
      if (selectedConfig === '2' && widthRange) widthRange.value = '1400';
      if (selectedConfig === '3' && widthRange) widthRange.value = '2100';
      if (selectedConfig === 'balcony' && widthRange && heightRange) {
        widthRange.value = '2150';
        heightRange.value = '2100';
      }
      updateEstimate();
    });
  });

  qtyMinus?.addEventListener('click', () => {
    if (!qtyInput) return;
    qtyInput.value = String(Math.max(1, Number(qtyInput.value) - 1));
    updateEstimate();
  });

  qtyPlus?.addEventListener('click', () => {
    if (!qtyInput) return;
    qtyInput.value = String(Math.min(30, Number(qtyInput.value) + 1));
    updateEstimate();
  });

  function updateEstimate() {
    const category = quizForm?.querySelector('input[name="category"]:checked')?.value || 'windows';
    const profileKey = quizForm?.querySelector('input[name="quizProfile"]:checked')?.value || 'blitz-energo';
    const width = Number(widthRange?.value || 1400);
    const height = Number(heightRange?.value || 1400);
    const qty = Number(qtyInput?.value || 2);

    if (widthOut) widthOut.textContent = `${width} мм`;
    if (heightOut) heightOut.textContent = `${height} мм`;

    const areaM2 = (width / 1000) * (height / 1000);
    const baseM2 = PROFILE_LABELS[profileKey]?.baseM2 || 6350;

    let unitPrice = Math.round(areaM2 * baseM2);
    if (category === 'repair') unitPrice = 2400;
    if (category === 'blinds') unitPrice = 1950;
    if (category === 'doors') unitPrice = Math.round(unitPrice * 1.45);
    if (category === 'balconies') unitPrice = Math.round(unitPrice * 1.25);

    const optLam = quizForm?.querySelector('input[name="optLamination"]')?.checked;
    const optSolar = quizForm?.querySelector('input[name="optSolar"]')?.checked;
    if (optLam) unitPrice = Math.round(unitPrice * 1.18);
    if (optSolar) unitPrice += 1100;

    const extrasList = [];
    let extraPerUnit = 0;
    if (quizForm?.querySelector('input[name="extraMontage"]')?.checked) {
      extraPerUnit += 2100;
      extrasList.push('Монтаж ГОСТ');
    }
    if (quizForm?.querySelector('input[name="extraSill"]')?.checked) {
      extraPerUnit += 1850;
      extrasList.push('подоконник и откосы');
    }
    if (quizForm?.querySelector('input[name="extraMosquito"]')?.checked) {
      extraPerUnit += 900;
      extrasList.push('сетка');
    }
    if (quizForm?.querySelector('input[name="extraChildLock"]')?.checked) {
      extraPerUnit += 550;
      extrasList.push('детский замок');
    }
    if (quizForm?.querySelector('input[name="extraRemoval"]')?.checked) {
      extraPerUnit += 700;
      extrasList.push('вывоз');
    }

    const total = (unitPrice + extraPerUnit) * qty;
    const monthly = Math.round(total / 6);

    const fmt = (n) => n.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('summaryTotal').textContent = fmt(total);
    document.getElementById('summaryMonthly').textContent = `${monthly.toLocaleString('ru-RU')} ₽/мес`;
    document.getElementById('sumCategory').textContent = CATEGORY_LABELS[category] || 'Остекление';
    document.getElementById('sumDims').textContent = `${width}×${height} мм · ${qty} шт.`;
    document.getElementById('sumProfile').textContent = PROFILE_LABELS[profileKey]?.name || '';
    document.getElementById('sumExtras').textContent = extrasList.length ? extrasList.join(', ') : 'Без доп. опций';
  }

  quizForm?.addEventListener('input', updateEstimate);
  quizForm?.addEventListener('change', updateEstimate);

  quizForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('quizName')?.value.trim();
    const phone = document.getElementById('quizPhone')?.value.trim();
    if (!name || !phone || phone.replace(/\D/g, '').length < 10) {
      showToast('Укажите имя и корректный номер телефона для фиксации сметы.');
      return;
    }
    const total = document.getElementById('summaryTotal')?.textContent;
    showToast(`Заявка принята! Смета (${total}) и скидка 7% закреплены за номером ${phone}.`);
    quizForm.reset();
    goToStep(1);
    updateEstimate();
  });

  function presetQuizCategory(catKey) {
    const radio = quizForm?.querySelector(`input[name="category"][value="${catKey}"]`);
    if (radio) {
      radio.checked = true;
      updateEstimate();
    }
    goToStep(1);
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('[data-preset-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.presetQuiz;
      if (cat === 'b2b') {
        openMeasureModal();
        showToast('Для юрлиц подготовим коммерческое предложение по ТЗ за 24 часа.');
        return;
      }
      presetQuizCategory(cat);
    });
  });

  // =========================================================
  // WORKS & REVIEWS FILTERS
  // =========================================================
  const worksFilter = document.getElementById('worksFilter');
  const workCards = document.querySelectorAll('.work-card');

  worksFilter?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-work-filter]');
    if (!btn) return;
    worksFilter.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.workFilter;
    workCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.workType !== filter;
    });
  });

  const reviewsFilter = document.getElementById('reviewsFilter');
  const reviewCards = document.querySelectorAll('.review-card');

  function applyReviewFilter(platform) {
    reviewsFilter?.querySelectorAll('.pill-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.revFilter === platform);
    });
    reviewCards.forEach((card) => {
      card.hidden = platform !== 'all' && card.dataset.platform !== platform;
    });
  }

  reviewsFilter?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rev-filter]');
    if (!btn) return;
    applyReviewFilter(btn.dataset.revFilter);
  });

  document.querySelectorAll('[data-platform-filter]').forEach((widget) => {
    widget.addEventListener('click', () => {
      applyReviewFilter(widget.dataset.platformFilter);
    });
  });

  // =========================================================
  // MODALS (MEASURE CALL & VIDEO PREVIEW)
  // =========================================================
  const measureModal = document.getElementById('measureModal');
  const measureForm = document.getElementById('measureForm');
  const videoModal = document.getElementById('videoModal');
  const videoModalTitle = document.getElementById('videoModalTitle');

  function openMeasureModal() {
    if (!measureModal) return;
    videoModal.hidden = true;
    measureModal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('mName')?.focus();
  }

  function closeAllModals() {
    if (measureModal) measureModal.hidden = true;
    if (videoModal) videoModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-measure]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      openMeasureModal();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('[data-video-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!videoModal || !videoModalTitle) return;
      videoModalTitle.textContent = btn.dataset.videoTitle;
      videoModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  measureForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('mName')?.value.trim();
    const phone = document.getElementById('mPhone')?.value.trim();
    if (!name || !phone || phone.replace(/\D/g, '').length < 10) {
      showToast('Введите имя и телефон (минимум 10 цифр).');
      return;
    }
    closeAllModals();
    measureForm.reset();
    showToast(`Замерщик OKHA LUMEN свяжется с вами по номеру ${phone} в течение 15 минут.`);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDropdown();
      setDrawerOpen(false);
      closeAllModals();
    }
  });

  // Initialize summary on load
  updateEstimate();
})();
