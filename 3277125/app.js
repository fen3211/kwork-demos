(() => {
  'use strict';

  /* ========================================================================
     Utilities
     ======================================================================== */

  const formatRub = (amount) => `${Math.round(amount).toLocaleString('ru-RU')} ₽`;

  const formatPhoneInput = (raw) => {
    const digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    let normalized = digits;
    if (normalized.startsWith('8')) normalized = `7${normalized.slice(1)}`;
    if (!normalized.startsWith('7')) normalized = `7${normalized}`;
    normalized = normalized.slice(0, 11);

    let out = '+7';
    if (normalized.length > 1) out += ` (${normalized.slice(1, 4)}`;
    if (normalized.length >= 4) out += ')';
    if (normalized.length > 4) out += ` ${normalized.slice(4, 7)}`;
    if (normalized.length > 7) out += `-${normalized.slice(7, 9)}`;
    if (normalized.length > 9) out += `-${normalized.slice(9, 11)}`;
    return out;
  };

  const isPhoneValid = (raw) => {
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 11;
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. 2-Level Navigation, Mobile Drawer & Catalog Jump
     ======================================================================== */

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const closeMobileDrawer = () => {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => closeMobileDrawer());
    });
  }

  const catalogNavLinks = document.querySelectorAll('[data-catalog-jump]');
  const serviceCards = document.querySelectorAll('.service-card[data-service]');

  const selectServiceCard = (serviceKey) => {
    serviceCards.forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.service === serviceKey);
    });
    document.querySelectorAll('.catalog-nav__link').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.catalogJump === serviceKey);
    });
  };

  catalogNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.dataset.catalogJump;
      if (target) selectServiceCard(target);
      closeMobileDrawer();
    });
  });

  serviceCards.forEach((card) => {
    const activate = () => {
      if (card.dataset.service) selectServiceCard(card.dataset.service);
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target === card) {
          e.preventDefault();
          activate();
        }
      }
    });
  });

  /* ========================================================================
     2. Hero Live Environment Toggle (Улица −28°C / 72 дБ vs Дома +23°C / 28 дБ)
     ======================================================================== */

  const envStage = document.getElementById('env-stage');
  const envButtons = document.querySelectorAll('[data-env-target]');
  const envPillText = document.getElementById('env-pill-text');
  const envTempLabel = document.getElementById('env-temp-label');
  const envTempValue = document.getElementById('env-temp-value');
  const envTempNote = document.getElementById('env-temp-note');
  const envTempBar = document.getElementById('env-temp-bar');
  const envNoiseLabel = document.getElementById('env-noise-label');
  const envNoiseValue = document.getElementById('env-noise-value');
  const envNoiseNote = document.getElementById('env-noise-note');
  const envWavePath = document.getElementById('env-wave-path');

  const ENV_STATES = {
    outside: {
      pill: 'Улица · Зима −28°C · Шум оживлённой улицы 72 дБ',
      tempLabel: 'Температура на улице',
      tempValue: '−28°C',
      tempNote: 'Мороз и порывистый ветер',
      tempBarWidth: '18%',
      noiseLabel: 'Уличный шум',
      noiseValue: '72 дБ',
      noiseNote: 'Транспорт, двор и ветер',
      waveAmp: 9.5,
      waveFreq: 0.24,
      waveSpeed: 0.16,
    },
    inside: {
      pill: 'Дома с Rehau · +23°C · Тишина 28 дБ (−44 дБ шума)',
      tempLabel: 'Температура у окна',
      tempValue: '+23°C',
      tempNote: 'Тёплый контур без сквозняка',
      tempBarWidth: '84%',
      noiseLabel: 'Уровень шума дома',
      noiseValue: '28 дБ',
      noiseNote: 'Тишина жилой спальни',
      waveAmp: 2.1,
      waveFreq: 0.08,
      waveSpeed: 0.045,
    },
  };

  let currentEnv = 'inside';
  let wavePhase = 0;
  let waveRafId = 0;

  const drawAcousticWave = () => {
    if (!envWavePath) return;
    const cfg = ENV_STATES[currentEnv];
    const points = [];
    const totalX = 160;
    const midY = 14;

    for (let x = 0; x <= totalX; x += 4) {
      const envelope = Math.sin((x / totalX) * Math.PI);
      const primary = Math.sin(x * cfg.waveFreq + wavePhase);
      const harmonic = currentEnv === 'outside' ? Math.sin(x * 0.48 - wavePhase * 1.6) * 0.45 : 0;
      const y = midY + (primary + harmonic) * cfg.waveAmp * (0.35 + 0.65 * envelope);
      points.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
    }

    envWavePath.setAttribute('d', points.join(' '));

    if (!prefersReducedMotion()) {
      wavePhase += cfg.waveSpeed;
      waveRafId = window.requestAnimationFrame(drawAcousticWave);
    }
  };

  const applyEnvState = (mode) => {
    if (!ENV_STATES[mode] || !envStage) return;
    currentEnv = mode;
    const data = ENV_STATES[mode];

    envStage.dataset.env = mode;
    envStage.classList.toggle('is-outside', mode === 'outside');
    envStage.classList.toggle('is-inside', mode === 'inside');

    envButtons.forEach((btn) => {
      const active = btn.dataset.envTarget === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (envPillText) envPillText.textContent = data.pill;
    if (envTempLabel) envTempLabel.textContent = data.tempLabel;
    if (envTempValue) envTempValue.textContent = data.tempValue;
    if (envTempNote) envTempNote.textContent = data.tempNote;
    if (envTempBar) envTempBar.style.width = data.tempBarWidth;
    if (envNoiseLabel) envNoiseLabel.textContent = data.noiseLabel;
    if (envNoiseValue) envNoiseValue.textContent = data.noiseValue;
    if (envNoiseNote) envNoiseNote.textContent = data.noiseNote;

    if (prefersReducedMotion()) {
      drawAcousticWave();
    }
  };

  envButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyEnvState(btn.dataset.envTarget));
  });

  if (envStage) {
    applyEnvState('inside');
    if (!prefersReducedMotion()) {
      waveRafId = window.requestAnimationFrame(drawAcousticWave);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && waveRafId) {
        window.cancelAnimationFrame(waveRafId);
        waveRafId = 0;
      } else if (!document.hidden && !waveRafId && !prefersReducedMotion()) {
        waveRafId = window.requestAnimationFrame(drawAcousticWave);
      }
    });
  }

  /* ========================================================================
     3. Visual Interactive Window Configurator (Live SVG + Price & Specs)
     ======================================================================== */

  const WINDOW_PRESETS = {
    'one-sash': {
      label: 'Одностворчатое окно',
      minW: 600,
      maxW: 1000,
      defaultW: 800,
      minH: 1100,
      maxH: 1700,
      defaultH: 1400,
      sashes: ['tilt-turn'],
      isBalcony: false,
    },
    'two-sash': {
      label: 'Двухстворчатое окно',
      minW: 1000,
      maxW: 1700,
      defaultW: 1300,
      minH: 1100,
      maxH: 1800,
      defaultH: 1400,
      sashes: ['fixed', 'tilt-turn'],
      isBalcony: false,
    },
    'three-sash': {
      label: 'Трёхстворчатое окно',
      minW: 1700,
      maxW: 2450,
      defaultW: 2050,
      minH: 1200,
      maxH: 1800,
      defaultH: 1450,
      sashes: ['fixed', 'tilt-turn', 'fixed'],
      isBalcony: false,
    },
    'balcony-block': {
      label: 'Балконный блок',
      minW: 1800,
      maxW: 2500,
      defaultW: 2100,
      minH: 2050,
      maxH: 2350,
      defaultH: 2150,
      sashes: ['fixed', 'tilt-turn'],
      isBalcony: true,
    },
  };

  const PROFILES = {
    blitz: {
      name: 'Rehau Blitz',
      rateSqm: 7400,
      thermalBase: 0.70,
      thermalPct: 68,
      soundBase: 36,
      soundPct: 70,
      lightLabel: 'Стандартный проём',
      lightPct: 78,
    },
    grazio: {
      name: 'Rehau Grazio',
      rateSqm: 8900,
      thermalBase: 0.85,
      thermalPct: 84,
      soundBase: 41,
      soundPct: 86,
      lightLabel: 'Увеличенный проём',
      lightPct: 84,
    },
    delight: {
      name: 'Rehau Delight',
      rateSqm: 10100,
      thermalBase: 0.94,
      thermalPct: 95,
      soundBase: 43,
      soundPct: 92,
      lightLabel: '+10% дневного света',
      lightPct: 98,
    },
  };

  const FINISHES = {
    white: {
      name: 'Белый',
      frameFill: '#FFFFFF',
      frameStroke: '#9BA6B2',
      innerStroke: '#C8D0D8',
      sillFill: '#F0EDE7',
      multiplier: 1,
    },
    anthracite: {
      name: 'Антрацит',
      frameFill: '#3B444E',
      frameStroke: '#22282F',
      innerStroke: '#576370',
      sillFill: '#505A64',
      multiplier: 1.18,
    },
    oak: {
      name: 'Золотой дуб',
      frameFill: '#B67B3E',
      frameStroke: '#7A4C1E',
      innerStroke: '#D1995B',
      sillFill: '#C58D51',
      multiplier: 1.18,
    },
  };

  const SASH_MODES = ['fixed', 'turn', 'tilt-turn'];

  const SASH_LABELS = {
    fixed: 'Глухая',
    turn: 'Поворотная',
    'tilt-turn': 'Поворотно-откидная',
  };

  const SASH_COSTS = {
    fixed: 0,
    turn: 2400,
    'tilt-turn': 3600,
  };

  const cfgState = {
    type: 'two-sash',
    width: 1300,
    height: 1400,
    sashes: ['fixed', 'tilt-turn'],
    profile: 'grazio',
    finish: 'white',
    energyGlass: true,
    installTurnkey: true,
    mosquitoNet: false,
    lastPrice: 0,
    lastSummary: '',
  };

  const svgContainer = document.getElementById('window-svg-container');
  const sashControls = document.getElementById('sash-controls');
  const widthInput = document.getElementById('cfg-width');
  const heightInput = document.getElementById('cfg-height');
  const widthOut = document.getElementById('cfg-width-out');
  const heightOut = document.getElementById('cfg-height-out');
  const optEnergy = document.getElementById('opt-energy');
  const optInstall = document.getElementById('opt-install');
  const optMosquito = document.getElementById('opt-mosquito');

  const specThermalVal = document.getElementById('spec-thermal-val');
  const specThermalFill = document.getElementById('spec-thermal-fill');
  const specSoundVal = document.getElementById('spec-sound-val');
  const specSoundFill = document.getElementById('spec-sound-fill');
  const specLightVal = document.getElementById('spec-light-val');
  const specLightFill = document.getElementById('spec-light-fill');

  const totalPriceEl = document.getElementById('cfg-total-price');
  const monthlyPriceEl = document.getElementById('cfg-monthly-price');
  const specLineEl = document.getElementById('cfg-spec-line');
  const cfgBookBtn = document.getElementById('cfg-book-btn');

  const cycleSashMode = (index) => {
    const preset = WINDOW_PRESETS[cfgState.type];
    const current = cfgState.sashes[index];

    // Balcony door stays operable (turn <-> tilt-turn)
    if (preset.isBalcony && index === 1) {
      cfgState.sashes[index] = current === 'turn' ? 'tilt-turn' : 'turn';
    } else {
      const nextIdx = (SASH_MODES.indexOf(current) + 1) % SASH_MODES.length;
      cfgState.sashes[index] = SASH_MODES[nextIdx];
    }
    renderConfigurator();
  };

  const renderWindowSvg = () => {
    if (!svgContainer) return;

    const preset = WINDOW_PRESETS[cfgState.type];
    const finish = FINISHES[cfgState.finish];
    const count = cfgState.sashes.length;

    const padTop = 34;
    const padLeft = 24;
    const padRight = 68;
    const padBottom = 26;

    const totalSvgW = 440;
    const totalSvgH = preset.isBalcony ? 310 : 280;

    const availW = totalSvgW - padLeft - padRight;
    const availH = totalSvgH - padTop - padBottom;

    const aspect = cfgState.width / cfgState.height;
    let drawW = availW;
    let drawH = drawW / aspect;
    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * aspect;
    }

    const startX = padLeft + (availW - drawW) / 2;
    const startY = padTop + (availH - drawH) / 2;
    const frameT = 11;

    const buildPaneMarkup = (index, x, y, w, h, isDoor) => {
      const mode = cfgState.sashes[index];
      const glassPad = mode === 'fixed' ? 6 : 11;
      const gx = x + glassPad;
      const gy = y + glassPad;
      const gw = Math.max(24, w - glassPad * 2);
      const gh = Math.max(36, h - glassPad * 2);

      // Hinge orientation: left-side panes hinge on left; right-side pane or balcony door hinges on outer right
      const handleOnLeft = isDoor || (index === count - 1 && count > 1);
      const hingeX = handleOnLeft ? gx + gw : gx;
      const handleEdgeX = handleOnLeft ? gx : gx + gw;
      const midY = gy + gh / 2;

      let linesMarkup = '';
      if (mode === 'turn' || mode === 'tilt-turn') {
        // Solid blue triangle pointing to handle side (standard GOST turn)
        linesMarkup += `
          <polyline
            points="${hingeX},${gy + 4} ${handleEdgeX},${midY} ${hingeX},${gy + gh - 4}"
            fill="none"
            stroke="#1459A8"
            stroke-width="2"
            stroke-linejoin="round"
            opacity="0.88"
          />
        `;
      }
      if (mode === 'tilt-turn') {
        // Warm amber dashed bottom-hung tilt triangle
        linesMarkup += `
          <polyline
            points="${gx + 4},${gy + gh} ${gx + gw / 2},${gy + 4} ${gx + gw - 4},${gy + gh}"
            fill="none"
            stroke="#D97724"
            stroke-width="2"
            stroke-dasharray="5 4"
            stroke-linejoin="round"
            opacity="0.92"
          />
        `;
      }

      // Handle drawing for operable sashes
      let handleMarkup = '';
      if (mode !== 'fixed') {
        const hx = handleOnLeft ? x + 5.5 : x + w - 5.5;
        handleMarkup = `
          <rect x="${hx - 2.2}" y="${midY - 9}" width="4.4" height="18" rx="2" fill="#2A343E"/>
          <rect x="${hx - 1.2}" y="${midY - 1}" width="2.4" height="14" rx="1.2" fill="#5D6B78"/>
        `;
      }

      // Door lower sandwich panel in balcony block
      let doorPanelMarkup = '';
      if (isDoor) {
        const panelH = Math.round(gh * 0.3);
        const panelY = gy + gh - panelH;
        doorPanelMarkup = `
          <rect x="${gx}" y="${panelY}" width="${gw}" height="${panelH}" fill="${finish.frameFill}" stroke="${finish.frameStroke}" stroke-width="1.4"/>
          <line x1="${gx}" y1="${panelY}" x2="${gx + gw}" y2="${panelY}" stroke="${finish.frameStroke}" stroke-width="2"/>
        `;
      }

      const sashInnerFrame =
        mode !== 'fixed'
          ? `<rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${h - 5}" rx="2" fill="${finish.frameFill}" stroke="${finish.innerStroke}" stroke-width="1.4"/>`
          : '';

      const ariaName = `${isDoor ? 'Балконная дверь' : `Створка ${index + 1}`}: ${SASH_LABELS[mode]}. Нажмите, чтобы изменить открывание`;

      return `
        <g
          class="sash-hit"
          data-sash-index="${index}"
          role="button"
          tabindex="0"
          aria-label="${ariaName}"
        >
          <title>${ariaName}</title>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${finish.frameFill}" stroke="${finish.frameStroke}" stroke-width="1.4"/>
          ${sashInnerFrame}
          <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="1.5" fill="url(#daylightGlass)" stroke="${finish.innerStroke}" stroke-width="1.2"/>
          <path d="M${gx + 6} ${gy + gh * 0.34} L${gx + gw * 0.45} ${gy + 6} L${gx + gw * 0.68} ${gy + 6} L${gx + 6} ${gy + gh * 0.54} Z" fill="#FFFFFF" opacity="0.46"/>
          ${doorPanelMarkup}
          <rect class="sash-glass-overlay" x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="1.5" fill="#1459A8" fill-opacity="0"/>
          ${linesMarkup}
          ${handleMarkup}
          <rect class="sash-focus-ring" x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="3" fill="none" stroke="transparent" opacity="0"/>
        </g>
      `;
    };

    let panesMarkup = '';
    if (preset.isBalcony) {
      // Balcony block: left shorter window (60% width, 66% height) + right full-height door (40% width, 100% height)
      const winW = Math.round((drawW - frameT * 2) * 0.58);
      const doorW = Math.round(drawW - frameT * 2 - winW);
      const winH = Math.round((drawH - frameT * 2) * 0.65);
      const doorH = Math.round(drawH - frameT * 2);

      panesMarkup += `
        <rect x="${startX}" y="${startY}" width="${winW + frameT * 1.5}" height="${winH + frameT * 2}" rx="3" fill="${finish.frameFill}" stroke="${finish.frameStroke}" stroke-width="2"/>
        <rect x="${startX + winW + frameT}" y="${startY}" width="${doorW + frameT}" height="${doorH + frameT * 2}" rx="3" fill="${finish.frameFill}" stroke="${finish.frameStroke}" stroke-width="2"/>
      `;
      panesMarkup += buildPaneMarkup(0, startX + frameT, startY + frameT, winW, winH, false);
      panesMarkup += buildPaneMarkup(1, startX + winW + frameT, startY + frameT, doorW, doorH, true);
      // Window sill under left window
      panesMarkup += `
        <rect x="${startX - 8}" y="${startY + winH + frameT * 2}" width="${winW + frameT * 1.5 + 10}" height="9" rx="2" fill="${finish.sillFill}" stroke="${finish.frameStroke}" stroke-width="1.2"/>
      `;
    } else {
      const innerW = drawW - frameT * 2;
      const innerH = drawH - frameT * 2;
      const paneW = innerW / count;

      panesMarkup += `
        <rect x="${startX}" y="${startY}" width="${drawW}" height="${drawH}" rx="4" fill="${finish.frameFill}" stroke="${finish.frameStroke}" stroke-width="2.2"/>
      `;
      for (let i = 0; i < count; i += 1) {
        panesMarkup += buildPaneMarkup(
          i,
          startX + frameT + paneW * i,
          startY + frameT,
          paneW,
          innerH,
          false
        );
      }
      // Architectural window sill
      panesMarkup += `
        <rect x="${startX - 10}" y="${startY + drawH}" width="${drawW + 20}" height="10" rx="2.5" fill="${finish.sillFill}" stroke="${finish.frameStroke}" stroke-width="1.2"/>
      `;
    }

    // Architectural dimension lines
    const dimTopY = startY - 16;
    const dimRightX = startX + drawW + 22;

    const svgHtml = `
      <svg class="win-svg" viewBox="0 0 ${totalSvgW} ${totalSvgH}" role="img" aria-label="Схема конструкции: ${preset.label} ${cfgState.width} на ${cfgState.height} мм">
        <defs>
          <linearGradient id="daylightGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D9EEF9"/>
            <stop offset="55%" stop-color="#EEF7FC"/>
            <stop offset="100%" stop-color="#CFE7F6"/>
          </linearGradient>
        </defs>

        <!-- Ширина -->
        <g stroke="#6C7A88" stroke-width="1.2">
          <line x1="${startX}" y1="${dimTopY}" x2="${startX + drawW}" y2="${dimTopY}"/>
          <line x1="${startX}" y1="${dimTopY - 5}" x2="${startX}" y2="${dimTopY + 5}"/>
          <line x1="${startX + drawW}" y1="${dimTopY - 5}" x2="${startX + drawW}" y2="${dimTopY + 5}"/>
        </g>
        <text x="${startX + drawW / 2}" y="${dimTopY - 5}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#16202A">${cfgState.width} мм</text>

        <!-- Высота -->
        <g stroke="#6C7A88" stroke-width="1.2">
          <line x1="${dimRightX}" y1="${startY}" x2="${dimRightX}" y2="${startY + drawH}"/>
          <line x1="${dimRightX - 5}" y1="${startY}" x2="${dimRightX + 5}" y2="${startY}"/>
          <line x1="${dimRightX - 5}" y1="${startY + drawH}" x2="${dimRightX + 5}" y2="${startY + drawH}"/>
        </g>
        <text x="${dimRightX + 8}" y="${startY + drawH / 2 + 4}" text-anchor="start" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#16202A">${cfgState.height} мм</text>

        ${panesMarkup}
      </svg>
    `;

    svgContainer.innerHTML = svgHtml;

    svgContainer.querySelectorAll('.sash-hit').forEach((el) => {
      const idx = Number(el.getAttribute('data-sash-index'));
      el.addEventListener('click', () => cycleSashMode(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleSashMode(idx);
        }
      });
    });

    // Quick-toggle pills below SVG
    if (sashControls) {
      sashControls.innerHTML = cfgState.sashes
        .map((mode, idx) => {
          const title = preset.isBalcony
            ? idx === 0
              ? 'Окно'
              : 'Балконная дверь'
            : `Створка ${idx + 1}`;
          return `
            <button class="sash-pill" type="button" data-pill-sash="${idx}">
              <span>${title}</span>
              <span class="sash-pill__badge sash-pill__badge--${mode}">${SASH_LABELS[mode]}</span>
            </button>
          `;
        })
        .join('');

      sashControls.querySelectorAll('[data-pill-sash]').forEach((btn) => {
        btn.addEventListener('click', () => cycleSashMode(Number(btn.dataset.pillSash)));
      });
    }
  };

  const calculateAndRenderSummary = () => {
    const preset = WINDOW_PRESETS[cfgState.type];
    const profile = PROFILES[cfgState.profile];
    const finish = FINISHES[cfgState.finish];

    const areaSqm = (cfgState.width / 1000) * (cfgState.height / 1000);
    const effectiveArea = preset.isBalcony ? areaSqm * 0.84 : areaSqm;

    let price = effectiveArea * profile.rateSqm;
    cfgState.sashes.forEach((mode) => {
      price += SASH_COSTS[mode];
    });
    if (preset.isBalcony) price += 3200;

    price *= finish.multiplier;

    if (cfgState.energyGlass) price += 1900;
    if (cfgState.installTurnkey) price += preset.isBalcony ? 7900 : 6200;
    if (cfgState.mosquitoNet) price += 1500;

    const roundedTotal = Math.round(price / 100) * 100;
    const monthly = Math.round(roundedTotal / 6 / 50) * 50;

    cfgState.lastPrice = roundedTotal;

    const sashDesc = cfgState.sashes
      .map((mode, idx) => {
        const prefix = preset.isBalcony ? (idx === 0 ? 'Окно' : 'Дверь') : `Створка ${idx + 1}`;
        return `${prefix}: ${SASH_LABELS[mode]}`;
      })
      .join(', ');

    const extras = [];
    if (cfgState.energyGlass) extras.push('И-стекло');
    if (cfgState.installTurnkey) extras.push('монтаж под ключ');
    if (cfgState.mosquitoNet) extras.push('москитная сетка');

    cfgState.lastSummary = `${preset.label} ${cfgState.width}×${cfgState.height} мм · ${profile.name} (${finish.name}) · ${sashDesc}${extras.length ? ` · ${extras.join(', ')}` : ''} · Расчёт ~${formatRub(roundedTotal)}`;

    if (totalPriceEl) totalPriceEl.textContent = formatRub(roundedTotal);
    if (monthlyPriceEl) monthlyPriceEl.textContent = `${monthly.toLocaleString('ru-RU')} ₽ / мес.`;
    if (specLineEl) {
      specLineEl.textContent = `${preset.label} ${cfgState.width}×${cfgState.height} мм · ${profile.name} · ${finish.name} · ${sashDesc}`;
    }

    // Update live engineering bars
    const thermalVal = (profile.thermalBase + (cfgState.energyGlass ? 0.08 : 0)).toFixed(2);
    const thermalPct = Math.min(100, profile.thermalPct + (cfgState.energyGlass ? 6 : 0));
    const soundVal = profile.soundBase + (cfgState.energyGlass ? 1 : 0);

    if (specThermalVal) specThermalVal.textContent = `${thermalVal} м²·°С/Вт`;
    if (specThermalFill) specThermalFill.style.width = `${thermalPct}%`;
    if (specSoundVal) specSoundVal.textContent = `до ${soundVal} дБ`;
    if (specSoundFill) specSoundFill.style.width = `${profile.soundPct}%`;
    if (specLightVal) specLightVal.textContent = profile.lightLabel;
    if (specLightFill) specLightFill.style.width = `${profile.lightPct}%`;
  };

  const renderConfigurator = () => {
    renderWindowSvg();
    calculateAndRenderSummary();
  };

  const setWindowType = (typeKey) => {
    const preset = WINDOW_PRESETS[typeKey];
    if (!preset) return;
    cfgState.type = typeKey;
    cfgState.width = preset.defaultW;
    cfgState.height = preset.defaultH;
    cfgState.sashes = [...preset.sashes];

    if (widthInput) {
      widthInput.min = String(preset.minW);
      widthInput.max = String(preset.maxW);
      widthInput.value = String(preset.defaultW);
    }
    if (heightInput) {
      heightInput.min = String(preset.minH);
      heightInput.max = String(preset.maxH);
      heightInput.value = String(preset.defaultH);
    }
    if (widthOut) widthOut.textContent = `${preset.defaultW} мм`;
    if (heightOut) heightOut.textContent = `${preset.defaultH} мм`;

    document.querySelectorAll('[data-win-type]').forEach((btn) => {
      const active = btn.dataset.winType === typeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderConfigurator();
  };

  const setProfile = (profileKey) => {
    if (!PROFILES[profileKey]) return;
    cfgState.profile = profileKey;
    document.querySelectorAll('[data-profile]').forEach((btn) => {
      const active = btn.dataset.profile === profileKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });
    renderConfigurator();
  };

  document.querySelectorAll('[data-win-type]').forEach((btn) => {
    btn.addEventListener('click', () => setWindowType(btn.dataset.winType));
  });

  document.querySelectorAll('[data-profile]').forEach((btn) => {
    btn.addEventListener('click', () => setProfile(btn.dataset.profile));
  });

  document.querySelectorAll('[data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.finish;
      if (!FINISHES[key]) return;
      cfgState.finish = key;
      document.querySelectorAll('[data-finish]').forEach((item) => {
        const active = item.dataset.finish === key;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderConfigurator();
    });
  });

  if (widthInput) {
    widthInput.addEventListener('input', () => {
      cfgState.width = Number(widthInput.value);
      if (widthOut) widthOut.textContent = `${cfgState.width} мм`;
      renderConfigurator();
    });
  }

  if (heightInput) {
    heightInput.addEventListener('input', () => {
      cfgState.height = Number(heightInput.value);
      if (heightOut) heightOut.textContent = `${cfgState.height} мм`;
      renderConfigurator();
    });
  }

  if (optEnergy) {
    optEnergy.addEventListener('change', () => {
      cfgState.energyGlass = optEnergy.checked;
      renderConfigurator();
    });
  }

  if (optInstall) {
    optInstall.addEventListener('change', () => {
      cfgState.installTurnkey = optInstall.checked;
      renderConfigurator();
    });
  }

  if (optMosquito) {
    optMosquito.addEventListener('change', () => {
      cfgState.mosquitoNet = optMosquito.checked;
      renderConfigurator();
    });
  }

  // Service cards and Rehau cards -> jump straight to Configurator
  document.querySelectorAll('[data-service-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const presetKey = btn.dataset.servicePreset;
      if (presetKey) setWindowType(presetKey);
      const section = document.getElementById('configurator');
      if (section) section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });

  document.querySelectorAll('[data-pick-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const profileKey = btn.dataset.pickProfile;
      if (profileKey) setProfile(profileKey);
      const section = document.getElementById('configurator');
      if (section) section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });

  if (svgContainer) {
    setWindowType('two-sash');
  }

  /* ========================================================================
     4. Works Gallery Filter
     ======================================================================== */

  const workFilters = document.querySelectorAll('[data-work-filter]');
  const workCards = document.querySelectorAll('.work-card[data-work-cat]');

  workFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.workFilter;
      workFilters.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      workCards.forEach((card) => {
        card.hidden = category !== 'all' && card.dataset.workCat !== category;
      });
    });
  });

  /* ========================================================================
     5. Embedded 4-Step Quiz
     ======================================================================== */

  const quizForm = document.getElementById('quiz-form');
  const quizSteps = document.querySelectorAll('.quiz-step');
  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizStepTitle = document.getElementById('quiz-step-title');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizSummaryBox = document.getElementById('quiz-summary-box');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizNameInput = document.getElementById('quiz-name');
  const quizPhoneInput = document.getElementById('quiz-phone');

  const QUIZ_TITLES = {
    1: 'Тип объекта',
    2: 'Приоритет остекления',
    3: 'Комплектация и рассрочка',
    4: 'Куда отправить расчёт',
  };

  const quizAnswers = {
    object: 'Квартира',
    priority: 'Максимальное тепло зимой',
    extra: 'Монтаж под ключ с откосами',
    channel: 'Позвонить',
  };

  const showQuizStep = (stepNumber) => {
    quizSteps.forEach((panel) => {
      panel.hidden = Number(panel.dataset.step) !== stepNumber;
    });
    if (quizStepLabel) quizStepLabel.textContent = `Шаг ${stepNumber} из 4`;
    if (quizStepTitle) quizStepTitle.textContent = QUIZ_TITLES[stepNumber] || '';
    if (quizProgressFill) quizProgressFill.style.width = `${stepNumber * 25}%`;
    if (quizSummaryBox) {
      quizSummaryBox.textContent = `Выбрано: ${quizAnswers.object} · ${quizAnswers.priority} · ${quizAnswers.extra}`;
    }
  };

  document.querySelectorAll('[data-quiz-field]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const field = btn.dataset.quizField;
      const val = btn.dataset.quizVal;
      if (!field || !val) return;
      quizAnswers[field] = val;

      document.querySelectorAll(`[data-quiz-field="${field}"]`).forEach((sibling) => {
        const selected = sibling === btn;
        sibling.classList.toggle('is-selected', selected);
        sibling.setAttribute('aria-pressed', String(selected));
      });
    });
  });

  document.querySelectorAll('[data-quiz-channel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizAnswers.channel = btn.dataset.quizChannel || 'Позвонить';
      document.querySelectorAll('[data-quiz-channel]').forEach((sibling) => {
        const selected = sibling === btn;
        sibling.classList.toggle('is-selected', selected);
        sibling.setAttribute('aria-pressed', String(selected));
      });
    });
  });

  document.querySelectorAll('[data-quiz-next]').forEach((btn) => {
    btn.addEventListener('click', () => showQuizStep(Number(btn.dataset.quizNext)));
  });

  document.querySelectorAll('[data-quiz-prev]').forEach((btn) => {
    btn.addEventListener('click', () => showQuizStep(Number(btn.dataset.quizPrev)));
  });

  if (quizPhoneInput) {
    quizPhoneInput.addEventListener('input', () => {
      quizPhoneInput.value = formatPhoneInput(quizPhoneInput.value);
      quizPhoneInput.classList.remove('is-invalid');
    });
  }

  if (quizNameInput) {
    quizNameInput.addEventListener('input', () => quizNameInput.classList.remove('is-invalid'));
  }

  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quizNameInput || !quizPhoneInput || !quizFeedback) return;

      const name = quizNameInput.value.trim();
      const phone = quizPhoneInput.value.trim();

      if (name.length < 2) {
        quizNameInput.classList.add('is-invalid');
        quizNameInput.focus();
        quizFeedback.className = 'form-feedback is-error';
        quizFeedback.textContent = 'Укажите ваше имя, чтобы инженер знал, как к вам обратиться.';
        return;
      }

      if (!isPhoneValid(phone)) {
        quizPhoneInput.classList.add('is-invalid');
        quizPhoneInput.focus();
        quizFeedback.className = 'form-feedback is-error';
        quizFeedback.textContent = 'Проверьте номер телефона — нужно 10–11 цифр.';
        return;
      }

      quizFeedback.className = 'form-feedback is-success';
      quizFeedback.textContent = `Спасибо, ${name}! Заявка принята. Подготовим расчёт (${quizAnswers.object}, ${quizAnswers.priority}) и свяжемся через «${quizAnswers.channel}» по номеру ${phone}.`;
      quizForm.reset();
    });
  }

  /* ========================================================================
     6. Measurer Booking Modal
     ======================================================================== */

  const measurerModal = document.getElementById('measurer-modal');
  const measurerForm = document.getElementById('measurer-form');
  const modalContextBox = document.getElementById('modal-context-box');
  const modalContextText = document.getElementById('modal-context-text');
  const modalNameInput = document.getElementById('modal-name');
  const modalPhoneInput = document.getElementById('modal-phone');
  const modalTimeSelect = document.getElementById('modal-time');
  const modalFeedback = document.getElementById('modal-feedback');

  let modalChannel = 'Позвонить';
  let lastFocusedTrigger = null;

  const setModalChannel = (channelName) => {
    modalChannel = channelName || 'Позвонить';
    document.querySelectorAll('[data-modal-channel]').forEach((btn) => {
      const selected = btn.dataset.modalChannel === modalChannel;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
  };

  const openMeasurerModal = ({ context = '', channel = 'Позвонить', trigger = null } = {}) => {
    if (!measurerModal) return;
    lastFocusedTrigger = trigger || document.activeElement;
    setModalChannel(channel);

    if (modalContextBox && modalContextText) {
      if (context) {
        modalContextText.textContent = context;
        modalContextBox.hidden = false;
      } else {
        modalContextBox.hidden = true;
      }
    }

    if (modalFeedback) {
      modalFeedback.className = 'form-feedback';
      modalFeedback.textContent = '';
    }

    measurerModal.hidden = false;
    document.body.classList.add('modal-open');
    window.setTimeout(() => {
      if (modalNameInput) modalNameInput.focus();
    }, 30);
  };

  const closeMeasurerModal = () => {
    if (!measurerModal || measurerModal.hidden) return;
    measurerModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-modal="measurer"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openMeasurerModal({
        context: btn.dataset.context || '',
        channel: btn.dataset.channel || 'Позвонить',
        trigger: btn,
      });
    });
  });

  if (cfgBookBtn) {
    cfgBookBtn.addEventListener('click', () => {
      openMeasurerModal({
        context: cfgState.lastSummary,
        channel: 'Позвонить',
        trigger: cfgBookBtn,
      });
    });
  }

  document.querySelectorAll('[data-modal-channel]').forEach((btn) => {
    btn.addEventListener('click', () => setModalChannel(btn.dataset.modalChannel));
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeMeasurerModal);
  });

  if (measurerModal) {
    measurerModal.addEventListener('click', (e) => {
      if (e.target === measurerModal) closeMeasurerModal();
    });
  }

  if (modalPhoneInput) {
    modalPhoneInput.addEventListener('input', () => {
      modalPhoneInput.value = formatPhoneInput(modalPhoneInput.value);
      modalPhoneInput.classList.remove('is-invalid');
    });
  }

  if (modalNameInput) {
    modalNameInput.addEventListener('input', () => modalNameInput.classList.remove('is-invalid'));
  }

  if (measurerForm) {
    measurerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!modalNameInput || !modalPhoneInput || !modalFeedback) return;

      const name = modalNameInput.value.trim();
      const phone = modalPhoneInput.value.trim();
      const visitTime = modalTimeSelect ? modalTimeSelect.value : 'В удобное время';

      if (name.length < 2) {
        modalNameInput.classList.add('is-invalid');
        modalNameInput.focus();
        modalFeedback.className = 'form-feedback is-error';
        modalFeedback.textContent = 'Пожалуйста, введите ваше имя.';
        return;
      }

      if (!isPhoneValid(phone)) {
        modalPhoneInput.classList.add('is-invalid');
        modalPhoneInput.focus();
        modalFeedback.className = 'form-feedback is-error';
        modalFeedback.textContent = 'Введите корректный номер телефона (10–11 цифр).';
        return;
      }

      modalFeedback.className = 'form-feedback is-success';
      modalFeedback.textContent = `Замер подтверждён для ${name}! Инженер OKHA LUMEN свяжется через «${modalChannel}» (${phone}) и согласует визит: ${visitTime}.`;
      measurerForm.reset();
    });
  }

  /* ========================================================================
     7. Video Process Modal
     ======================================================================== */

  const videoModal = document.getElementById('video-modal');
  const videoTitle = document.getElementById('video-modal-title');
  const videoImg = document.getElementById('video-modal-img');
  const videoDesc = document.getElementById('video-modal-desc');
  const videoSteps = document.getElementById('video-modal-steps');
  const videoCta = document.getElementById('video-modal-cta');

  const VIDEO_DATA = {
    gost: {
      title: 'Монтаж по ГОСТ 30971-2012',
      img: './img/hero.png',
      desc: 'Показываем, почему тёплое окно не промерзает на откосах: три слоя монтажного шва защищают пену от влаги снаружи и пара из комнаты.',
      steps: [
        'Подготовка и обеспыливание проёма, установка рамы по лазерному уровню.',
        'Наружная лента ПСУЛ для защиты шва от осадков и ультрафиолета.',
        'Внутренняя пароизоляция и точная регулировка прижима фурнитуры.',
      ],
    },
    balcony: {
      title: 'Тёплое остекление лоджии в панельном доме',
      img: './img/balcony.jpg',
      desc: 'Разбираем этапы превращения открытой лоджии в тихую тёплую зону без конденсата на стёклах.',
      steps: [
        'Проверка прочности плиты и выравнивание основания под раму.',
        'Установка 5-камерного профиля Rehau Grazio с доборными профилями под утепление.',
        'Герметизация козырька, отливов и аккуратная внутренняя отделка.',
      ],
    },
    facade: {
      title: 'Панорамное остекление и ламинация для дома',
      img: './img/facade.jpg',
      desc: 'Рассказываем, как подбираем усиленное армирование и мультифункциональные стеклопакеты для коттеджей.',
      steps: [
        'Расчёт ветровой нагрузки и подбор замкнутого стального армирования.',
        'Заводская ламинация профиля в антрацит или золотой дуб с защитой от выгорания.',
        'Тёплый подставочный профиль для защиты зоны пола от промерзания.',
      ],
    },
  };

  let lastVideoTrigger = null;

  const closeVideoModal = () => {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
      lastVideoTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = VIDEO_DATA[btn.dataset.openVideo];
      if (!info || !videoModal) return;
      lastVideoTrigger = btn;
      if (videoTitle) videoTitle.textContent = info.title;
      if (videoImg) videoImg.src = info.img;
      if (videoDesc) videoDesc.textContent = info.desc;
      if (videoSteps) {
        videoSteps.innerHTML = info.steps.map((step) => `<li>${step}</li>`).join('');
      }
      videoModal.hidden = false;
      document.body.classList.add('modal-open');
    });
  });

  document.querySelectorAll('[data-close-video]').forEach((btn) => {
    btn.addEventListener('click', closeVideoModal);
  });

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  if (videoCta) {
    videoCta.addEventListener('click', () => {
      const title = videoTitle ? videoTitle.textContent : 'Видео с монтажа';
      closeVideoModal();
      openMeasurerModal({
        context: `Интересует технология: ${title}`,
        channel: 'Позвонить',
      });
    });
  }

  /* ========================================================================
     Global Escape Handler
     ======================================================================== */

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMeasurerModal();
      closeVideoModal();
      closeMobileDrawer();
    }
  });
})();
