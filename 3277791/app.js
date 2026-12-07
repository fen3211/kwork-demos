(() => {
  'use strict';

  /**
   * Unified Vehicle & Clearance Catalog (8 brands, 24 models, multiple generations)
   * Every model is linked between Hero Picker, Before/After Simulator, and Factory Clearance Table.
   */
  const VEHICLE_DB = [
    // KIA (Default first vehicle matches ./img/hero-suv.jpg — Kia Sportage III SL)
    {
      brand: 'Kia',
      model: 'Sportage',
      generations: [
        { id: 'kia-sportage-sl', label: 'III (SL), 2010–2016', body: 'SL · 2010–2016', stockMm: 165, recLift: 30, angleDeg: 16.2, skuPrefix: 'RP-KIA-SL', basePrice: 3690 },
        { id: 'kia-sportage-ql', label: 'IV (QL), 2016–2021', body: 'QL · 2016–2021', stockMm: 172, recLift: 30, angleDeg: 16.8, skuPrefix: 'RP-KIA-QL', basePrice: 3890 }
      ]
    },
    {
      brand: 'Kia',
      model: 'Rio',
      generations: [
        { id: 'kia-rio-fb', label: 'IV (FB / X-Line), 2017–2023', body: 'FB · 2017–2023', stockMm: 160, recLift: 20, angleDeg: 14.5, skuPrefix: 'RP-KIA-FB', basePrice: 3190 },
        { id: 'kia-rio-qb', label: 'III (QB), 2011–2017', body: 'QB · 2011–2017', stockMm: 160, recLift: 30, angleDeg: 14.2, skuPrefix: 'RP-KIA-QB', basePrice: 2990 }
      ]
    },
    {
      brand: 'Kia',
      model: 'Ceed',
      generations: [
        { id: 'kia-ceed-cd', label: 'III (CD), 2018–2024', body: 'CD · 2018–2024', stockMm: 150, recLift: 30, angleDeg: 13.8, skuPrefix: 'RP-KIA-CD', basePrice: 3390 },
        { id: 'kia-ceed-jd', label: 'II (JD), 2012–2018', body: 'JD · 2012–2018', stockMm: 150, recLift: 20, angleDeg: 13.6, skuPrefix: 'RP-KIA-JD', basePrice: 3290 }
      ]
    },

    // TOYOTA
    {
      brand: 'Toyota',
      model: 'Camry',
      generations: [
        { id: 'toyota-camry-xv70', label: 'VIII (XV70), 2017–2024', body: 'XV70 · 2017–2024', stockMm: 155, recLift: 20, angleDeg: 13.4, skuPrefix: 'RP-TOY-70', basePrice: 3890 },
        { id: 'toyota-camry-xv50', label: 'VII (XV50), 2011–2018', body: 'XV50 · 2011–2018', stockMm: 160, recLift: 30, angleDeg: 14.0, skuPrefix: 'RP-TOY-50', basePrice: 3690 }
      ]
    },
    {
      brand: 'Toyota',
      model: 'RAV4',
      generations: [
        { id: 'toyota-rav4-xa50', label: 'V (XA50), 2019–2025', body: 'XA50 · 2019–2025', stockMm: 190, recLift: 30, angleDeg: 18.4, skuPrefix: 'RP-TOY-50R', basePrice: 4190 },
        { id: 'toyota-rav4-xa40', label: 'IV (XA40), 2013–2019', body: 'XA40 · 2013–2019', stockMm: 185, recLift: 30, angleDeg: 17.8, skuPrefix: 'RP-TOY-40R', basePrice: 3890 }
      ]
    },
    {
      brand: 'Toyota',
      model: 'Corolla',
      generations: [
        { id: 'toyota-corolla-e210', label: 'XII (E210), 2019–2024', body: 'E210 · 2019–2024', stockMm: 150, recLift: 20, angleDeg: 13.5, skuPrefix: 'RP-TOY-210', basePrice: 3490 },
        { id: 'toyota-corolla-e160', label: 'XI (E160), 2013–2019', body: 'E160 · 2013–2019', stockMm: 150, recLift: 30, angleDeg: 13.7, skuPrefix: 'RP-TOY-160', basePrice: 3290 }
      ]
    },

    // HYUNDAI
    {
      brand: 'Hyundai',
      model: 'Solaris',
      generations: [
        { id: 'hyundai-solaris-hc', label: 'II (HC / HCR), 2017–2024', body: 'HC · 2017–2024', stockMm: 160, recLift: 30, angleDeg: 14.4, skuPrefix: 'RP-HYU-HC', basePrice: 3190 },
        { id: 'hyundai-solaris-rb', label: 'I (RB), 2011–2017', body: 'RB · 2011–2017', stockMm: 160, recLift: 20, angleDeg: 14.1, skuPrefix: 'RP-HYU-RB', basePrice: 2990 }
      ]
    },
    {
      brand: 'Hyundai',
      model: 'Creta',
      generations: [
        { id: 'hyundai-creta-gs', label: 'I (GS), 2016–2021', body: 'GS · 2016–2021', stockMm: 185, recLift: 30, angleDeg: 17.9, skuPrefix: 'RP-HYU-GS', basePrice: 3690 },
        { id: 'hyundai-creta-su2', label: 'II (SU2r), 2021–2024', body: 'SU2r · 2021–2024', stockMm: 190, recLift: 20, angleDeg: 18.2, skuPrefix: 'RP-HYU-SU2', basePrice: 3890 }
      ]
    },
    {
      brand: 'Hyundai',
      model: 'Tucson',
      generations: [
        { id: 'hyundai-tucson-tl', label: 'III (TL), 2015–2021', body: 'TL · 2015–2021', stockMm: 172, recLift: 30, angleDeg: 16.9, skuPrefix: 'RP-HYU-TL', basePrice: 3890 },
        { id: 'hyundai-tucson-nx4', label: 'IV (NX4), 2021–2025', body: 'NX4 · 2021–2025', stockMm: 181, recLift: 30, angleDeg: 17.4, skuPrefix: 'RP-HYU-NX4', basePrice: 4190 }
      ]
    },

    // LADA
    {
      brand: 'Lada',
      model: 'Vesta',
      generations: [
        { id: 'lada-vesta-gfl', label: 'I (GFL / SW), 2015–2022', body: 'GFL · 2015–2022', stockMm: 178, recLift: 30, angleDeg: 16.5, skuPrefix: 'RP-LAD-V1', basePrice: 2890 },
        { id: 'lada-vesta-ng', label: 'NG, 2023–2026', body: 'NG · 2023–2026', stockMm: 178, recLift: 20, angleDeg: 16.5, skuPrefix: 'RP-LAD-VNG', basePrice: 2990 }
      ]
    },
    {
      brand: 'Lada',
      model: 'Granta',
      generations: [
        { id: 'lada-granta-fl', label: 'FL (2190–2194), 2018–2026', body: 'FL · 2018–2026', stockMm: 160, recLift: 30, angleDeg: 15.1, skuPrefix: 'RP-LAD-GFL', basePrice: 2590 }
      ]
    },
    {
      brand: 'Lada',
      model: 'Largus',
      generations: [
        { id: 'lada-largus-fl', label: 'R90 / FL, 2012–2026', body: 'R90/FL · 2012–2026', stockMm: 165, recLift: 30, angleDeg: 15.8, skuPrefix: 'RP-LAD-LRG', basePrice: 2790 }
      ]
    },

    // VOLKSWAGEN
    {
      brand: 'Volkswagen',
      model: 'Polo',
      generations: [
        { id: 'vw-polo-liftback', label: 'VI Лифтбек (CK), 2020–2024', body: 'CK · 2020–2024', stockMm: 163, recLift: 20, angleDeg: 14.6, skuPrefix: 'RP-VW-PCK', basePrice: 3490 },
        { id: 'vw-polo-sedan', label: 'V Седан (6RU), 2010–2020', body: '6RU · 2010–2020', stockMm: 163, recLift: 30, angleDeg: 14.5, skuPrefix: 'RP-VW-P6R', basePrice: 3290 }
      ]
    },
    {
      brand: 'Volkswagen',
      model: 'Tiguan',
      generations: [
        { id: 'vw-tiguan-ad1', label: 'II (AD1), 2016–2023', body: 'AD1 · 2016–2023', stockMm: 191, recLift: 30, angleDeg: 18.6, skuPrefix: 'RP-VW-AD1', basePrice: 4190 },
        { id: 'vw-tiguan-5n', label: 'I (5N), 2007–2016', body: '5N · 2007–2016', stockMm: 185, recLift: 30, angleDeg: 18.0, skuPrefix: 'RP-VW-5N', basePrice: 3790 }
      ]
    },
    {
      brand: 'Volkswagen',
      model: 'Passat',
      generations: [
        { id: 'vw-passat-b8', label: 'B8 (3G), 2015–2023', body: 'B8 · 2015–2023', stockMm: 145, recLift: 30, angleDeg: 13.1, skuPrefix: 'RP-VW-B8', basePrice: 3890 },
        { id: 'vw-passat-b7', label: 'B7 (36), 2011–2015', body: 'B7 · 2011–2015', stockMm: 150, recLift: 20, angleDeg: 13.4, skuPrefix: 'RP-VW-B7', basePrice: 3690 }
      ]
    },

    // SKODA
    {
      brand: 'Skoda',
      model: 'Octavia',
      generations: [
        { id: 'skoda-octavia-a7', label: 'III (A7 / 5E), 2013–2020', body: 'A7 · 2013–2020', stockMm: 155, recLift: 20, angleDeg: 14.0, skuPrefix: 'RP-SKO-A7', basePrice: 3590 },
        { id: 'skoda-octavia-a8', label: 'IV (A8 / NX), 2020–2025', body: 'A8 · 2020–2025', stockMm: 158, recLift: 20, angleDeg: 14.2, skuPrefix: 'RP-SKO-A8', basePrice: 3890 }
      ]
    },
    {
      brand: 'Skoda',
      model: 'Rapid',
      generations: [
        { id: 'skoda-rapid-nh3', label: 'I / II (NH3), 2014–2023', body: 'NH3 · 2014–2023', stockMm: 163, recLift: 30, angleDeg: 14.8, skuPrefix: 'RP-SKO-RPD', basePrice: 3290 }
      ]
    },
    {
      brand: 'Skoda',
      model: 'Kodiaq',
      generations: [
        { id: 'skoda-kodiaq-ns7', label: 'I (NS7), 2017–2024', body: 'NS7 · 2017–2024', stockMm: 187, recLift: 30, angleDeg: 18.1, skuPrefix: 'RP-SKO-KOD', basePrice: 4290 }
      ]
    },

    // GEELY
    {
      brand: 'Geely',
      model: 'Coolray',
      generations: [
        { id: 'geely-coolray-sx11', label: 'I (SX11 / New), 2020–2026', body: 'SX11 · 2020–2026', stockMm: 180, recLift: 20, angleDeg: 17.2, skuPrefix: 'RP-GEE-CR', basePrice: 3990 }
      ]
    },
    {
      brand: 'Geely',
      model: 'Atlas',
      generations: [
        { id: 'geely-atlas-pro', label: 'Atlas Pro / NL-3, 2018–2025', body: 'NL-3 · 2018–2025', stockMm: 171, recLift: 30, angleDeg: 16.9, skuPrefix: 'RP-GEE-AT', basePrice: 4090 }
      ]
    },
    {
      brand: 'Geely',
      model: 'Monjaro',
      generations: [
        { id: 'geely-monjaro-kx11', label: 'I (KX11), 2022–2026', body: 'KX11 · 2022–2026', stockMm: 200, recLift: 20, angleDeg: 19.0, skuPrefix: 'RP-GEE-MN', basePrice: 4490 }
      ]
    },

    // HAVAL
    {
      brand: 'Haval',
      model: 'Jolion',
      generations: [
        { id: 'haval-jolion-1', label: 'I / Рестайлинг, 2021–2026', body: 'I · 2021–2026', stockMm: 180, recLift: 30, angleDeg: 17.5, skuPrefix: 'RP-HAV-JOL', basePrice: 3990 }
      ]
    },
    {
      brand: 'Haval',
      model: 'F7',
      generations: [
        { id: 'haval-f7-1', label: 'I / II (F7 / F7x), 2019–2026', body: 'I–II · 2019–2026', stockMm: 185, recLift: 30, angleDeg: 17.9, skuPrefix: 'RP-HAV-F7', basePrice: 4190 }
      ]
    },
    {
      brand: 'Haval',
      model: 'Dargo',
      generations: [
        { id: 'haval-dargo-1', label: 'I / X, 2022–2026', body: 'I · 2022–2026', stockMm: 200, recLift: 30, angleDeg: 21.0, skuPrefix: 'RP-HAV-DRG', basePrice: 4390 }
      ]
    }
  ];

  const MATERIALS = {
    alu: { name: 'Алюминий Д16Т', short: 'Алюминий Д16Т', code: 'A', factor: 1.0 },
    pu: { name: 'Полиуретан 90A', short: 'Полиуретан 90A', code: 'P', factor: 0.9 },
    abs: { name: 'АБС-пластик', short: 'АБС-пластик', code: 'B', factor: 0.78 }
  };

  const AXES = {
    full: { label: 'Полный комплект (4 шт.)', short: 'Перед + Зад', factor: 1.0, code: 'F' },
    front: { label: 'Передняя ось (2 шт.)', short: 'Передняя ось', factor: 0.56, code: '1' },
    rear: { label: 'Задняя ось (2 шт.)', short: 'Задняя ось', factor: 0.52, code: '2' }
  };

  const LIFT_META = {
    20: {
      badge: 'Город / Комфорт',
      svgOffset: -12,
      spacerH: 9,
      angleAdd: 1.9,
      verdict: 'Деликатное увеличение +20 мм компенсирует просадку пружин, не меняет посадку кузова и сохраняет штатные углы подвески.',
      techNote: 'При подъёме +20 мм амортизатор и ШРУС работают строго в штатной зоне. Установка занимает 1,5–2 часа без дополнительных доработок.'
    },
    30: {
      badge: 'Оптимальный выбор',
      svgOffset: -19,
      spacerH: 13,
      angleAdd: 3.0,
      verdict: 'Сбалансированный подъём +30 мм — уверенный проезд зимней колеи, бордюров и грунтовок с сохранением курсовой устойчивости на трассе.',
      techNote: 'Проставка +30 мм устанавливается между кузовом и верхней опорой стойки. Ход отбоя и энергоёмкость пружины остаются в заводских рамках.'
    },
    40: {
      badge: 'Максимум / Груз',
      svgOffset: -26,
      spacerH: 17,
      angleAdd: 4.2,
      verdict: 'Максимальный запас +40 мм для тяжёлых дорожных условий, поездок с полным багажником или установленным ГБО. Рекомендуется контроль развала.',
      techNote: 'Для подъёма +40 мм комплект оснащается удлинёнными шпильками класса 10.9; на ряде кузовов дополнительно рекомендуются удлинители задних амортизаторов.'
    }
  };

  const state = {
    brand: 'Kia',
    model: 'Sportage',
    genId: 'kia-sportage-sl',
    axis: 'full',
    material: 'alu',
    lift: 30,
    tableBrand: 'all',
    tableQuery: '',
    modalKit: null,
    lastFocusEl: null
  };

  // DOM References
  const el = {
    selectBrand: document.getElementById('select-brand'),
    selectModel: document.getElementById('select-model'),
    selectGeneration: document.getElementById('select-generation'),
    pickerShell: document.querySelector('.picker-shell'),
    pickerVehicleSummary: document.getElementById('picker-vehicle-summary'),
    pickerClearanceSummary: document.getElementById('picker-clearance-summary'),
    kitResults: document.getElementById('kit-results'),
    heroCaptionVehicle: document.getElementById('hero-caption-vehicle'),
    heroCaptionClearance: document.getElementById('hero-caption-clearance'),

    baCarName: document.getElementById('ba-car-name'),
    baStockMm: document.getElementById('ba-stock-mm'),
    baResultMm: document.getElementById('ba-result-mm'),
    baAngle: document.getElementById('ba-angle'),
    baDelta: document.getElementById('ba-delta'),
    baVerdictText: document.getElementById('ba-verdict-text'),
    baTechNote: document.getElementById('ba-tech-note'),
    baOrderBtn: document.getElementById('ba-order-btn'),
    svgChassisLifted: document.getElementById('svg-chassis-lifted'),
    svgSpacerFront: document.getElementById('svg-spacer-front'),
    svgSpacerRear: document.getElementById('svg-spacer-rear'),
    svgMeasureLine: document.getElementById('svg-measure-line'),
    svgMeasureTop: document.getElementById('svg-measure-top'),
    svgMeasureBox: document.getElementById('svg-measure-box'),
    svgMeasureText: document.getElementById('svg-measure-text'),
    svgSpacerLabel: document.getElementById('svg-spacer-label'),
    svgStockLabel: document.getElementById('svg-stock-label'),

    brandFilters: document.getElementById('brand-filters'),
    tableSearch: document.getElementById('table-search'),
    tableCount: document.getElementById('table-count'),
    clearanceTbody: document.getElementById('clearance-tbody'),
    tableEmpty: document.getElementById('table-empty'),

    faqList: document.getElementById('faq-list'),
    consultForm: document.getElementById('consult-form'),
    consultCar: document.getElementById('consult-car'),
    consultPhone: document.getElementById('consult-phone'),
    consultConsent: document.getElementById('consult-consent'),
    consultStatus: document.getElementById('consult-status'),

    headerOrderBtn: document.getElementById('header-order-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    mobileOrderBtn: document.getElementById('mobile-order-btn'),

    orderModal: document.getElementById('order-modal'),
    modalClose: document.getElementById('modal-close'),
    modalCarVal: document.getElementById('modal-car-val'),
    modalSkuVal: document.getElementById('modal-sku-val'),
    modalSpecVal: document.getElementById('modal-spec-val'),
    modalPriceVal: document.getElementById('modal-price-val'),
    modalMaterial: document.getElementById('modal-material'),
    modalDelivery: document.getElementById('modal-delivery'),
    modalName: document.getElementById('modal-name'),
    modalPhone: document.getElementById('modal-phone'),
    modalCity: document.getElementById('modal-city'),
    orderForm: document.getElementById('order-form'),
    modalStatus: document.getElementById('modal-status')
  };

  function getUniqueBrands() {
    const seen = new Set();
    const list = [];
    for (const item of VEHICLE_DB) {
      if (!seen.has(item.brand)) {
        seen.add(item.brand);
        list.push(item.brand);
      }
    }
    return list;
  }

  function getModelsByBrand(brand) {
    return VEHICLE_DB.filter((item) => item.brand === brand);
  }

  function getCurrentVehicle() {
    const modelEntry = VEHICLE_DB.find(
      (item) => item.brand === state.brand && item.model === state.model
    ) || VEHICLE_DB[0];

    const gen = modelEntry.generations.find((g) => g.id === state.genId) || modelEntry.generations[0];
    return { brand: modelEntry.brand, model: modelEntry.model, gen };
  }

  function formatRub(amount) {
    return `${amount.toLocaleString('ru-RU')} ₽`;
  }

  function formatDeg(val) {
    return `${val.toFixed(1).replace('.', ',')}°`;
  }

  function calcKit(gen, lift, axisKey, materialKey) {
    const axis = AXES[axisKey] || AXES.full;
    const mat = MATERIALS[materialKey] || MATERIALS.alu;
    const liftAdd = lift === 20 ? 0 : lift === 30 ? 300 : 650;
    const rawPrice = (gen.basePrice + liftAdd) * axis.factor * mat.factor;
    const price = Math.round(rawPrice / 50) * 50;
    const sku = `${gen.skuPrefix}-${lift}${mat.code}${axis.code}`;
    return {
      lift,
      axisKey,
      axisLabel: axis.label,
      axisShort: axis.short,
      materialKey,
      materialName: mat.name,
      sku,
      price,
      resultMm: gen.stockMm + lift
    };
  }

  function populateSelects() {
    const brands = getUniqueBrands();
    el.selectBrand.innerHTML = brands
      .map((b) => `<option value="${b}">${b}</option>`)
      .join('');
    el.selectBrand.value = state.brand;

    const models = getModelsByBrand(state.brand);
    if (!models.some((m) => m.model === state.model)) {
      state.model = models[0].model;
    }
    el.selectModel.innerHTML = models
      .map((m) => `<option value="${m.model}">${m.model}</option>`)
      .join('');
    el.selectModel.value = state.model;

    const modelEntry = models.find((m) => m.model === state.model) || models[0];
    if (!modelEntry.generations.some((g) => g.id === state.genId)) {
      state.genId = modelEntry.generations[0].id;
    }
    el.selectGeneration.innerHTML = modelEntry.generations
      .map((g) => `<option value="${g.id}">${g.label}</option>`)
      .join('');
    el.selectGeneration.value = state.genId;
  }

  function renderPickerResults() {
    const { brand, model, gen } = getCurrentVehicle();
    const fullName = `${brand} ${model} ${gen.label}`;
    const mat = MATERIALS[state.material];

    el.pickerVehicleSummary.textContent = `${fullName} · ${mat.short}`;
    el.pickerClearanceSummary.textContent = `Штатно ${gen.stockMm} мм · Рек. +${gen.recLift} мм`;

    el.heroCaptionVehicle.textContent = `${brand.toUpperCase()} ${model.toUpperCase()} ${gen.body.toUpperCase()}`;
    el.heroCaptionClearance.textContent = `ШТАТНО ${gen.stockMm} ММ → +${state.lift} ММ = ${gen.stockMm + state.lift} ММ`;

    const lifts = [20, 30, 40];
    el.kitResults.innerHTML = lifts
      .map((lift) => {
        const kit = calcKit(gen, lift, state.axis, state.material);
        const isRec = lift === gen.recLift;
        const badgeText = isRec ? 'Рекомендуем' : LIFT_META[lift].badge;
        return `
          <article class="kit-card${isRec ? ' is-recommended' : ''}">
            <div class="kit-card-head">
              <span class="kit-height">+${lift} мм</span>
              <span class="kit-badge">${badgeText}</span>
            </div>
            <div class="kit-specs">
              <span>${kit.axisShort} · ${mat.short}</span>
              <span class="kit-sku">${kit.sku}</span>
            </div>
            <div class="kit-price-row">
              <span class="kit-price">${formatRub(kit.price)}</span>
              <span class="kit-new-clearance">&rarr; ${kit.resultMm} мм</span>
            </div>
            <button class="btn-charcoal kit-order-btn" type="button" data-order-lift="${lift}">
              Оформить
            </button>
          </article>
        `;
      })
      .join('');
  }

  function renderBeforeAfter() {
    const { brand, model, gen } = getCurrentVehicle();
    const lift = state.lift;
    const meta = LIFT_META[lift] || LIFT_META[30];
    const resultMm = gen.stockMm + lift;
    const newAngle = gen.angleDeg + meta.angleAdd;

    el.baCarName.textContent = `${brand} ${model} ${gen.label}`;
    el.baStockMm.textContent = `${gen.stockMm} мм`;
    el.baResultMm.textContent = `${resultMm} мм`;
    el.baAngle.textContent = `${formatDeg(gen.angleDeg)} → ${formatDeg(newAngle)}`;
    el.baDelta.textContent = `+${lift} мм`;
    el.baVerdictText.textContent = meta.verdict;
    el.baTechNote.textContent = meta.techNote;
    el.baOrderBtn.textContent = `Оформить комплект +${lift} мм`;

    // Update Hero Caption clearance sync
    el.heroCaptionClearance.textContent = `ШТАТНО ${gen.stockMm} ММ → +${lift} ММ = ${resultMm} ММ`;

    // Update SVG schematic geometry
    el.svgChassisLifted.setAttribute('transform', `translate(0, ${meta.svgOffset})`);
    el.svgSpacerFront.setAttribute('height', String(meta.spacerH));
    el.svgSpacerRear.setAttribute('height', String(meta.spacerH));

    const bottomY = 222 + meta.svgOffset;
    el.svgMeasureLine.setAttribute('y1', String(bottomY));
    el.svgMeasureTop.setAttribute('y1', String(bottomY));
    el.svgMeasureTop.setAttribute('y2', String(bottomY));

    const labelY = Math.round((bottomY + 286) / 2) - 12;
    el.svgMeasureBox.setAttribute('y', String(labelY));
    el.svgMeasureText.setAttribute('y', String(labelY + 16));
    el.svgMeasureText.textContent = `${resultMm} мм`;

    el.svgSpacerLabel.textContent = `ПРОСТАВКА RIPPO +${lift} ММ (ВЕРХНЯЯ ОПОРА)`;
    el.svgStockLabel.textContent = `ПУНКТИР: ШТАТНЫЙ ${gen.stockMm} ММ · КОНТУР: С ПРОСТАВКОЙ +${lift} ММ`;

    // Sync height tabs active state
    document.querySelectorAll('.height-tab').forEach((btn) => {
      const isActive = Number(btn.dataset.lift) === lift;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderClearanceTable() {
    const query = state.tableQuery.trim().toLowerCase();
    const rows = VEHICLE_DB.map((item) => {
      const primaryGen = item.generations[0];
      return {
        brand: item.brand,
        model: item.model,
        gen: primaryGen
      };
    }).filter((row) => {
      const matchesBrand = state.tableBrand === 'all' || row.brand === state.tableBrand;
      if (!matchesBrand) return false;
      if (!query) return true;
      const haystack = `${row.brand} ${row.model} ${row.gen.label} ${row.gen.body}`.toLowerCase();
      return haystack.includes(query);
    });

    const word = rows.length === 1 ? 'модель' : rows.length >= 2 && rows.length <= 4 ? 'модели' : 'моделей';
    el.tableCount.textContent = `${rows.length} ${word}`;

    if (rows.length === 0) {
      el.clearanceTbody.innerHTML = '';
      el.tableEmpty.hidden = false;
      return;
    }

    el.tableEmpty.hidden = true;
    el.clearanceTbody.innerHTML = rows
      .map((row) => {
        const resultMm = row.gen.stockMm + row.gen.recLift;
        const isSelected = row.brand === state.brand && row.model === state.model;
        return `
          <tr class="${isSelected ? 'is-selected-row' : ''}">
            <td data-label="Марка и модель"><span class="table-model-name">${row.brand} ${row.model}</span></td>
            <td data-label="Кузов / годы"><span class="table-gen-cell">${row.gen.body}</span></td>
            <td data-label="Штатный клиренс"><span class="mono">${row.gen.stockMm} мм</span></td>
            <td data-label="Рекомендация"><span class="table-lift-badge">+${row.gen.recLift} мм</span></td>
            <td data-label="Итоговый клиренс"><span class="table-result-mm">${resultMm} мм</span></td>
            <td data-label="Действие">
              <button
                class="table-pick-btn"
                type="button"
                data-pick-brand="${row.brand}"
                data-pick-model="${row.model}"
                data-pick-gen="${row.gen.id}"
                data-pick-lift="${row.gen.recLift}"
              >Выбрать авто в подбор</button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function highlightPickerBriefly() {
    if (!el.pickerShell) return;
    el.pickerShell.classList.add('is-highlighted');
    window.setTimeout(() => {
      el.pickerShell.classList.remove('is-highlighted');
    }, 1200);
  }

  function updateModalSummary() {
    if (!state.modalKit) return;
    const { brand, model, gen } = getCurrentVehicle();
    const matKey = el.modalMaterial.value;
    const kit = calcKit(gen, state.modalKit.lift, state.modalKit.axisKey, matKey);
    state.modalKit = kit;

    el.modalCarVal.textContent = `${brand} ${model} ${gen.label}`;
    el.modalSkuVal.textContent = kit.sku;
    el.modalSpecVal.textContent = `+${kit.lift} мм · ${kit.axisLabel} · ${kit.materialName}`;
    el.modalPriceVal.textContent = formatRub(kit.price);
  }

  function openOrderModal(lift) {
    const { gen } = getCurrentVehicle();
    const targetLift = lift || state.lift || gen.recLift;
    state.lastFocusEl = document.activeElement;
    state.modalKit = calcKit(gen, targetLift, state.axis, state.material);

    el.modalMaterial.value = state.material;
    el.modalStatus.textContent = '';
    el.modalStatus.className = 'form-status';
    updateModalSummary();

    el.orderModal.hidden = false;
    document.body.classList.add('modal-open');
    el.modalName.focus();
  }

  function closeOrderModal() {
    el.orderModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function validatePhone(raw) {
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 10;
  }

  function syncAll() {
    populateSelects();
    renderPickerResults();
    renderBeforeAfter();
    renderClearanceTable();
  }

  // Event Bindings
  el.selectBrand.addEventListener('change', () => {
    state.brand = el.selectBrand.value;
    const models = getModelsByBrand(state.brand);
    state.model = models[0].model;
    state.genId = models[0].generations[0].id;
    state.lift = models[0].generations[0].recLift;
    syncAll();
  });

  el.selectModel.addEventListener('change', () => {
    state.model = el.selectModel.value;
    const models = getModelsByBrand(state.brand);
    const found = models.find((m) => m.model === state.model) || models[0];
    state.genId = found.generations[0].id;
    state.lift = found.generations[0].recLift;
    syncAll();
  });

  el.selectGeneration.addEventListener('change', () => {
    state.genId = el.selectGeneration.value;
    const { gen } = getCurrentVehicle();
    state.lift = gen.recLift;
    renderPickerResults();
    renderBeforeAfter();
    renderClearanceTable();
  });

  // Axis Switcher
  document.querySelectorAll('.axis-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.axis = btn.dataset.axis;
      document.querySelectorAll('.axis-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderPickerResults();
    });
  });

  // Kit Order Buttons inside Hero Matrix
  el.kitResults.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-order-lift]');
    if (!btn) return;
    const lift = Number(btn.dataset.orderLift);
    state.lift = lift;
    renderBeforeAfter();
    openOrderModal(lift);
  });

  // Before / After Height Tabs
  document.querySelectorAll('.height-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lift = Number(btn.dataset.lift);
      renderBeforeAfter();
    });
  });

  el.baOrderBtn.addEventListener('click', () => {
    openOrderModal(state.lift);
  });

  // Materials Section Buttons -> Sync Picker Material
  document.querySelectorAll('.material-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.material = btn.dataset.material;
      renderPickerResults();
      const pickerSection = document.getElementById('picker');
      if (pickerSection) {
        pickerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      highlightPickerBriefly();
    });
  });

  // Clearance Table Filters & Search
  el.brandFilters.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    state.tableBrand = btn.dataset.brand;
    el.brandFilters.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    renderClearanceTable();
  });

  el.tableSearch.addEventListener('input', () => {
    state.tableQuery = el.tableSearch.value;
    renderClearanceTable();
  });

  // Select Car From Factory Clearance Table -> Load Into Hero Picker & Simulator
  el.clearanceTbody.addEventListener('click', (event) => {
    const btn = event.target.closest('.table-pick-btn');
    if (!btn) return;
    state.brand = btn.dataset.pickBrand;
    state.model = btn.dataset.pickModel;
    state.genId = btn.dataset.pickGen;
    state.lift = Number(btn.dataset.pickLift) || 30;
    syncAll();

    const pickerSection = document.getElementById('picker');
    if (pickerSection) {
      pickerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    highlightPickerBriefly();
  });

  // FAQ Accordion
  el.faqList.addEventListener('click', (event) => {
    const trigger = event.target.closest('.faq-trigger');
    if (!trigger) return;
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    trigger.setAttribute('aria-expanded', String(!expanded));
    if (panel) {
      panel.hidden = expanded;
    }
  });

  // Consultation Form Submit
  el.consultForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const car = el.consultCar.value.trim();
    const phone = el.consultPhone.value.trim();

    if (car.length < 3) {
      el.consultStatus.className = 'form-status is-error';
      el.consultStatus.textContent = 'Укажите модель автомобиля, год выпуска или VIN.';
      el.consultCar.focus();
      return;
    }

    if (!validatePhone(phone)) {
      el.consultStatus.className = 'form-status is-error';
      el.consultStatus.textContent = 'Введите корректный номер телефона (не менее 10 цифр).';
      el.consultPhone.focus();
      return;
    }

    if (!el.consultConsent.checked) {
      el.consultStatus.className = 'form-status is-error';
      el.consultStatus.textContent = 'Подтвердите согласие на обработку данных.';
      return;
    }

    el.consultStatus.className = 'form-status is-success';
    el.consultStatus.textContent = `Заявка принята. Инженер проверит опоры для «${car}» и перезвонит в течение 15 минут.`;
    el.consultForm.reset();
    el.consultConsent.checked = true;
  });

  // Header & Mobile Navigation + Order Triggers
  el.headerOrderBtn.addEventListener('click', () => openOrderModal(state.lift));
  el.mobileOrderBtn.addEventListener('click', () => {
    el.mobileDrawer.hidden = true;
    el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    openOrderModal(state.lift);
  });

  el.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !el.mobileDrawer.hidden;
    el.mobileDrawer.hidden = isOpen;
    el.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  el.mobileDrawer.addEventListener('click', (event) => {
    if (event.target.closest('.mobile-nav-link')) {
      el.mobileDrawer.hidden = true;
      el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Order Modal Controls
  el.modalClose.addEventListener('click', closeOrderModal);
  el.orderModal.addEventListener('click', (event) => {
    if (event.target === el.orderModal) {
      closeOrderModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !el.orderModal.hidden) {
      closeOrderModal();
    }
  });

  el.modalMaterial.addEventListener('change', updateModalSummary);

  el.orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = el.modalName.value.trim();
    const phone = el.modalPhone.value.trim();
    const city = el.modalCity.value.trim();

    if (name.length < 2) {
      el.modalStatus.className = 'form-status is-error';
      el.modalStatus.textContent = 'Укажите ваше имя.';
      el.modalName.focus();
      return;
    }

    if (!validatePhone(phone)) {
      el.modalStatus.className = 'form-status is-error';
      el.modalStatus.textContent = 'Введите корректный телефон для подтверждения отправки.';
      el.modalPhone.focus();
      return;
    }

    if (city.length < 2) {
      el.modalStatus.className = 'form-status is-error';
      el.modalStatus.textContent = 'Укажите город доставки.';
      el.modalCity.focus();
      return;
    }

    const orderNum = `RP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const deliveryText = el.modalDelivery.options[el.modalDelivery.selectedIndex].textContent;
    el.modalStatus.className = 'form-status is-success';
    el.modalStatus.textContent = `Заказ ${orderNum} оформлен без предоплаты (${deliveryText}, г. ${city}). Комплект ${state.modalKit.sku} зарезервирован — оператор свяжется для подтверждения адреса.`;
  });

  // Initial Render
  syncAll();
})();
