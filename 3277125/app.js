(() => {
  'use strict';

  const CATALOG_DATA = {
    windows: {
      code: 'CAT-01',
      title: 'Пластиковые окна Rehau',
      desc: 'Тёплые окна для квартир и домов в Йошкар-Оле. Изготовление по вашим размерам от 5 дней, фурнитура Roto NX и Siegenia.',
      price: 'от 5 490 ₽/м²',
      links: [
        'Rehau Blitz New (60 мм, 3 камеры)',
        'Rehau Blitz Энерго (i-стекло 32 мм)',
        'Rehau Grazio (70 мм, 5 камер)',
        'Rehau Delight-Design (+10% света)'
      ]
    },
    balconies: {
      code: 'CAT-02',
      title: 'Балконы и лоджии под ключ',
      desc: 'Тёплое ПВХ-остекление или лёгкие раздвижные алюминиевые рамы Alutech. Вынос по подоконнику, утепление и внутренняя отделка.',
      price: 'от 24 800 ₽',
      links: [
        'Тёплое остекление Rehau Blitz 60 мм',
        'Раздвижное алюминиевое Alutech',
        'Утепление и внутренняя обшивка',
        'Вынос балкона и монтаж крыши'
      ]
    },
    doors: {
      code: 'CAT-03',
      title: 'Двери и перегородки',
      desc: 'Входные группы для магазинов, офисов и коттеджей. Усиленные петли, доводчики, многозапорные замки и закалённое стекло.',
      price: 'от 18 900 ₽',
      links: [
        'Входные ПВХ-двери для коттеджа',
        'Тёплые алюминиевые входные группы',
        'Межкомнатные и балконные двери',
        'Офисные стеклянные перегородки'
      ]
    },
    houses: {
      code: 'CAT-04',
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
      code: 'CAT-05',
      title: 'Ремонт и сервис окон',
      desc: 'Быстрое устранение продувания и промерзания. Выезд мастера по Йошкар-Оле в день обращения с комплектом запчастей.',
      price: 'от 950 ₽',
      links: [
        'Регулировка и смазка фурнитуры',
        'Замена уплотнителя на EPDM',
        'Замена треснувшего стеклопакета',
        'Установка детских замков и ручек'
      ]
    },
    blinds: {
      code: 'CAT-06',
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
      code: 'CAT-07',
      title: 'Юрлицам и застройщикам',
      desc: 'Остекление коммерческих объектов, школ, офисов и жилых комплексов. Работаем с НДС по ЭДО, полная исполнительная документация.',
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
    'blitz-std': { name: 'Rehau Blitz Стандарт (60 мм)', baseM2: 5490 },
    'blitz-energo': { name: 'Rehau Blitz Энерго (60 мм)', baseM2: 6350 },
    'grazio': { name: 'Rehau Grazio (70 мм)', baseM2: 7600 },
    'delight': { name: 'Rehau Delight-Design (70 мм)', baseM2: 8450 }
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

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 4200);
  }

  // 1. Level 2 Header Dropdown
  const catalogDropdown = $('#catalogDropdown');
  const catalogDropdownContent = $('#catalogDropdownContent');
  const navItems = $$('.catalog-nav__item');
  let activeDropdownCat = null;

  function closeDropdown() {
    if (!catalogDropdown) return;
    catalogDropdown.hidden = true;
    activeDropdownCat = null;
    navItems.forEach((item) => {
      item.classList.remove('is-open');
      const btn = $('.catalog-nav__btn', item);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function openDropdown(catKey) {
    const data = CATALOG_DATA[catKey];
    if (!data || !catalogDropdown || !catalogDropdownContent) return;

    if (activeDropdownCat === catKey && !catalogDropdown.hidden) {
      closeDropdown();
      return;
    }

    activeDropdownCat = catKey;
    navItems.forEach((item) => {
      const isMatch = item.dataset.cat === catKey;
      item.classList.toggle('is-open', isMatch);
      const btn = $('.catalog-nav__btn', item);
      if (btn) btn.setAttribute('aria-expanded', String(isMatch));
    });

    catalogDropdownContent.innerHTML = `
      <div class="dropdown-col">
        <div class="mono-label">${data.code} · РАЗДЕЛ КАТАЛОГА</div>
        <h3 class="dropdown-col__title">${data.title}</h3>
        <p class="dropdown-col__desc">${data.desc}</p>
      </div>
      <div class="dropdown-col">
        <div class="mono-label">ОСНОВНЫЕ ПОЗИЦИИ</div>
        <ul class="dropdown-links">
          ${data.links.map((l) => `<li><a href="#quiz" data-dropdown-pick="${catKey}"><span>${l}</span><span>→</span></a></li>`).join('')}
        </ul>
      </div>
      <div class="dropdown-col">
        <div class="mono-label">ОРИЕНТИР СТОИМОСТИ</div>
        <div class="dropdown-price">${data.price}</div>
        <button type="button" class="btn btn--primary btn--full" data-dropdown-pick="${catKey}">Рассчитать в квизе</button>
      </div>
    `;
    catalogDropdown.hidden = false;
  }

  navItems.forEach((item) => {
    const btn = $('.catalog-nav__btn', item);
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDropdown(item.dataset.cat);
    });
  });

  document.addEventListener('click', (e) => {
    if (catalogDropdown && !catalogDropdown.hidden) {
      if (!e.target.closest('.header-l2')) closeDropdown();
    }
    const pick = e.target.closest('[data-dropdown-pick]');
    if (pick) {
      const cat = pick.getAttribute('data-dropdown-pick');
      selectCategoryInQuiz(cat);
      renderLedgerInspector(cat);
      closeDropdown();
      const quizEl = $('#quiz');
      if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // 2. Mobile Drawer
  const burgerBtn = $('#burgerBtn');
  const mobileDrawer = $('#mobileDrawer');
  const drawerClose = $('#drawerClose');
  const drawerBackdrop = $('#drawerBackdrop');

  function setDrawer(open) {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burgerBtn) burgerBtn.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));

  $$('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.getAttribute('data-select-cat');
      if (cat) {
        renderLedgerInspector(cat);
        selectCategoryInQuiz(cat);
      }
      setDrawer(false);
    });
  });

  // Footer catalog links
  $$('[data-select-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.getAttribute('data-select-cat');
      if (cat) {
        renderLedgerInspector(cat);
        selectCategoryInQuiz(cat);
      }
    });
  });

  // 3. Catalog Ledger & Inspector (Section 01)
  const ledgerRows = $$('.ledger-row');
  const catalogInspector = $('#catalogInspector');

  function renderLedgerInspector(catKey) {
    const data = CATALOG_DATA[catKey];
    if (!data || !catalogInspector) return;

    ledgerRows.forEach((row) => {
      const active = row.dataset.ledgerCat === catKey;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-selected', String(active));
    });

    catalogInspector.innerHTML = `
      <div>
        <div class="mono-label">${data.code} · ТЕХНИЧЕСКИЙ ПАСПОРТ</div>
        <h3 class="inspector__title">${data.title}</h3>
        <p class="inspector__desc">${data.desc}</p>
        <ul class="inspector__list">
          ${data.links.map((item) => `<li><span>${item}</span></li>`).join('')}
        </ul>
      </div>
      <div class="inspector__foot">
        <div>
          <div class="mono-label">СТОИМОСТЬ</div>
          <div class="inspector__price">${data.price}</div>
        </div>
        <button type="button" class="btn btn--primary" data-inspector-quiz="${catKey}">Выбрать в спецификацию →</button>
      </div>
    `;
  }

  ledgerRows.forEach((row) => {
    row.addEventListener('click', () => {
      renderLedgerInspector(row.dataset.ledgerCat);
    });
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inspector-quiz]');
    if (!btn) return;
    const cat = btn.getAttribute('data-inspector-quiz');
    selectCategoryInQuiz(cat);
    const quizEl = $('#quiz');
    if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
  });

  renderLedgerInspector('windows');

  // 4. Engineering Matrix Filter (Section 02)
  const matrixFilter = $('#matrixFilter');
  const engMatrix = $('#engMatrix');

  if (matrixFilter && engMatrix) {
    const filterBtns = $$('.matrix-tab', matrixFilter);
    const cols = $$('[data-col-profile]', engMatrix);

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.profileFilter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        cols.forEach((cell) => {
          const p = cell.dataset.colProfile;
          if (target === 'all') {
            cell.classList.remove('is-highlighted', 'is-dimmed');
          } else {
            cell.classList.toggle('is-highlighted', p === target);
            cell.classList.toggle('is-dimmed', p !== target);
          }
        });
      });
    });
  }

  $$('[data-pick-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const profileVal = btn.getAttribute('data-pick-profile');
      const radio = $(`input[name="profile"][value="${profileVal}"]`);
      if (radio) {
        radio.checked = true;
        updateQuizSummary();
      }
      goToQuizStep(2);
      const quizEl = $('#quiz');
      if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
      showToast('Профиль добавлен в инженерную спецификацию');
    });
  });

  // 5. Reviews Filter (Section 04)
  const reviewsFilter = $('#reviewsFilter');
  const reviewEntries = $$('.review-entry');

  if (reviewsFilter) {
    const revBtns = $$('.filter-btn', reviewsFilter);
    revBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const platform = btn.dataset.revFilter;
        revBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        reviewEntries.forEach((entry) => {
          entry.hidden = platform !== 'all' && entry.dataset.platform !== platform;
        });
      });
    });
  }

  // 6. Modals (Measure & Video)
  const measureModal = $('#measureModal');
  const videoModal = $('#videoModal');
  const videoStubDesc = $('#videoStubDesc');
  const videoModalTitle = $('#videoModalTitle');

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [measureModal, videoModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    if (mobileDrawer && mobileDrawer.hidden) {
      document.body.style.overflow = '';
    }
  }

  $$('[data-open-measure]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllModals();
      openModal(measureModal);
    });
  });

  $$('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  $$('[data-video-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-video-title');
      if (videoModalTitle) videoModalTitle.textContent = title || 'Видео с объекта';
      if (videoStubDesc) {
        videoStubDesc.textContent = `Технический обзор «${title}». На рабочем сайте DLE здесь воспроизводится поток VK Видео / Rutube.`;
      }
      openModal(videoModal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDropdown();
      closeAllModals();
      setDrawer(false);
    }
  });

  const measureForm = $('#measureForm');
  if (measureForm) {
    measureForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#mName')?.value || '').trim();
      const phone = ($('#mPhone')?.value || '').trim();
      if (!name || phone.length < 6) {
        showToast('Укажите имя и корректный номер телефона');
        return;
      }
      measureForm.reset();
      closeAllModals();
      showToast(`Заявка принята, ${name}. Инженер свяжется с вами в течение 15 минут.`);
    });
  }

  // 7. Engineering Spec Sheet Quiz (Section 05)
  const quizForm = $('#quizForm');
  const quizSteps = $$('.quiz-step');
  const stepTabs = $$('.spec-step-tab');
  const progressFill = $('#quizProgressFill');
  const areaRange = $('#quizAreaRange');
  const areaReadout = $('#quizAreaReadout');
  const presetBtns = $$('.preset-btn');
  const quizSuccess = $('#quizSuccess');
  const quizSuccessText = $('#quizSuccessText');

  function goToQuizStep(stepNum) {
    const clamped = Math.max(1, Math.min(4, Number(stepNum)));
    quizSteps.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.step) === clamped));
    stepTabs.forEach((t) => t.classList.toggle('is-active', Number(t.dataset.gotoStep) === clamped));
    if (progressFill) progressFill.style.width = `${clamped * 25}%`;
  }

  function selectCategoryInQuiz(catKey) {
    const mapped = catKey === 'b2b' ? 'houses' : catKey;
    const radio = $(`input[name="category"][value="${mapped}"]`);
    if (radio) {
      radio.checked = true;
      updateQuizSummary();
    }
  }

  function updateQuizSummary() {
    const catVal = $('input[name="category"]:checked')?.value || 'windows';
    const profVal = $('input[name="profile"]:checked')?.value || 'blitz-energo';
    const areaVal = parseFloat(areaRange?.value || '4.5');

    const optGost = $('input[name="optGost"]')?.checked;
    const optSlopes = $('input[name="optSlopes"]')?.checked;
    const optMesh = $('input[name="optMesh"]')?.checked;

    const profInfo = PROFILE_LABELS[profVal] || PROFILE_LABELS['blitz-energo'];
    let baseTotal = profInfo.baseM2 * areaVal;

    if (catVal === 'repair') baseTotal = 1900 + areaVal * 450;
    if (catVal === 'blinds') baseTotal = 1650 * Math.max(1, Math.round(areaVal / 1.5));

    const opts = [];
    if (optGost) {
      opts.push('ГОСТ-монтаж');
      baseTotal += areaVal * 650;
    }
    if (optSlopes) {
      opts.push('откосы');
      baseTotal += areaVal * 550;
    }
    if (optMesh) {
      opts.push('сетки');
      baseTotal += 1400;
    }

    const discounted = Math.round((baseTotal * 0.93) / 100) * 100;
    const monthly = Math.round(discounted / 6 / 10) * 10;

    if ($('#sumCat')) $('#sumCat').textContent = CATEGORY_LABELS[catVal] || 'Остекление';
    if ($('#sumProfile')) $('#sumProfile').textContent = profInfo.name;
    if ($('#sumArea')) $('#sumArea').textContent = `${areaVal.toFixed(1).replace('.0', '')} м²`;
    if ($('#sumOpts')) $('#sumOpts').textContent = opts.length ? opts.join(', ') : 'Базовая комплектация';
    if ($('#sumPrice')) $('#sumPrice').textContent = `${discounted.toLocaleString('ru-RU')} ₽`;
    if ($('#sumInstallment')) $('#sumInstallment').textContent = `Рассрочка 0%: ~${monthly.toLocaleString('ru-RU')} ₽/мес × 6 мес`;
    if (areaReadout) areaReadout.textContent = `${areaVal.toFixed(1).replace('.0', '')} м²`;
  }

  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => goToQuizStep(tab.dataset.gotoStep));
  });

  $('#quizNext1')?.addEventListener('click', () => goToQuizStep(2));
  $('#quizNext2')?.addEventListener('click', () => goToQuizStep(3));
  $('#quizNext3')?.addEventListener('click', () => goToQuizStep(4));

  $$('[data-prev-step]').forEach((btn) => {
    btn.addEventListener('click', () => goToQuizStep(btn.getAttribute('data-prev-step')));
  });

  if (areaRange) {
    areaRange.addEventListener('input', () => {
      presetBtns.forEach((b) => b.classList.toggle('is-active', parseFloat(b.dataset.area) === parseFloat(areaRange.value)));
      updateQuizSummary();
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (areaRange) areaRange.value = btn.dataset.area;
      presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateQuizSummary();
    });
  });

  $$('input[name="category"], input[name="profile"], input[name="optGost"], input[name="optSlopes"], input[name="optMesh"]').forEach((input) => {
    input.addEventListener('change', updateQuizSummary);
  });

  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#qName')?.value || '').trim();
      const phone = ($('#qPhone')?.value || '').trim();
      if (!name || phone.length < 6) {
        showToast('Укажите имя и телефон для отправки сметы');
        return;
      }

      const price = $('#sumPrice')?.textContent || '';
      quizSteps.forEach((s) => s.classList.remove('is-active'));
      if (quizSuccess && quizSuccessText) {
        quizSuccessText.textContent = `${name}, спецификация на сумму ${price} зафиксирована за номером ${phone}. Инженер OKHA LUMEN свяжется с вами в ближайшие 15 минут.`;
        quizSuccess.hidden = false;
      }
      showToast('Спецификация отправлена. Скидка 7% закреплена.');
    });
  }

  $('#quizResetBtn')?.addEventListener('click', () => {
    if (quizSuccess) quizSuccess.hidden = true;
    quizForm?.reset();
    goToQuizStep(1);
    updateQuizSummary();
  });

  updateQuizSummary();
})();
