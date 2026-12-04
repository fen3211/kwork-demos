(function () {
  'use strict';

  const DEFAULT_GREETING = 'Здравствуйте! Пишу с сайта Новый Ремонт – хочу обсудить проект.';

  // --------------------------------------------------------------------------
  // Toast helper
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  function formatRub(val) {
    return Math.round(val).toLocaleString('ru-RU') + ' ₽';
  }

  // --------------------------------------------------------------------------
  // Mobile Drawer
  // --------------------------------------------------------------------------
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn?.addEventListener('click', () => {
    setDrawerOpen(mobileDrawer.hidden);
  });

  drawerClose?.addEventListener('click', () => setDrawerOpen(false));

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // --------------------------------------------------------------------------
  // Before / After Curtain
  // --------------------------------------------------------------------------
  const baRange = document.getElementById('ba-range');
  const baClip = document.getElementById('ba-before-clip');
  const baDivider = document.getElementById('ba-divider');
  const baPercentLabel = document.getElementById('ba-percent-label');
  const baPresetBtns = document.querySelectorAll('[data-ba-preset]');

  function updateCurtain(percent) {
    const pct = Math.max(0, Math.min(100, Number(percent)));
    if (baClip) baClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (baDivider) baDivider.style.left = `${pct}%`;
    if (baRange) baRange.value = String(pct);
    if (baPercentLabel) baPercentLabel.textContent = `ПОЗИЦИЯ ШТОРКИ: ${pct}%`;

    baPresetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.baPreset) === pct);
    });
  }

  baRange?.addEventListener('input', (e) => {
    updateCurtain(e.target.value);
  });

  baPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      updateCurtain(btn.dataset.baPreset);
    });
  });

  // --------------------------------------------------------------------------
  // Asymmetric Editorial Gallery + Estimate Modal
  // --------------------------------------------------------------------------
  const PROJECTS = [
    {
      id: 'zilart-84',
      title: 'ЖК «ЗИЛАРТ» — 3-комнатная квартира',
      category: 'concrete',
      categoryLabel: 'БЕТОН → ПОД КЛЮЧ',
      area: '84 м²',
      days: '112 дней',
      budget: '2 310 000 ₽',
      img: './img/room-3.jpg',
      layoutClass: 'editorial-item--wide',
      summary:
        'Полный цикл от голого монолита: перегородки из газобетона, коллекторный узел Rehau, приточная вентиляция и скрытые двери под покраску.',
      breakdown: [
        ['Демонтаж и перегородки', '240 000 ₽'],
        ['Электрика, щит 48 модулей, свет', '395 000 ₽'],
        ['Сантехника и коллекторный узел', '285 000 ₽'],
        ['Штукатурка по маякам и стяжка', '510 000 ₽'],
        ['Чистовая отделка и монтаж', '880 000 ₽'],
      ],
    },
    {
      id: 'simvol-62',
      title: 'ЖК «Символ» — Евро-двушка',
      category: 'whitebox',
      categoryLabel: 'WHITEBOX',
      area: '62 м²',
      days: '64 дня',
      budget: '1 420 000 ₽',
      img: './img/room-2.jpg',
      layoutClass: 'editorial-item--narrow',
      summary:
        'Доработка предчистовой отделки застройщика: переборка электрощита, выравнивание углов 90°, инженерная доска Дуб и покраска по стеклохолсту.',
      breakdown: [
        ['Ревизия whitebox и доработка стен', '260 000 ₽'],
        ['Переборка щита и доп. линии', '190 000 ₽'],
        ['Санузел под ключ (крупноформат)', '380 000 ₽'],
        ['Малярные работы и доска', '590 000 ₽'],
      ],
    },
    {
      id: 'serdtse-96',
      title: 'ЖК «Сердце Столицы» — Апартаменты',
      category: 'design',
      categoryLabel: 'ПО ДИЗАЙН-ПРОЕКТУ',
      area: '96 м²',
      days: '128 дней',
      budget: '2 890 000 ₽',
      img: './img/hero.png',
      layoutClass: 'editorial-item--half',
      summary:
        'Реализация авторского проекта с панорамным остеклением: теневой профиль потолка, шпонированные панели, тёплый пол и сценарное освещение.',
      breakdown: [
        ['Инженерная подготовка и трассы', '620 000 ₽'],
        ['Шумоизоляция и ГКЛ-конструкции', '480 000 ₽'],
        ['Подготовка под окраску и микроцемент', '740 000 ₽'],
        ['Чистовая отделка и комплектация', '1 050 000 ₽'],
      ],
    },
    {
      id: 'ostrov-54',
      title: 'ЖК «Остров» — Черновой этап и инжиниринг',
      category: 'concrete',
      categoryLabel: 'БЕТОН → ПОД КЛЮЧ',
      area: '54 м²',
      days: '86 дней',
      budget: '1 380 000 ₽',
      img: './img/before.jpg',
      layoutClass: 'editorial-item--half',
      summary:
        'Приёмка квартиры с тепловизором, устранение продувания оконных откосов, полная разводка коммуникаций и чистовая отделка в стиле минимализм.',
      breakdown: [
        ['Перегородки и стяжка пола', '310 000 ₽'],
        ['Электрика и водоснабжение', '360 000 ₽'],
        ['Штукатурка и малярные работы', '390 000 ₽'],
        ['Укладка покрытий и монтаж', '320 000 ₽'],
      ],
    },
  ];

  const galleryEl = document.getElementById('projects-gallery');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const estModal = document.getElementById('estimate-modal');
  const estTitle = document.getElementById('em-title');
  const estMeta = document.getElementById('em-meta');
  const estBody = document.getElementById('em-body');
  const estClose = document.getElementById('em-close');
  const estDiscuss = document.getElementById('em-discuss');

  let activeProjectForModal = null;

  function renderGallery(filter) {
    if (!galleryEl) return;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    galleryEl.innerHTML = '';

    filtered.forEach((proj, idx) => {
      const card = document.createElement('article');
      const layoutClass = filter === 'all' ? proj.layoutClass : 'editorial-item--half';
      card.className = `editorial-item ${layoutClass}`;

      card.innerHTML = `
        <div class="editorial-photo-wrap">
          <img src="${proj.img}" alt="${proj.title}" class="editorial-photo" loading="lazy" />
        </div>
        <div class="editorial-meta-bar">
          <span>ОБЪЕКТ 0${idx + 1}</span>
          <span>${proj.categoryLabel}</span>
        </div>
        <div class="editorial-body">
          <h3 class="editorial-title">${proj.title}</h3>
          <p class="editorial-summary">${proj.summary}</p>
          <div class="editorial-specs">
            <div class="editorial-spec-cell">
              <span>Площадь</span>
              <strong>${proj.area}</strong>
            </div>
            <div class="editorial-spec-cell">
              <span>Срок</span>
              <strong>${proj.days}</strong>
            </div>
            <div class="editorial-spec-cell">
              <span>Работы</span>
              <strong>${proj.budget}</strong>
            </div>
          </div>
          <div class="editorial-footer">
            <button type="button" class="btn btn-outline btn-sm" data-project-id="${proj.id}">Смета объекта</button>
            <button type="button" class="btn btn-dark btn-sm" data-open-modal="gallery-${proj.id}">Обсудить</button>
          </div>
        </div>
      `;
      galleryEl.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderGallery(tab.dataset.filter);
    });
  });

  function openEstimateModal(proj) {
    if (!estModal) return;
    activeProjectForModal = proj;
    if (estMeta) estMeta.textContent = `${proj.categoryLabel} · ${proj.area} · ${proj.days}`;
    if (estTitle) estTitle.textContent = proj.title;
    if (estBody) {
      const rows = proj.breakdown
        .map(([name, cost]) => `<tr><td>${name}</td><td>${cost}</td></tr>`)
        .join('');
      estBody.innerHTML = `
        <p>${proj.summary}</p>
        <table class="em-table">
          <thead><tr><th>Этап работ</th><th>Фактическая стоимость</th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr><th>Итого по договору</th><th>${proj.budget}</th></tr></tfoot>
        </table>
      `;
    }
    estModal.hidden = false;
  }

  galleryEl?.addEventListener('click', (e) => {
    const estBtn = e.target.closest('[data-project-id]');
    if (estBtn) {
      const proj = PROJECTS.find((p) => p.id === estBtn.dataset.projectId);
      if (proj) openEstimateModal(proj);
      return;
    }
    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      openProjectModal(modalBtn.dataset.openModal);
    }
  });

  estClose?.addEventListener('click', () => {
    if (estModal) estModal.hidden = true;
  });

  estModal?.addEventListener('click', (e) => {
    if (e.target === estModal) estModal.hidden = true;
  });

  estDiscuss?.addEventListener('click', () => {
    if (estModal) estModal.hidden = true;
    const suffix = activeProjectForModal
      ? `\nИнтересует аналогичный проект: ${activeProjectForModal.title} (${activeProjectForModal.area}).`
      : '';
    openProjectModal('estimate-modal', suffix);
  });

  renderGallery('all');

  // --------------------------------------------------------------------------
  // Interior Constructor
  // --------------------------------------------------------------------------
  const ctorState = {
    style: 'minimal',
    wall: 'paint',
    floor: 'oak',
    door: 'hidden-black',
  };

  const STYLE_META = {
    minimal: { code: 'SF-01 / МИНИМАЛИЗМ', tier: 'business', tierLabel: 'БИЗНЕС-АРХИТЕКТУРА', add: 0 },
    scandi: { code: 'SF-02 / СКАНДИ', tier: 'base', tierLabel: 'БАЗОВЫЙ ИНЖЕНЕРНЫЙ', add: -2500 },
    neoclassic: { code: 'SF-03 / НЕОКЛАССИКА', tier: 'premium', tierLabel: 'ПРЕМИУМ АВТОРСКИЙ', add: 5500 },
    loft: { code: 'SF-04 / АРХИТЕКТУРНЫЙ ЛОФТ', tier: 'business', tierLabel: 'БИЗНЕС-АРХИТЕКТУРА', add: 2000 },
  };

  const WALL_META = {
    paint: { color: '#F2EFE9', detail: '#D5CFC5', name: 'Краска тёплая матовая', add: 0 },
    microcement: { color: '#D8D3CA', detail: '#B9B2A7', name: 'Микроцемент архитектурный', add: 3200 },
    veneer: { color: '#E6DDD0', detail: '#7C543A', name: 'Шпон ореха + краска', add: 4800 },
  };

  const FLOOR_META = {
    oak: { color: '#C9A882', line: '#B08E67', name: 'Инженерная доска Дуб', add: 0 },
    travertine: { color: '#DDD5C7', line: '#BFB5A4', name: 'Керамогранит Travertine', add: 1800 },
    herringbone: { color: '#B58B5E', line: '#966E45', name: 'Паркет французская ёлочка', add: 4200 },
  };

  const DOOR_META = {
    'hidden-black': { leaf: '#E8E3DA', frame: '#1B1A18', metal: '#1B1A18', name: 'Скрытый короб / чёрный', add: 0 },
    'enamel-brass': { leaf: '#FAF8F5', frame: '#D8D2C8', metal: '#B89146', name: 'Эмаль / матовая латунь', add: 1600 },
    'walnut-graphite': { leaf: '#6E4C36', frame: '#2D2B28', metal: '#43413D', name: 'Шпон ореха / графит', add: 2900 },
  };

  function updateConstructor() {
    const s = STYLE_META[ctorState.style];
    const w = WALL_META[ctorState.wall];
    const f = FLOOR_META[ctorState.floor];
    const d = DOOR_META[ctorState.door];

    const specCode = document.getElementById('ctor-spec-code');
    const tierLabel = document.getElementById('ctor-tier-label');
    const elWall = document.getElementById('el-wall');
    const elWallDetail = document.getElementById('el-wall-detail');
    const elFloor = document.getElementById('el-floor');
    const elFloorLines = document.getElementById('el-floor-lines');
    const elDoorLeaf = document.getElementById('el-door-leaf');
    const elDoorFrame = document.getElementById('el-door-frame');
    const elDoorHandle = document.getElementById('el-door-handle');
    const elSkirting = document.getElementById('el-skirting');

    if (specCode) specCode.textContent = `СПЕЦИФИКАЦИЯ: ${s.code}`;
    if (tierLabel) tierLabel.textContent = `ПАКЕТ: ${s.tierLabel}`;
    if (elWall) elWall.setAttribute('fill', w.color);
    if (elWallDetail) elWallDetail.setAttribute('stroke', w.detail);
    if (elFloor) elFloor.setAttribute('fill', f.color);
    if (elFloorLines) elFloorLines.setAttribute('stroke', f.line);
    if (elDoorLeaf) elDoorLeaf.setAttribute('fill', d.leaf);
    if (elDoorFrame) elDoorFrame.setAttribute('fill', d.frame);
    if (elDoorHandle) elDoorHandle.setAttribute('fill', d.metal);
    if (elSkirting) elSkirting.setAttribute('fill', d.frame);

    const swWall = document.getElementById('sw-wall');
    const swWallName = document.getElementById('sw-wall-name');
    const swFloor = document.getElementById('sw-floor');
    const swFloorName = document.getElementById('sw-floor-name');
    const swMetal = document.getElementById('sw-metal');
    const swMetalName = document.getElementById('sw-metal-name');
    const ctorRate = document.getElementById('ctor-rate');

    if (swWall) swWall.style.backgroundColor = w.color;
    if (swWallName) swWallName.textContent = w.name;
    if (swFloor) swFloor.style.backgroundColor = f.color;
    if (swFloorName) swFloorName.textContent = f.name;
    if (swMetal) swMetal.style.backgroundColor = d.metal;
    if (swMetalName) swMetalName.textContent = d.name;

    const rate = 24500 + s.add + w.add + f.add + d.add;
    if (ctorRate) ctorRate.textContent = `${rate.toLocaleString('ru-RU')} ₽ / м²`;
  }

  document.querySelectorAll('[data-ctor-group]').forEach((group) => {
    const key = group.dataset.ctorGroup;
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-val]');
      if (!btn) return;
      group.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      ctorState[key] = btn.dataset.val;
      updateConstructor();
    });
  });

  document.getElementById('ctor-to-calc')?.addEventListener('click', () => {
    const targetTier = STYLE_META[ctorState.style].tier;
    calcState.tier = targetTier;
    document.querySelectorAll('#calc-tier-group button').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tier === targetTier);
    });
    calculateEstimate();
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Параметры конструктора перенесены в калькулятор');
  });

  updateConstructor();

  // --------------------------------------------------------------------------
  // Tabular Renovation Calculator
  // --------------------------------------------------------------------------
  const calcState = {
    area: 68,
    condition: 'concrete',
    tier: 'business',
  };

  const COND_COEF = {
    concrete: { label: 'БЕТОН', mult: 1.0, daysAdd: 12 },
    whitebox: { label: 'WHITEBOX', mult: 0.72, daysAdd: -15 },
    secondary: { label: 'ВТОРИЧКА', mult: 1.18, daysAdd: 20 },
  };

  const TIER_RATE = {
    base: { label: 'БАЗОВЫЙ', sqm: 18500 },
    business: { label: 'БИЗНЕС', sqm: 24500 },
    premium: { label: 'ПРЕМИУМ', sqm: 33500 },
  };

  const areaRange = document.getElementById('calc-area-range');
  const areaNum = document.getElementById('calc-area-num');
  const estSummaryTag = document.getElementById('est-summary-tag');
  const estBreakdownBody = document.getElementById('est-breakdown-body');
  const estTotalWorks = document.getElementById('est-total-works');
  const estPerSqm = document.getElementById('est-per-sqm');
  const estDuration = document.getElementById('est-duration');
  const estRoughMaterials = document.getElementById('est-rough-materials');

  function getSelectedOptionsCost(area) {
    let total = 0;
    document.querySelectorAll('#calc-options input[type="checkbox"]:checked').forEach((cb) => {
      const sqmPrice = Number(cb.dataset.priceSqm || 0);
      const flatPrice = Number(cb.dataset.priceFlat || 0);
      total += sqmPrice * area + flatPrice;
    });
    return total;
  }

  function calculateEstimate() {
    const area = Math.max(22, Math.min(240, Number(calcState.area) || 68));
    const cond = COND_COEF[calcState.condition];
    const tier = TIER_RATE[calcState.tier];

    const baseWorks = Math.round(area * tier.sqm * cond.mult);
    const optionsCost = getSelectedOptionsCost(area);
    const totalWorks = baseWorks + optionsCost;
    const perSqm = Math.round(totalWorks / area);
    const roughMaterials = Math.round(totalWorks * 0.4);
    const days = Math.max(42, Math.round(45 + area * 0.65 + cond.daysAdd));

    const stages = [
      ['Перегородки, демонтаж и подготовка', Math.round(baseWorks * 0.16)],
      ['Электрика, щит и слаботочные линии', Math.round(baseWorks * 0.19)],
      ['Сантехника, отопление и коллекторный узел', Math.round(baseWorks * 0.17)],
      ['Штукатурка по маякам, стяжка, шпаклёвка', Math.round(baseWorks * 0.24)],
      ['Чистовая отделка, плитка, доска, монтаж', Math.round(baseWorks * 0.24)],
      ['Выбранные инженерные опции', optionsCost],
    ];

    if (estBreakdownBody) {
      estBreakdownBody.innerHTML = stages
        .map(
          ([name, sum]) =>
            `<tr><td>${name}</td><td class="num-col">${formatRub(sum)}</td></tr>`
        )
        .join('');
    }

    if (estSummaryTag) estSummaryTag.textContent = `${area} М² · ${cond.label} · ${tier.label}`;
    if (estTotalWorks) estTotalWorks.textContent = formatRub(totalWorks);
    if (estPerSqm) estPerSqm.textContent = formatRub(perSqm);
    if (estDuration) estDuration.textContent = `${days} дней`;
    if (estRoughMaterials) estRoughMaterials.textContent = `~${formatRub(roughMaterials)}`;

    return { area, condLabel: cond.label, tierLabel: tier.label, totalWorks, days };
  }

  areaRange?.addEventListener('input', (e) => {
    calcState.area = Number(e.target.value);
    if (areaNum) areaNum.value = String(calcState.area);
    calculateEstimate();
  });

  areaNum?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (!Number.isNaN(v) && v >= 22 && v <= 240) {
      calcState.area = v;
      if (areaRange) areaRange.value = String(v);
      calculateEstimate();
    }
  });

  document.getElementById('calc-condition-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cond]');
    if (!btn) return;
    document.querySelectorAll('#calc-condition-group button').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    calcState.condition = btn.dataset.cond;
    calculateEstimate();
  });

  document.getElementById('calc-tier-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-tier]');
    if (!btn) return;
    document.querySelectorAll('#calc-tier-group button').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    calcState.tier = btn.dataset.tier;
    calculateEstimate();
  });

  document.getElementById('calc-options')?.addEventListener('change', calculateEstimate);

  document.getElementById('calc-apply-form')?.addEventListener('click', () => {
    const res = calculateEstimate();
    const msgEl = document.getElementById('uf-message');
    const objEl = document.getElementById('uf-object');
    if (objEl) {
      objEl.value = `${res.area} м², ${res.condLabel.toLowerCase()}, пакет ${res.tierLabel.toLowerCase()}`;
    }
    if (msgEl) {
      msgEl.value = `${DEFAULT_GREETING}\nРасчёт с сайта: ${res.area} м² (${res.condLabel}, ${res.tierLabel}) — ${formatRub(res.totalWorks)}, срок ~${res.days} дней.`;
    }
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Расчёт сметы добавлен в единую форму');
  });

  calculateEstimate();

  // --------------------------------------------------------------------------
  // Unified Modal & Forms
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const pmClose = document.getElementById('pm-close');
  const pmSourceLabel = document.getElementById('pm-source-label');
  const mfMessage = document.getElementById('mf-message');

  function openProjectModal(source, extraText = '') {
    if (!projectModal) return;
    if (pmSourceLabel) {
      pmSourceLabel.textContent = `ЕДИНАЯ ФОРМА ЗАЯВКИ · ${String(source).toUpperCase()}`;
    }
    if (mfMessage) {
      mfMessage.value = `${DEFAULT_GREETING}${extraText}`;
    }
    projectModal.hidden = false;
    document.getElementById('mf-name')?.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      openProjectModal(btn.dataset.openModal);
    });
  });

  pmClose?.addEventListener('click', () => {
    if (projectModal) projectModal.hidden = true;
  });

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawerOpen(false);
      if (projectModal) projectModal.hidden = true;
      if (estModal) estModal.hidden = true;
    }
  });

  function handleFormSubmit(form, nameInput, phoneInput, statusEl, isModal) {
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = (nameInput?.value || '').trim();
      const phoneVal = (phoneInput?.value || '').trim();

      if (nameVal.length < 2) {
        if (statusEl) statusEl.textContent = 'Пожалуйста, укажите ваше имя.';
        nameInput?.focus();
        return;
      }
      if (phoneVal.replace(/\D/g, '').length < 10) {
        if (statusEl) statusEl.textContent = 'Укажите корректный номер телефона (минимум 10 цифр).';
        phoneInput?.focus();
        return;
      }

      if (statusEl) {
        statusEl.textContent = `Заявка принята, ${nameVal}. Инженер свяжется с вами в течение 15 минут.`;
      }
      showToast('Заявка успешно отправлена');

      if (isModal) {
        setTimeout(() => {
          if (projectModal) projectModal.hidden = true;
          if (statusEl) statusEl.textContent = '';
          form.reset();
          if (mfMessage) mfMessage.value = DEFAULT_GREETING;
        }, 1400);
      }
    });
  }

  handleFormSubmit(
    document.getElementById('unified-form'),
    document.getElementById('uf-name'),
    document.getElementById('uf-phone'),
    document.getElementById('uf-status'),
    false
  );

  handleFormSubmit(
    document.getElementById('modal-form'),
    document.getElementById('mf-name'),
    document.getElementById('mf-phone'),
    document.getElementById('mf-status'),
    true
  );
})();
