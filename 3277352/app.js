(() => {
  'use strict';

  const DEFAULT_GREETING = 'Здравствуйте! Пишу с сайта Новый Ремонт – хочу обсудить проект.';

  const formatRub = (value) => `${Math.round(value).toLocaleString('ru-RU')} ₽`;

  const formatMonths = (minWeeks, maxWeeks) => {
    const minM = (minWeeks / 4.3).toFixed(1).replace('.', ',');
    const maxM = (maxWeeks / 4.3).toFixed(1).replace('.', ',');
    return `примерно ${minM}–${maxM} месяца`;
  };

  /* 1. Mobile Navigation */
  const initMobileNav = () => {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  };

  /* 2. Interactive Before / After Curtain */
  const initCurtain = () => {
    const curtain = document.getElementById('curtain');
    const slider = document.getElementById('curtain-slider');
    const presetButtons = Array.from(document.querySelectorAll('[data-curtain-pos]'));
    if (!curtain || !slider) return;

    const setPosition = (rawValue) => {
      const value = Math.min(96, Math.max(4, Number(rawValue) || 50));
      curtain.style.setProperty('--split', `${value}%`);
      slider.value = String(value);
      slider.setAttribute('aria-valuenow', String(Math.round(value)));

      presetButtons.forEach((btn) => {
        const target = Number(btn.dataset.curtainPos);
        btn.classList.toggle('is-active', Math.abs(target - value) <= 6);
      });
    };

    slider.addEventListener('input', (event) => {
      setPosition(event.target.value);
    });

    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = curtain.getBoundingClientRect();
      if (!rect.width) return;
      const percent = ((clientX - rect.left) / rect.width) * 100;
      setPosition(percent);
    };

    curtain.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragging = true;
      updateFromClientX(event.clientX);
    });

    window.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      updateFromClientX(event.clientX);
    });

    window.addEventListener('pointerup', () => {
      dragging = false;
    });

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPosition(btn.dataset.curtainPos);
      });
    });

    setPosition(slider.value);
  };

  /* Shared form attachment bridge */
  const formBridge = {
    attach: () => {},
    clear: () => {},
  };

  /* Shared calculator sync bridge */
  const calcBridge = {
    applyConstructorRate: () => {},
  };

  /* 3. Interactive Interior Constructor */
  const initConstructor = () => {
    const STYLES = {
      classic: {
        name: 'Современная классика',
        note: 'Сбалансированная светлая база с выразительным деревом и контрастными рамами.',
        image: './img/hero.png',
        alt: 'Гостиная в стиле Современная классика с тёплыми стенами и натуральным дубом',
        baseRate: 21500,
        swatchLabel: 'Тёплый песок и дуб',
        swatchBg: 'linear-gradient(135deg, #ebe3d6 0%, #d8c8b2 55%, #8f6343 55%, #734d32 100%)',
      },
      scandi: {
        name: 'Светлый сканди',
        note: 'Спокойный оттенок шалфея, матовые поверхности, светлый дуб и мягкий дневной свет.',
        image: './img/room-2.jpg',
        alt: 'Светлая гостиная в стиле Сканди с шалфейной акцентной стеной и светлой мебелью',
        baseRate: 20500,
        swatchLabel: 'Шалфей и светлый лён',
        swatchBg: 'linear-gradient(135deg, #ced7cf 0%, #b8c4ba 55%, #e8e4dc 55%, #dcd6cb 100%)',
      },
      minimal: {
        name: 'Архитектурный минимализм',
        note: 'Чистые белые плоскости, теневые примыкания, натуральный шпон и фактурный камень.',
        image: './img/room-3.jpg',
        alt: 'Кухня-гостиная в стиле Архитектурный минимализм с панорамными окнами и деревом',
        baseRate: 23000,
        swatchLabel: 'Белый матовый и сланец',
        swatchBg: 'linear-gradient(135deg, #f4f5f4 0%, #e4e6e5 52%, #596066 52%, #2f3438 100%)',
      },
      warm: {
        name: 'Тёплый контемпорари',
        note: 'Глубокий оттенок тауп, тёплые деревянные откосы, графитовый профиль и латунь.',
        image: './img/room-4.jpg',
        alt: 'Гостиная в стиле Тёплый контемпорари с высокими стенами тауп и паркетной доской',
        baseRate: 24200,
        swatchLabel: 'Глубокий тауп и латунь',
        swatchBg: 'linear-gradient(135deg, #9d9282 0%, #837868 56%, #b99352 56%, #947138 100%)',
      },
    };

    const WALLS = {
      paint: {
        name: 'Матовая покраска по стеклохолсту',
        chipLabel: 'Матовая покраска',
        delta: 0,
        swatchBg: 'linear-gradient(145deg, #edeae3 0%, #e4dfd5 100%)',
      },
      plaster: {
        name: 'Декоративная минеральная штукатурка',
        chipLabel: 'Минеральная штукатурка',
        delta: 2400,
        swatchBg:
          'radial-gradient(circle at 25% 30%, rgba(255, 255, 255, 0.45), transparent 55%), repeating-linear-gradient(125deg, #d7d4cd 0 4px, #cec9c0 4px 9px)',
      },
      veneer: {
        name: 'Покраска и шпонированные панели',
        chipLabel: 'Покраска + шпон',
        delta: 3800,
        swatchBg: 'repeating-linear-gradient(90deg, #9c7551 0 5px, #896342 5px 8px, #a8825e 8px 13px)',
      },
    };

    const FLOORS = {
      spc: {
        name: 'Клеевой кварцвинил SPC',
        chipLabel: 'Клеевой кварцвинил SPC',
        delta: 0,
        swatchBg: 'repeating-linear-gradient(180deg, #c9bca9 0 9px, #bfb19d 9px 10px, #d1c4b2 10px 19px)',
      },
      oak: {
        name: 'Инженерная доска, натуральный дуб',
        chipLabel: 'Инженерная доска, дуб',
        delta: 3200,
        swatchBg: 'repeating-linear-gradient(90deg, #b58d63 0 6px, #a57d54 6px 10px, #c0986d 10px 16px)',
      },
      stone: {
        name: 'Крупноформатный керамогранит и доска',
        chipLabel: 'Керамогранит + доска',
        delta: 4100,
        swatchBg: 'linear-gradient(135deg, #c7c9c6 0%, #adb1ad 52%, #b58d63 52%, #9f7951 100%)',
      },
    };

    const DOORS = {
      enamel: {
        name: 'Гладкая эмаль и сатиновая фурнитура',
        chipLabel: 'Эмаль, сатиновый хром',
        delta: 0,
        swatchBg: 'linear-gradient(135deg, #f3f2ee 0%, #e1e0db 68%, #bfc4c7 68%, #a7aeb3 100%)',
      },
      hidden: {
        name: 'Скрытый короб под покраску, чёрный мат',
        chipLabel: 'Скрытый короб, чёрный мат',
        delta: 1900,
        swatchBg: 'linear-gradient(135deg, #e7e5df 0%, #dcdad3 64%, #2d3135 64%, #1e2124 100%)',
      },
      brass: {
        name: 'Высокие двери в шпоне и матовая латунь',
        chipLabel: 'Шпон 2400 мм, латунь',
        delta: 3500,
        swatchBg: 'linear-gradient(135deg, #7c5c40 0%, #684b33 65%, #c8a258 65%, #a8823c 100%)',
      },
    };

    const state = {
      style: 'classic',
      wall: 'paint',
      floor: 'oak',
      door: 'enamel',
    };

    const previewImg = document.getElementById('constructor-image');
    const styleNameEl = document.getElementById('constructor-style-name');
    const styleNoteEl = document.getElementById('constructor-style-note');
    const comboCodeEl = document.getElementById('constructor-combo-code');
    const rateEl = document.getElementById('constructor-rate');

    const chipStyleSwatch = document.getElementById('chip-style-swatch');
    const chipStyleLabel = document.getElementById('chip-style-label');
    const chipWallSwatch = document.getElementById('chip-wall-swatch');
    const chipWallLabel = document.getElementById('chip-wall-label');
    const chipFloorSwatch = document.getElementById('chip-floor-swatch');
    const chipFloorLabel = document.getElementById('chip-floor-label');
    const chipDoorSwatch = document.getElementById('chip-door-swatch');
    const chipDoorLabel = document.getElementById('chip-door-label');

    const toCalcBtn = document.getElementById('constructor-to-calc');
    const toFormBtn = document.getElementById('constructor-to-form');

    if (!previewImg || !rateEl) return;

    const getRate = () =>
      STYLES[state.style].baseRate +
      WALLS[state.wall].delta +
      FLOORS[state.floor].delta +
      DOORS[state.door].delta;

    const getLevelName = (rate) => {
      if (rate < 23500) return 'Комплектация Базовый+';
      if (rate < 28500) return 'Комплектация Комфорт';
      return 'Комплектация Архитектурный';
    };

    const updateGroupButtons = (selector, attr, activeValue) => {
      document.querySelectorAll(selector).forEach((btn) => {
        const active = btn.dataset[attr] === activeValue;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });
    };

    const render = (animateImage = false) => {
      const style = STYLES[state.style];
      const wall = WALLS[state.wall];
      const floor = FLOORS[state.floor];
      const door = DOORS[state.door];
      const rate = getRate();

      updateGroupButtons('[data-style]', 'style', state.style);
      updateGroupButtons('[data-wall]', 'wall', state.wall);
      updateGroupButtons('[data-floor]', 'floor', state.floor);
      updateGroupButtons('[data-door]', 'door', state.door);

      if (previewImg.getAttribute('src') !== style.image) {
        if (animateImage) {
          previewImg.classList.add('is-swapping');
          window.setTimeout(() => {
            previewImg.src = style.image;
            previewImg.alt = style.alt;
            previewImg.classList.remove('is-swapping');
          }, 120);
        } else {
          previewImg.src = style.image;
          previewImg.alt = style.alt;
        }
      }

      styleNameEl.textContent = style.name;
      styleNoteEl.textContent = style.note;
      comboCodeEl.textContent = getLevelName(rate);
      rateEl.textContent = `${formatRub(rate)} / м²`;

      chipStyleSwatch.style.background = style.swatchBg;
      chipStyleLabel.textContent = style.swatchLabel;

      chipWallSwatch.style.background = wall.swatchBg;
      chipWallLabel.textContent = wall.chipLabel;

      chipFloorSwatch.style.background = floor.swatchBg;
      chipFloorLabel.textContent = floor.chipLabel;

      chipDoorSwatch.style.background = door.swatchBg;
      chipDoorLabel.textContent = door.chipLabel;
    };

    document.querySelectorAll('[data-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.style = btn.dataset.style;
        render(true);
      });
    });

    document.querySelectorAll('[data-wall]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.wall = btn.dataset.wall;
        render(false);
      });
    });

    document.querySelectorAll('[data-floor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.floor = btn.dataset.floor;
        render(false);
      });
    });

    document.querySelectorAll('[data-door]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.door = btn.dataset.door;
        render(false);
      });
    });

    document.querySelectorAll('[data-load-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetStyle = btn.dataset.loadStyle;
        if (!STYLES[targetStyle]) return;
        state.style = targetStyle;
        render(true);
        const section = document.getElementById('constructor');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (toCalcBtn) {
      toCalcBtn.addEventListener('click', () => {
        const rate = getRate();
        const label = `${STYLES[state.style].name} (${formatRub(rate)}/м²)`;
        calcBridge.applyConstructorRate(rate, label);
        const calcSection = document.getElementById('calculator');
        if (calcSection) calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (toFormBtn) {
      toFormBtn.addEventListener('click', () => {
        const rate = getRate();
        const details = [
          `Подборка из конструктора интерьеров:`,
          `— Стиль: ${STYLES[state.style].name}`,
          `— Стены: ${WALLS[state.wall].name}`,
          `— Пол: ${FLOORS[state.floor].name}`,
          `— Двери и фурнитура: ${DOORS[state.door].name}`,
          `— Ориентир ставки: ${formatRub(rate)} / м²`,
        ].join('\n');

        const shortPreview = `${STYLES[state.style].name}, ${WALLS[state.wall].chipLabel}, ${FLOORS[state.floor].chipLabel} — ${formatRub(rate)}/м²`;
        formBridge.attach(details, shortPreview);
      });
    }

    render(false);
  };

  /* 4. Transparent Renovation Calculator */
  const initCalculator = () => {
    const areaRange = document.getElementById('calc-area-range');
    const areaNumber = document.getElementById('calc-area-number');
    const syncBanner = document.getElementById('calc-sync-banner');
    const syncLabel = document.getElementById('calc-sync-label');
    const syncClearBtn = document.getElementById('calc-sync-clear');
    const toFormBtn = document.getElementById('calc-to-form');

    if (!areaRange || !areaNumber) return;

    const TIERS = {
      base: { name: 'Базовый', rate: 18500, weeksFactor: 0.92 },
      comfort: { name: 'Комфорт', rate: 23500, weeksFactor: 1.0 },
      architect: { name: 'Архитектурный', rate: 31000, weeksFactor: 1.15 },
    };

    const CONDITIONS = {
      shell: {
        name: 'Бетон без отделки',
        roughMultiplier: 1.0,
        roughShare: 0.34,
        engShare: 0.26,
        finishShare: 0.4,
      },
      whitebox: {
        name: 'White Box',
        roughMultiplier: 0.56,
        roughShare: 0.2,
        engShare: 0.28,
        finishShare: 0.52,
      },
    };

    const state = {
      area: 64,
      condition: 'shell',
      baths: 1,
      tier: 'comfort',
      customRate: null,
      customLabel: '',
      addons: {
        project: true,
        warmfloor: false,
        sound: false,
        climate: false,
      },
    };

    const els = {
      total: document.getElementById('calc-total'),
      duration: document.getElementById('calc-duration'),
      months: document.getElementById('calc-months'),
      perSqm: document.getElementById('calc-per-sqm'),
      barRough: document.getElementById('bar-rough'),
      barEng: document.getElementById('bar-eng'),
      barFinish: document.getElementById('bar-finish'),
      roughSum: document.getElementById('calc-rough-sum'),
      roughTime: document.getElementById('calc-rough-time'),
      engSum: document.getElementById('calc-eng-sum'),
      engTime: document.getElementById('calc-eng-time'),
      finishSum: document.getElementById('calc-finish-sum'),
      finishTime: document.getElementById('calc-finish-time'),
      addonsRow: document.getElementById('calc-addons-row'),
      addonsNames: document.getElementById('calc-addons-names'),
      addonsSum: document.getElementById('calc-addons-sum'),
      addonsTime: document.getElementById('calc-addons-time'),
      priceProject: document.getElementById('addon-price-project'),
      priceWarmfloor: document.getElementById('addon-price-warmfloor'),
      priceSound: document.getElementById('addon-price-sound'),
      priceClimate: document.getElementById('addon-price-climate'),
    };

    const getAddonPricing = () => ({
      project: {
        label: 'Рабочий проект и чертежи',
        price: Math.round((state.area * 1400) / 1000) * 1000,
        weeks: 1.5,
      },
      warmfloor: {
        label: 'Тёплый пол',
        price: 38000 + state.baths * 14000,
        weeks: 0.3,
      },
      sound: {
        label: 'Звукоизоляция спальни',
        price: 74000,
        weeks: 0.7,
      },
      climate: {
        label: 'Трассы кондиционирования',
        price: 54000 + Math.max(0, Math.floor((state.area - 55) / 35)) * 14000,
        weeks: 0.5,
      },
    });

    const compute = () => {
      const cond = CONDITIONS[state.condition];
      const tier = TIERS[state.tier];
      const baseRate = state.customRate !== null ? state.customRate : tier.rate;

      const bathEngineeringExtra = (state.baths - 1) * 95000;
      const bathFinishExtra = (state.baths - 1) * 65000;

      const grossBase = state.area * baseRate;
      const roughSum = Math.round((grossBase * 0.34 * cond.roughMultiplier) / 1000) * 1000;
      const engSum = Math.round((grossBase * 0.26 + bathEngineeringExtra) / 1000) * 1000;
      const finishSum = Math.round((grossBase * 0.4 + bathFinishExtra) / 1000) * 1000;

      const addonCatalog = getAddonPricing();
      const selectedAddons = Object.keys(state.addons)
        .filter((key) => state.addons[key])
        .map((key) => addonCatalog[key]);

      const addonsSum = selectedAddons.reduce((acc, item) => acc + item.price, 0);
      const total = roughSum + engSum + finishSum + addonsSum;
      const perSqm = Math.round(total / state.area);

      const areaScale = Math.sqrt(state.area / 60);
      const weeksFactor = state.customRate !== null ? Math.min(1.18, Math.max(0.92, state.customRate / 23500)) : tier.weeksFactor;

      const roughMin = Math.max(2, Math.round(4 * areaScale * cond.roughMultiplier));
      const roughMax = roughMin + 1;

      const engMin = Math.max(2, Math.round((2.6 * areaScale + (state.baths - 1) * 0.6)));
      const engMax = engMin + 1;

      const finishMin = Math.max(4, Math.round((5.2 * areaScale * weeksFactor + (state.baths - 1) * 0.5)));
      const finishMax = finishMin + 2;

      const addonsWeeks = Math.round(selectedAddons.reduce((acc, item) => acc + item.weeks, 0));

      const totalMinWeeks = roughMin + engMin + finishMin + (addonsWeeks > 0 ? Math.max(1, Math.floor(addonsWeeks)) : 0);
      const totalMaxWeeks = roughMax + engMax + finishMax + (addonsWeeks > 0 ? Math.ceil(addonsWeeks) : 0);

      const coreSum = roughSum + engSum + finishSum;
      const roughPct = (roughSum / coreSum) * 100;
      const engPct = (engSum / coreSum) * 100;
      const finishPct = Math.max(0, 100 - roughPct - engPct);

      return {
        addonCatalog,
        selectedAddons,
        roughSum,
        engSum,
        finishSum,
        addonsSum,
        total,
        perSqm,
        roughMin,
        roughMax,
        engMin,
        engMax,
        finishMin,
        finishMax,
        addonsWeeks,
        totalMinWeeks,
        totalMaxWeeks,
        roughPct,
        engPct,
        finishPct,
      };
    };

    const render = () => {
      const data = compute();

      areaRange.value = String(state.area);
      areaNumber.value = String(state.area);

      if (els.priceProject) els.priceProject.textContent = formatRub(data.addonCatalog.project.price);
      if (els.priceWarmfloor) els.priceWarmfloor.textContent = formatRub(data.addonCatalog.warmfloor.price);
      if (els.priceSound) els.priceSound.textContent = formatRub(data.addonCatalog.sound.price);
      if (els.priceClimate) els.priceClimate.textContent = formatRub(data.addonCatalog.climate.price);

      els.total.textContent = formatRub(data.total);
      els.duration.textContent = `${data.totalMinWeeks}–${data.totalMaxWeeks} недель`;
      els.months.textContent = formatMonths(data.totalMinWeeks, data.totalMaxWeeks);
      els.perSqm.textContent = `${formatRub(data.perSqm)} / м²`;

      els.barRough.style.width = `${data.roughPct.toFixed(1)}%`;
      els.barEng.style.width = `${data.engPct.toFixed(1)}%`;
      els.barFinish.style.width = `${data.finishPct.toFixed(1)}%`;

      els.roughSum.textContent = formatRub(data.roughSum);
      els.roughTime.textContent = `${data.roughMin}–${data.roughMax} нед.`;

      els.engSum.textContent = formatRub(data.engSum);
      els.engTime.textContent = `${data.engMin}–${data.engMax} нед.`;

      els.finishSum.textContent = formatRub(data.finishSum);
      els.finishTime.textContent = `${data.finishMin}–${data.finishMax} нед.`;

      if (data.selectedAddons.length > 0) {
        els.addonsRow.hidden = false;
        els.addonsNames.textContent = data.selectedAddons.map((item) => item.label).join(', ');
        els.addonsSum.textContent = formatRub(data.addonsSum);
        els.addonsTime.textContent = data.addonsWeeks >= 2 ? `1–${data.addonsWeeks} нед.` : 'в общем графике';
      } else {
        els.addonsRow.hidden = true;
      }

      if (syncBanner && syncLabel) {
        const hasCustom = state.customRate !== null;
        syncBanner.hidden = !hasCustom;
        if (hasCustom) syncLabel.textContent = state.customLabel;
      }

      document.querySelectorAll('[data-condition]').forEach((btn) => {
        const active = btn.dataset.condition === state.condition;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });

      document.querySelectorAll('[data-baths]').forEach((btn) => {
        const active = Number(btn.dataset.baths) === state.baths;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });

      document.querySelectorAll('[data-tier]').forEach((btn) => {
        const active = state.customRate === null && btn.dataset.tier === state.tier;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });
    };

    const setArea = (raw) => {
      const parsed = Number(raw);
      if (Number.isNaN(parsed)) return;
      state.area = Math.min(180, Math.max(25, Math.round(parsed)));
      render();
    };

    areaRange.addEventListener('input', (event) => {
      setArea(event.target.value);
    });

    areaNumber.addEventListener('input', (event) => {
      const val = Number(event.target.value);
      if (!Number.isNaN(val) && val >= 25 && val <= 180) {
        state.area = Math.round(val);
        render();
      }
    });

    areaNumber.addEventListener('blur', (event) => {
      setArea(event.target.value || state.area);
    });

    document.querySelectorAll('[data-condition]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.condition = btn.dataset.condition;
        render();
      });
    });

    document.querySelectorAll('[data-baths]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.baths = Number(btn.dataset.baths);
        render();
      });
    });

    document.querySelectorAll('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tier = btn.dataset.tier;
        state.customRate = null;
        state.customLabel = '';
        render();
      });
    });

    document.querySelectorAll('[data-addon]').forEach((checkbox) => {
      checkbox.addEventListener('change', (event) => {
        const key = event.target.dataset.addon;
        state.addons[key] = event.target.checked;
        render();
      });
    });

    if (syncClearBtn) {
      syncClearBtn.addEventListener('click', () => {
        state.customRate = null;
        state.customLabel = '';
        render();
      });
    }

    calcBridge.applyConstructorRate = (rate, label) => {
      state.customRate = rate;
      state.customLabel = label;
      render();
    };

    if (toFormBtn) {
      toFormBtn.addEventListener('click', () => {
        const data = compute();
        const levelLabel = state.customRate !== null ? `По конструктору (${state.customLabel})` : TIERS[state.tier].name;
        const addonText =
          data.selectedAddons.length > 0
            ? data.selectedAddons.map((item) => item.label).join(', ')
            : 'без доп. опций';

        const details = [
          `Предварительный расчёт с калькулятора:`,
          `— Площадь: ${state.area} м², состояние: ${CONDITIONS[state.condition].name}, санузлов: ${state.baths}`,
          `— Уровень отделки: ${levelLabel}`,
          `— Черновые: ${formatRub(data.roughSum)} | Инженерия: ${formatRub(data.engSum)} | Чистовые: ${formatRub(data.finishSum)}`,
          `— Доп. опции: ${addonText}${data.addonsSum ? ` (${formatRub(data.addonsSum)})` : ''}`,
          `— Итого ориентировочно: ${formatRub(data.total)}, срок ${data.totalMinWeeks}–${data.totalMaxWeeks} недель`,
        ].join('\n');

        const shortPreview = `${state.area} м², ${levelLabel} — ${formatRub(data.total)} (${data.totalMinWeeks}–${data.totalMaxWeeks} нед.)`;
        formBridge.attach(details, shortPreview);
      });
    }

    render();
  };

  /* 5. Unified Enquiry Form */
  const initContactForm = () => {
    const form = document.getElementById('project-form');
    const nameInput = document.getElementById('lead-name');
    const phoneInput = document.getElementById('lead-phone');
    const messageInput = document.getElementById('lead-message');
    const statusEl = document.getElementById('form-status');
    const copyBtn = document.getElementById('copy-message');
    const attachedBox = document.getElementById('attached-summary');
    const attachedPreview = document.getElementById('attached-summary-preview');
    const clearAttachedBtn = document.getElementById('clear-attached');
    const channelButtons = Array.from(document.querySelectorAll('[data-channel]'));

    const errName = document.getElementById('error-name');
    const errPhone = document.getElementById('error-phone');
    const errMessage = document.getElementById('error-message');

    if (!form || !nameInput || !phoneInput || !messageInput) return;

    let selectedChannel = 'Телефон';

    channelButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChannel = btn.dataset.channel;
        channelButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-checked', String(active));
        });
      });
    });

    const clearFieldError = (input, errorEl) => {
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    };

    const setFieldError = (input, errorEl, text) => {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = text;
    };

    nameInput.addEventListener('input', () => clearFieldError(nameInput, errName));
    phoneInput.addEventListener('input', () => clearFieldError(phoneInput, errPhone));
    messageInput.addEventListener('input', () => clearFieldError(messageInput, errMessage));

    formBridge.attach = (detailsText, shortPreview) => {
      messageInput.value = `${DEFAULT_GREETING}\n\n${detailsText}`;
      clearFieldError(messageInput, errMessage);

      if (attachedBox && attachedPreview) {
        attachedPreview.textContent = shortPreview;
        attachedBox.hidden = false;
      }

      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = 'Параметры перенесены в текст заявки. Осталось указать имя и телефон.';
      }

      const section = document.getElementById('contact');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
    };

    formBridge.clear = () => {
      messageInput.value = DEFAULT_GREETING;
      if (attachedBox) attachedBox.hidden = true;
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }
    };

    if (clearAttachedBtn) {
      clearAttachedBtn.addEventListener('click', () => {
        formBridge.clear();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = messageInput.value.trim() || DEFAULT_GREETING;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          statusEl.className = 'form-status is-success';
          statusEl.textContent = 'Текст обращения скопирован в буфер обмена.';
        } catch {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Не удалось скопировать автоматически — выделите текст в поле сообщения.';
        }
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;

      const nameVal = nameInput.value.trim();
      const phoneDigits = phoneInput.value.replace(/\D/g, '');
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, errName, 'Укажите имя (минимум 2 символа).');
        valid = false;
      } else {
        clearFieldError(nameInput, errName);
      }

      if (phoneDigits.length < 10) {
        setFieldError(phoneInput, errPhone, 'Введите корректный номер телефона (от 10 цифр).');
        valid = false;
      } else {
        clearFieldError(phoneInput, errPhone);
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errMessage, 'Добавьте пару слов о квартире или задаче.');
        valid = false;
      } else {
        clearFieldError(messageInput, errMessage);
      }

      if (!valid) {
        statusEl.className = 'form-status is-error';
        statusEl.textContent = 'Проверьте отмеченные поля перед отправкой.';
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      statusEl.className = 'form-status is-success';
      statusEl.textContent = `Спасибо, ${nameVal}! Заявка принята. Инженер «Новый Ремонт» свяжется с вами через ${selectedChannel.toLowerCase()} в ближайшее рабочее время.`;
    });
  };

  initMobileNav();
  initCurtain();
  initConstructor();
  initCalculator();
  initContactForm();
})();
