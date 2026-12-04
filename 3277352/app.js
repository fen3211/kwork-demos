(function () {
  'use strict';

  const DEFAULT_GREETING = 'Здравствуйте! Пишу с сайта Новый Ремонт – хочу обсудить проект.';

  const formatRub = (num) => {
    return new Intl.NumberFormat('ru-RU').format(Math.round(num)) + ' ₽';
  };

  /* ---------------------------
     Toast Notification
  ----------------------------*/
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  /* ---------------------------
     1. Hero Before/After Curtain
  ----------------------------*/
  const baStage = document.getElementById('hero-ba-stage');
  const baRange = document.getElementById('hero-ba-range');

  if (baStage && baRange) {
    const updateSplit = () => {
      baStage.style.setProperty('--split', baRange.value + '%');
    };
    baRange.addEventListener('input', updateSplit);
    updateSplit();
  }

  /* ---------------------------
     2. Portfolio Projects & Modal
  ----------------------------*/
  const PROJECTS = [
    {
      id: 'simvol-74',
      category: 'two',
      isWhitebox: false,
      complex: 'ЖК «Символ», корп. 4',
      title: 'Двухкомнатная квартира в монолите',
      summary: 'Перепланировка из свободного бетона: объединили кухню-гостиную, выделили постирочную и гардеробную.',
      area: '74,2 м²',
      condition: 'Голый бетон',
      days: '112 дней',
      total: 1940000,
      planSvg: '<svg viewBox="0 0 120 120" width="110" height="110" fill="none" stroke="#1C1B19" stroke-width="1.4"><rect x="10" y="14" width="100" height="92"/><line x1="58" y1="14" x2="58" y2="66"/><line x1="10" y1="66" x2="110" y2="66"/><line x1="76" y1="66" x2="76" y2="106"/><path d="M58 46 H70" stroke="#8C4A27" stroke-width="2"/></svg>',
      breakdown: [
        { name: 'Возведение перегородок (газоблок 100 мм + шумоизоляция)', cost: 245000 },
        { name: 'Штукатурка стен по маякам и полусухая стяжка 65 мм', cost: 310000 },
        { name: 'Электрика: 48 линий, щит ABB на 36 модулей, проходные выключатели', cost: 295000 },
        { name: 'Сантехника: коллектор Rehau, инсталляция, защита Neptun', cost: 265000 },
        { name: 'Чистовая: покраска стен, инженерная доска, керамогранит 120×60', cost: 825000 }
      ]
    },
    {
      id: 'zilart-58',
      category: 'two',
      isWhitebox: true,
      complex: 'ЖК «Зиларт», лот 9',
      title: 'Евродвушка после Whitebox застройщика',
      summary: 'Исправили геометрию углов в санузле, пересобрали электрощит и выполнили чистовую отделку с теневым профилем.',
      area: '58,6 м²',
      condition: 'Whitebox',
      days: '78 дней',
      total: 1380000,
      planSvg: '<svg viewBox="0 0 120 120" width="110" height="110" fill="none" stroke="#1C1B19" stroke-width="1.4"><rect x="14" y="18" width="92" height="84"/><line x1="52" y1="18" x2="52" y2="102"/><line x1="52" y1="54" x2="106" y2="54"/><path d="M36 54 H52" stroke="#8C4A27" stroke-width="2"/></svg>',
      breakdown: [
        { name: 'Ревизия Whitebox, демонтаж слабых откосов, довыравнивание стен', cost: 165000 },
        { name: 'Переборка электрощита и добавление 14 розеточных групп', cost: 145000 },
        { name: 'Коллекторный узел в нише и гидроизоляция мокрых зон', cost: 185000 },
        { name: 'Чистовая: теневой потолок EuroKRAAB, покраска, кварцвинил', cost: 885000 }
      ]
    },
    {
      id: 'sobytie-92',
      category: 'three',
      isWhitebox: false,
      complex: 'ЖК «Событие», Раменки',
      title: 'Трёхкомнатная квартира с двумя санузлами',
      summary: 'Канальное кондиционирование, приточная вентиляция, двери скрытого монтажа высотой 2400 мм и мраморный керамогранит.',
      area: '92,0 м²',
      condition: 'Голый бетон',
      days: '134 дня',
      total: 2980000,
      planSvg: '<svg viewBox="0 0 120 120" width="110" height="110" fill="none" stroke="#1C1B19" stroke-width="1.4"><rect x="8" y="16" width="104" height="88"/><line x1="44" y1="16" x2="44" y2="104"/><line x1="80" y1="16" x2="80" y2="62"/><line x1="44" y1="62" x2="112" y2="62"/><path d="M44 40 H56" stroke="#8C4A27" stroke-width="2"/></svg>',
      breakdown: [
        { name: 'Перегородки из полнотелого ПГП и звукоизоляция спален', cost: 380000 },
        { name: 'Штукатурка, стяжка со звукоизоляцией Шуманет-100', cost: 430000 },
        { name: 'Инженерия: 2 санузла, канальные блоки кондиционирования, щит 54 мод.', cost: 740000 },
        { name: 'Чистовая: шпонированные панели, скрытые двери, паркетная доска', cost: 1430000 }
      ]
    },
    {
      id: 'serdce-41',
      category: 'studio',
      isWhitebox: false,
      complex: 'ЖК «Сердце Столицы»',
      title: 'Однокомнатная квартира с кабинетом на лоджии',
      summary: 'Утепление лоджии, тёплый пол, встроенные шкафы до потолка в нишах без зазоров и наличников.',
      area: '41,5 м²',
      condition: 'Трассировка',
      days: '68 дней',
      total: 1120000,
      planSvg: '<svg viewBox="0 0 120 120" width="110" height="110" fill="none" stroke="#1C1B19" stroke-width="1.4"><rect x="18" y="14" width="84" height="92"/><line x1="18" y1="42" x2="102" y2="42"/><line x1="60" y1="42" x2="60" y2="106"/><path d="M48 42 H60" stroke="#8C4A27" stroke-width="2"/></svg>',
      breakdown: [
        { name: 'Возведение перегородок и утепление лоджии PIR-плитами', cost: 180000 },
        { name: 'Штукатурка по маякам и выравнивание пола наливным составом', cost: 195000 },
        { name: 'Электрика, сантехника, тёплый пол на лоджии и в санузле', cost: 285000 },
        { name: 'Чистовая: покраска, керамогранит, ламинат 33 класса', cost: 460000 }
      ]
    }
  ];

  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const estModal = document.getElementById('estimate-modal');
  const estModalTitle = document.getElementById('est-modal-title');
  const estModalMeta = document.getElementById('est-modal-meta');
  const estModalBody = document.getElementById('est-modal-body');
  const estModalClose = document.getElementById('est-modal-close');
  const estModalDiscuss = document.getElementById('est-modal-discuss');
  let activeProjectForModal = null;

  function renderProjects(filterKey) {
    if (!projectsGrid) return;
    const items = PROJECTS.filter((p) => {
      if (filterKey === 'all') return true;
      if (filterKey === 'whitebox') return p.isWhitebox;
      return p.category === filterKey;
    });

    projectsGrid.innerHTML = items
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-top">
          <div class="project-plan" aria-hidden="true">${p.planSvg}</div>
          <div class="project-info">
            <span class="project-tag">${p.complex}</span>
            <h3 class="project-name">${p.title}</h3>
            <p class="project-summary">${p.summary}</p>
          </div>
        </div>
        <div class="project-specs">
          <div class="project-spec-cell">
            <span class="caption-key">Площадь</span>
            <span class="caption-val">${p.area}</span>
          </div>
          <div class="project-spec-cell">
            <span class="caption-key">Исходник</span>
            <span class="caption-val">${p.condition}</span>
          </div>
          <div class="project-spec-cell">
            <span class="caption-key">Срок</span>
            <span class="caption-val">${p.days}</span>
          </div>
          <div class="project-spec-cell">
            <span class="caption-key">Работы</span>
            <span class="caption-val">${formatRub(p.total)}</span>
          </div>
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-view-estimate="${p.id}">Смотреть смету по этапам</button>
          <button type="button" class="btn btn-primary btn-sm" data-discuss-project="${p.id}">Хочу похожий</button>
        </div>
      </article>
    `
      )
      .join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

  if (projectsGrid) {
    renderProjects('all');
    projectsGrid.addEventListener('click', (e) => {
      const estBtn = e.target.closest('[data-view-estimate]');
      if (estBtn) {
        const proj = PROJECTS.find((p) => p.id === estBtn.dataset.viewEstimate);
        if (proj) openEstimateModal(proj);
        return;
      }
      const discBtn = e.target.closest('[data-discuss-project]');
      if (discBtn) {
        const proj = PROJECTS.find((p) => p.id === discBtn.dataset.discussProject);
        if (proj) {
          openProjectModal(
            `Похожий объект: ${proj.complex} (${proj.area})`,
            `${DEFAULT_GREETING}\nИнтересует похожий ремонт как в ${proj.complex} (${proj.area}, бюджет работ ~${formatRub(proj.total)}).`
          );
        }
      }
    });
  }

  function openEstimateModal(proj) {
    if (!estModal) return;
    activeProjectForModal = proj;
    estModalMeta.textContent = `${proj.complex} · ${proj.area} · ${proj.days}`;
    estModalTitle.textContent = proj.title;

    const rows = proj.breakdown
      .map(
        (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${formatRub(item.cost)}</td>
      </tr>`
      )
      .join('');

    estModalBody.innerHTML = `
      <p style="margin-top:0;color:var(--ink-muted)">${proj.summary}</p>
      <table class="estimate-table">
        <thead>
          <tr><th>Этап и состав работ</th><th>Стоимость</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:16px;padding-top:8px;">
        <span>Итого по договору (работы)</span>
        <span>${formatRub(proj.total)}</span>
      </div>
    `;
    estModal.hidden = false;
  }

  if (estModalClose) {
    estModalClose.addEventListener('click', () => {
      estModal.hidden = true;
    });
  }
  if (estModal) {
    estModal.addEventListener('click', (e) => {
      if (e.target === estModal) estModal.hidden = true;
    });
  }
  if (estModalDiscuss) {
    estModalDiscuss.addEventListener('click', () => {
      if (!activeProjectForModal) return;
      const p = activeProjectForModal;
      estModal.hidden = true;
      openProjectModal(
        `Похожий объект: ${p.complex}`,
        `${DEFAULT_GREETING}\nОриентир — объект ${p.complex} (${p.area}, ${formatRub(p.total)}).`
      );
    });
  }

  /* ---------------------------
     3. Interior Constructor
  ----------------------------*/
  const ctorState = {
    style: 'scandi',
    floor: 'engineered',
    walls: 'paint-shadow',
    doors: 'invisible'
  };

  const STYLES_MAP = {
    scandi: {
      code: 'SCANDI',
      wallHex: '#EDE9DF',
      wallName: 'Краска матовая, тёплый мел',
      metalHex: '#8C4A27',
      metalName: 'Теневой профиль + латунь',
      tier: 'arch',
      tierLabel: 'АРХИТЕКТУРНЫЙ',
      baseRate: 26500
    },
    rustic: {
      code: 'TRAVERTINE',
      wallHex: '#E5DDD0',
      wallName: 'Травертин / минеральная фактура',
      metalHex: '#6E472B',
      metalName: 'Тёплая бронза + дерево',
      tier: 'premium',
      tierLabel: 'ПРЕМИУМ',
      baseRate: 32500
    },
    loft: {
      code: 'BETON',
      wallHex: '#CFCBC2',
      wallName: 'Архитектурный микроцемент',
      metalHex: '#1C1B19',
      metalName: 'Чёрный анодированный профиль',
      tier: 'arch',
      tierLabel: 'АРХИТЕКТУРНЫЙ',
      baseRate: 28000
    },
    classic: {
      code: 'CLASSIC',
      wallHex: '#F3EFE6',
      wallName: 'Тёплый известняк + молдинги',
      metalHex: '#9C7338',
      metalName: 'Матовая латунь',
      tier: 'premium',
      tierLabel: 'ПРЕМИУМ',
      baseRate: 33500
    }
  };

  const FLOORS_MAP = {
    engineered: { hex: '#C9A87C', name: 'Инженерная доска Дуб Натур', delta: 1500, lines: 8 },
    porcelain: { hex: '#D6D1C7', name: 'Керамогранит 120×60 матовый', delta: 2200, lines: 4 },
    quartz: { hex: '#B9A489', name: 'Кварцвинил SPC замковый', delta: 0, lines: 10 },
    microcement: { hex: '#B6B1A8', name: 'Бесшовный микроцемент', delta: 2800, lines: 0 }
  };

  const WALLS_MAP = {
    'paint-shadow': { label: 'ТЕНИ', delta: 0, shadow: true, panels: false },
    plaster: { label: 'ШТУКАТУРКА', delta: 1800, shadow: true, panels: false },
    panels: { label: 'ШПОН', delta: 3400, shadow: true, panels: true }
  };

  const DOORS_MAP = {
    invisible: { label: 'Скрытый короб', delta: 1200, hiddenFrame: true },
    enamel: { label: 'Эмаль 2300 мм', delta: 0, hiddenFrame: false }
  };

  function updateConstructor() {
    const st = STYLES_MAP[ctorState.style];
    const fl = FLOORS_MAP[ctorState.floor];
    const wl = WALLS_MAP[ctorState.walls];
    const dr = DOORS_MAP[ctorState.doors];

    const specCode = document.getElementById('ctor-spec-code');
    const tierBadge = document.getElementById('ctor-tier-badge');
    const elWall = document.getElementById('el-wall');
    const elFloor = document.getElementById('el-floor');
    const elDoorLeaf = document.getElementById('el-door-leaf');
    const elDoorFrame = document.getElementById('el-door-frame');
    const elDoorHandle = document.getElementById('el-door-handle');
    const elWallDetail = document.getElementById('el-wall-detail');
    const elFloorLines = document.getElementById('el-floor-lines');

    if (specCode) specCode.textContent = `СПЕЦИФИКАЦИЯ: ${st.code} / ${wl.label}`;
    if (tierBadge) tierBadge.textContent = `КЛАСС: ${st.tierLabel}`;

    if (elWall) elWall.setAttribute('fill', st.wallHex);
    if (elFloor) elFloor.setAttribute('fill', fl.hex);
    if (elDoorHandle) elDoorHandle.setAttribute('fill', st.metalHex);

    if (elDoorLeaf && elDoorFrame) {
      if (dr.hiddenFrame) {
        elDoorLeaf.setAttribute('fill', st.wallHex);
        elDoorFrame.setAttribute('stroke-width', '0.8');
      } else {
        elDoorLeaf.setAttribute('fill', '#FAF8F4');
        elDoorFrame.setAttribute('stroke-width', '3');
      }
    }

    if (elWallDetail) {
      let detailMarkup = '';
      if (ctorState.style === 'classic') {
        detailMarkup += '<rect x="242" y="64" width="174" height="176" fill="none" stroke="rgba(28,27,25,0.22)" stroke-width="1.2" />';
        detailMarkup += '<rect x="254" y="76" width="150" height="152" fill="none" stroke="rgba(28,27,25,0.12)" stroke-width="1" />';
      }
      if (wl.panels) {
        detailMarkup += '<rect x="232" y="33" width="192" height="241" fill="#A9855D" opacity="0.35" />';
        for (let x = 252; x < 420; x += 24) {
          detailMarkup += `<line x1="${x}" y1="33" x2="${x}" y2="274" stroke="rgba(28,27,25,0.18)" stroke-width="1" />`;
        }
      }
      elWallDetail.innerHTML = detailMarkup;
    }

    if (elFloorLines) {
      let lines = '';
      if (fl.lines > 0) {
        const step = 640 / fl.lines;
        for (let i = 1; i < fl.lines; i++) {
          const x = Math.round(i * step);
          lines += `<line x1="${x}" y1="280" x2="${x - 30}" y2="360" />`;
        }
        lines += '<line x1="0" y1="316" x2="640" y2="316" />';
      }
      elFloorLines.innerHTML = lines;
    }

    const swWall = document.getElementById('sw-wall');
    const swWallName = document.getElementById('sw-wall-name');
    const swFloor = document.getElementById('sw-floor');
    const swFloorName = document.getElementById('sw-floor-name');
    const swMetal = document.getElementById('sw-metal');
    const swMetalName = document.getElementById('sw-metal-name');
    const ctorRate = document.getElementById('ctor-rate');

    if (swWall) swWall.style.background = st.wallHex;
    if (swWallName) swWallName.textContent = st.wallName;
    if (swFloor) swFloor.style.background = fl.hex;
    if (swFloorName) swFloorName.textContent = fl.name;
    if (swMetal) swMetal.style.background = st.metalHex;
    if (swMetalName) swMetalName.textContent = `${st.metalName} · ${dr.label}`;

    const totalRate = st.baseRate + fl.delta + wl.delta + dr.delta;
    if (ctorRate) ctorRate.textContent = `от ${formatRub(totalRate)} / м²`;
  }

  document.querySelectorAll('[data-ctor-group]').forEach((group) => {
    const key = group.dataset.ctorGroup;
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-value]');
      if (!btn) return;
      group.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      ctorState[key] = btn.dataset.value;
      updateConstructor();
    });
  });

  updateConstructor();

  /* ---------------------------
     4. Renovation Calculator
  ----------------------------*/
  const calcState = {
    area: 64,
    condition: 'bare',
    tier: 'arch',
    options: new Set(['manifold', 'warmfloor'])
  };

  const TIER_RATES = {
    base: { label: 'БАЗОВЫЙ', rate: 21000 },
    arch: { label: 'АРХИТЕКТУРНЫЙ', rate: 26500 },
    premium: { label: 'ПРЕМИУМ', rate: 34000 }
  };

  const COND_COEFF = {
    bare: { label: 'БЕТОН', roughFactor: 1.0, daysFactor: 1.0 },
    partitions: { label: 'ПЕРЕГОРОДКИ', roughFactor: 0.88, daysFactor: 0.9 },
    whitebox: { label: 'WHITEBOX', roughFactor: 0.65, daysFactor: 0.72 }
  };

  const areaRange = document.getElementById('calc-area-range');
  const areaNum = document.getElementById('calc-area-num');
  const estSummaryTag = document.getElementById('est-summary-tag');
  const estTotalWorks = document.getElementById('est-total-works');
  const estPerSqm = document.getElementById('est-per-sqm');
  const estDuration = document.getElementById('est-duration');
  const estBreakdownBody = document.getElementById('est-breakdown-body');
  const estRoughMaterials = document.getElementById('est-rough-materials');

  function calculateEstimate() {
    const area = Math.max(22, Math.min(180, Number(calcState.area) || 64));
    const tier = TIER_RATES[calcState.tier];
    const cond = COND_COEFF[calcState.condition];

    const baseWorks = area * tier.rate;
    const roughWorks = Math.round(baseWorks * 0.34 * cond.roughFactor);
    const engWorks = Math.round(baseWorks * 0.24 * (calcState.condition === 'whitebox' ? 0.75 : 1));
    const finishWorks = Math.round(baseWorks * 0.42);

    let extraOptions = 0;
    if (calcState.options.has('manifold')) extraOptions += 145000;
    if (calcState.options.has('soundproof')) extraOptions += area * 3200;
    if (calcState.options.has('warmfloor')) extraOptions += 48000;
    if (calcState.options.has('ventilation')) extraOptions += 85000;

    const logistics = Math.round(area * 1250);
    const totalWorks = roughWorks + engWorks + finishWorks + extraOptions + logistics;
    const roughMaterials = Math.round(area * 9500 * cond.roughFactor);
    const days = Math.round((52 + area * 0.78) * cond.daysFactor);

    if (estSummaryTag) estSummaryTag.textContent = `${area} М² · ${cond.label} · ${tier.label}`;
    if (estTotalWorks) estTotalWorks.textContent = formatRub(totalWorks);
    if (estPerSqm) estPerSqm.textContent = `${formatRub(totalWorks / area)} / м²`;
    if (estDuration) estDuration.textContent = `Срок: ~${days} дн.`;
    if (estRoughMaterials) estRoughMaterials.textContent = formatRub(roughMaterials);

    if (estBreakdownBody) {
      estBreakdownBody.innerHTML = `
        <tr><td>Черновые работы и стены</td><td>${formatRub(roughWorks)}</td></tr>
        <tr><td>Базовая электрика и сантехника</td><td>${formatRub(engWorks)}</td></tr>
        <tr><td>Чистовая отделка (${tier.label.toLowerCase()})</td><td>${formatRub(finishWorks)}</td></tr>
        <tr><td>Инженерные опции</td><td>${formatRub(extraOptions)}</td></tr>
        <tr><td>Подъём материалов и вывоз мусора</td><td>${formatRub(logistics)}</td></tr>
      `;
    }

    return { area, tier, cond, totalWorks, days };
  }

  if (areaRange && areaNum) {
    areaRange.addEventListener('input', () => {
      calcState.area = Number(areaRange.value);
      areaNum.value = calcState.area;
      calculateEstimate();
    });
    areaNum.addEventListener('input', () => {
      const val = Number(areaNum.value);
      if (val >= 22 && val <= 180) {
        calcState.area = val;
        areaRange.value = val;
        calculateEstimate();
      }
    });
  }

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

  document.getElementById('calc-options')?.addEventListener('change', (e) => {
    const cb = e.target;
    if (cb.type !== 'checkbox') return;
    if (cb.checked) calcState.options.add(cb.value);
    else calcState.options.delete(cb.value);
    calculateEstimate();
  });

  calculateEstimate();

  /* Sync Constructor -> Calculator */
  document.getElementById('ctor-to-calc')?.addEventListener('click', () => {
    const targetTier = STYLES_MAP[ctorState.style].tier;
    calcState.tier = targetTier;
    document.querySelectorAll('#calc-tier-group button').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tier === targetTier);
    });
    calculateEstimate();
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Класс «${TIER_RATES[targetTier].label.toLowerCase()}» передан в калькулятор`);
  });

  /* ---------------------------
     5. Unified Forms & Modal
  ----------------------------*/
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContextTag = document.getElementById('modal-context-tag');
  const modalMessage = document.getElementById('modal-message');

  function openProjectModal(contextLabel, prefillText) {
    if (!projectModal) return;
    if (modalContextTag) modalContextTag.textContent = contextLabel || 'ЕДИНАЯ ФОРМА ЗАЯВКИ';
    if (modalMessage) modalMessage.value = prefillText || DEFAULT_GREETING;
    projectModal.hidden = false;
    document.getElementById('modal-name')?.focus();
  }

  function closeProjectModal() {
    if (projectModal) projectModal.hidden = true;
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal('ЕДИНАЯ ФОРМА ЗАЯВКИ', DEFAULT_GREETING);
    });
  });

  document.getElementById('ctor-to-form')?.addEventListener('click', () => {
    const st = STYLES_MAP[ctorState.style];
    const fl = FLOORS_MAP[ctorState.floor];
    const dr = DOORS_MAP[ctorState.doors];
    const summary = `${DEFAULT_GREETING}\nПодобрал в конструкторе: ${st.wallName}, пол — ${fl.name}, двери — ${dr.label}.`;
    openProjectModal('ЗАЯВКА ИЗ КОНСТРУКТОРА ИНТЕРЬЕРОВ', summary);
  });

  document.getElementById('calc-submit-btn')?.addEventListener('click', () => {
    const res = calculateEstimate();
    const summary = `${DEFAULT_GREETING}\nПараметры из калькулятора: ${res.area} м², ${res.cond.label.toLowerCase()}, класс ${res.tier.label.toLowerCase()}, ориентир ${formatRub(res.totalWorks)}.`;
    openProjectModal('ФИКСАЦИЯ РАСЧЁТА СМЕТЫ', summary);
  });

  modalClose?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* Copy text buttons */
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      const text = target ? target.value : DEFAULT_GREETING;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Текст обращения скопирован в буфер обмена');
      } catch {
        showToast('Скопируйте текст из поля вручную');
      }
    });
  });

  /* Form Validation & Submission */
  function attachFormHandler(formId, onSuccess) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('[name="name"]');
      const phoneInput = form.querySelector('[name="phone"]');
      const msgInput = form.querySelector('[name="message"]');

      const nameVal = nameInput?.value.trim() || '';
      const phoneDigits = (phoneInput?.value || '').replace(/\D/g, '');
      const msgVal = msgInput?.value.trim() || '';

      if (nameVal.length < 2) {
        nameInput?.focus();
        showToast('Укажите ваше имя');
        return;
      }
      if (phoneDigits.length < 10) {
        phoneInput?.focus();
        showToast('Укажите корректный номер телефона (минимум 10 цифр)');
        return;
      }
      if (!msgVal) {
        msgInput?.focus();
        showToast('Введите текст обращения');
        return;
      }

      form.reset();
      if (msgInput) msgInput.value = DEFAULT_GREETING;
      if (onSuccess) onSuccess();
      showToast('Заявка принята! Инженер-сметчик свяжется с вами в течение 15 минут.');
    });
  }

  attachFormHandler('inline-unified-form');
  attachFormHandler('modal-unified-form', closeProjectModal);

  /* ---------------------------
     6. Mobile Drawer
  ----------------------------*/
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');

  function toggleDrawer(open) {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
  }

  burgerBtn?.addEventListener('click', () => toggleDrawer(true));
  drawerClose?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer || e.target.closest('.mobile-nav-link')) {
      toggleDrawer(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      if (estModal) estModal.hidden = true;
      toggleDrawer(false);
    }
  });
})();
