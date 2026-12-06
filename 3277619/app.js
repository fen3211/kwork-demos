(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* =========================================================================
     PROJECT STATE & SPECIFICATION MODEL (KWORK #3277619)
     ========================================================================= */
  const STATE = {
    viewMode: 'render', // 'render' | 'frame' | 'blueprint'
    cutaway: false,
    cutawayProgress: 0,
    timeOfDay: 0.64, // 0 = daylight, 0.5 = sunset, 1 = evening coffee glow
    ral: {
      code: 'RAL 7024',
      name: 'Графит',
      hex: '#383E42',
      trim: '#2A2F33'
    },
    pirThickness: 80, // 80 | 100
    roofSlope: 2.5, // 1.5 | 2.5 | 3.0 (%)
    addons: {
      engineering: true,
      interior: false,
      assembly: true
    },
    activeCadTab: 'plan',
    activeZone: 'cafe'
  };

  const BOM_BASE = [
    {
      id: 'frame',
      category: 'Металлокаркас',
      name: 'Труба профильная 80×80×3 мм (стойки, пояс) + прогоны 80×40×3 мм, грунт-эмаль',
      unit: 'кг',
      qty: 985,
      unitPrice: 168,
      weightKg: 985
    },
    {
      id: 'wall-pir',
      category: 'Стены и перегородка',
      name: 'Сэндвич-панели PIR 80 мм (горизонтальный монтаж, замок Z-Lock)',
      unit: 'м²',
      qty: 80.5,
      unitPrice: 3850,
      weightKg: 1050
    },
    {
      id: 'roof-pir',
      category: 'Односкатная кровля',
      name: 'Кровельные сэндвич-панели PIR 100 мм, уклон 2,5%',
      unit: 'м²',
      qty: 34.5,
      unitPrice: 4420,
      weightKg: 520
    },
    {
      id: 'storefront',
      category: 'Витринное остекление',
      name: 'Панорамная витрина 4000×2300 мм (тёплый алюминий, дверь 900 мм, 2-кам. стеклопакет)',
      unit: 'м²',
      qty: 9.2,
      unitPrice: 24500,
      weightKg: 410
    },
    {
      id: 'gate',
      category: 'Ворота и двери',
      name: 'Секционные утеплённые ворота 2000×2000 мм + техническая дверь 900×2100 мм',
      unit: 'компл.',
      qty: 1,
      unitPrice: 118000,
      weightKg: 215
    },
    {
      id: 'trim',
      category: 'Доборные элементы',
      name: 'Фасонные планки (углы, парапет, отливы, нащельники) в цвет RAL + крепёж',
      unit: 'п.м.',
      qty: 68,
      unitPrice: 790,
      weightKg: 135
    },
    {
      id: 'gutter',
      category: 'Водосточная система',
      name: 'Наружный водосток (желоб 5200 мм, воронка, труба Ø100, кронштейны)',
      unit: 'компл.',
      qty: 1,
      unitPrice: 24800,
      weightKg: 45
    },
    {
      id: 'floor',
      category: 'Основание и полы',
      name: 'Утеплённое перекрытие 100 мм, ЦСП 20 мм, керамогранит (10 м²) + промпол (20 м²)',
      unit: 'м²',
      qty: 30.0,
      unitPrice: 5400,
      weightKg: 1260
    }
  ];

  const ADDONS_META = {
    engineering: {
      category: 'Инженерия',
      name: 'Электрощит 15 кВт, трековый свет кофейни, LED склада, приточно-вытяжная вентиляция',
      unit: 'компл.',
      qty: 1,
      cost: 145000,
      weightKg: 95
    },
    interior: {
      category: 'Оснащение интерьера',
      name: 'Барная стойка с дубовой столешницей + 3 грузовых стеллажа склада',
      unit: 'компл.',
      qty: 1,
      cost: 185000,
      weightKg: 280
    },
    assembly: {
      category: 'Монтаж',
      name: 'Заводская префабрикация, доставка модулей и монтаж на участке под ключ',
      unit: 'компл.',
      qty: 1,
      cost: 210000,
      weightKg: 0
    }
  };

  function formatRub(num) {
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function formatNum(num) {
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* =========================================================================
     BOM & LIVE ESTIMATE ENGINE
     ========================================================================= */
  function computeBomItems() {
    const pirFactor = STATE.pirThickness === 100 ? 1.14 : 1.0;
    const slopeDropMm = Math.round(6000 * (STATE.roofSlope / 100));
    const items = BOM_BASE.map((item) => {
      let name = item.name;
      let unitPrice = item.unitPrice;
      let weightKg = item.weightKg;

      if (item.id === 'wall-pir') {
        name =
          'Сэндвич-панели PIR ' +
          STATE.pirThickness +
          ' мм (горизонтальный монтаж, ' +
          STATE.ral.code +
          ')';
        unitPrice = Math.round(item.unitPrice * pirFactor);
        weightKg = Math.round(item.weightKg * (STATE.pirThickness === 100 ? 1.15 : 1));
      } else if (item.id === 'roof-pir') {
        name =
          'Кровельные сэндвич-панели PIR 100 мм, уклон ' +
          STATE.roofSlope.toFixed(1).replace('.', ',') +
          '% (перепад ' +
          slopeDropMm +
          ' мм)';
      } else if (item.id === 'trim') {
        name =
          'Фасонные планки (углы, парапет, отливы, обрамления) в цвет ' +
          STATE.ral.code +
          ' + крепёж';
      }

      return {
        id: item.id,
        category: item.category,
        name: name,
        qtyText:
          (Number.isInteger(item.qty) ? item.qty : item.qty.toFixed(1).replace('.', ',')) +
          ' ' +
          item.unit,
        cost: Math.round(item.qty * unitPrice),
        weightKg: weightKg
      };
    });

    Object.keys(ADDONS_META).forEach((key) => {
      if (STATE.addons[key]) {
        const a = ADDONS_META[key];
        items.push({
          id: 'addon-' + key,
          category: a.category,
          name: a.name,
          qtyText: a.qty + ' ' + a.unit,
          cost: a.cost,
          weightKg: a.weightKg
        });
      }
    });

    return items;
  }

  function renderBom() {
    const container = document.getElementById('bom-rows');
    if (!container) return;

    const items = computeBomItems();
    const totalCost = items.reduce((sum, it) => sum + it.cost, 0);
    const totalWeight = items.reduce((sum, it) => sum + it.weightKg, 0);

    const headerRow =
      '<div class="bom-row is-header" role="row">' +
      '<span role="columnheader">Позиция</span>' +
      '<span role="columnheader" style="text-align:right">Объём</span>' +
      '<span role="columnheader" style="text-align:right">Стоимость</span>' +
      '</div>';

    const rowsHtml = items
      .map(
        (it) =>
          '<div class="bom-row" role="row">' +
          '<div role="cell">' +
          '<span class="bom-item-cat">' +
          it.category +
          '</span>' +
          '<span class="bom-item-name">' +
          it.name +
          '</span>' +
          '</div>' +
          '<span class="bom-qty" role="cell">' +
          it.qtyText +
          '</span>' +
          '<span class="bom-cost" role="cell">' +
          formatRub(it.cost) +
          '</span>' +
          '</div>'
      )
      .join('');

    container.innerHTML = headerRow + rowsHtml;

    const totalEl = document.getElementById('estimate-total');
    const perSqmEl = document.getElementById('estimate-per-sqm');
    const weightEl = document.getElementById('estimate-weight');
    const leadEl = document.getElementById('estimate-leadtime');

    if (totalEl) totalEl.textContent = formatRub(totalCost);
    if (perSqmEl) perSqmEl.textContent = formatRub(totalCost / 30) + ' / м² (30,0 м²)';
    if (weightEl) weightEl.textContent = formatNum(totalWeight) + ' кг';
    if (leadEl) {
      const days = 16 + (STATE.addons.interior ? 5 : 0) + (STATE.addons.assembly ? 4 : 0);
      leadEl.textContent = days + '–' + (days + 4) + ' дней';
    }

    const ralDot = document.getElementById('bom-ral-dot');
    const ralText = document.getElementById('bom-ral-text');
    const heroRalInline = document.getElementById('hero-ral-inline');
    const heroPirSpec = document.getElementById('hero-pir-spec');
    const heroSlopeSpec = document.getElementById('hero-slope-spec');
    const cfgPirLabel = document.getElementById('cfg-pir-label');
    const cfgSlopeLabel = document.getElementById('cfg-slope-label');

    if (ralDot) ralDot.style.background = STATE.ral.hex;
    if (ralText) ralText.textContent = STATE.ral.code + ' · ' + STATE.ral.name;
    if (heroRalInline) heroRalInline.textContent = STATE.ral.code;
    if (heroPirSpec) heroPirSpec.textContent = 'PIR ' + STATE.pirThickness + ' · 80×80';
    if (heroSlopeSpec) heroSlopeSpec.textContent = STATE.roofSlope.toFixed(1).replace('.', ',') + '%';
    if (cfgPirLabel) cfgPirLabel.textContent = STATE.pirThickness + ' мм';
    if (cfgSlopeLabel) {
      const dropMm = Math.round(6000 * (STATE.roofSlope / 100));
      cfgSlopeLabel.textContent =
        STATE.roofSlope.toFixed(1).replace('.', ',') + '% (' + dropMm + ' мм)';
    }
  }

  /* =========================================================================
     2D SVG CAD SYNCHRONIZATION (RAL COLOR, ROOF SLOPE, ZONES, TABS)
     ========================================================================= */
  function syncCadSvg() {
    const frontWall = document.getElementById('svg-front-wall');
    const trimTop = document.getElementById('svg-front-trim-top');
    const trimL = document.getElementById('svg-front-trim-l');
    const trimR = document.getElementById('svg-front-trim-r');
    const ralTextSvg = document.getElementById('svg-front-ral-text');

    if (frontWall) frontWall.setAttribute('fill', STATE.ral.hex);
    if (trimTop) trimTop.setAttribute('fill', STATE.ral.trim);
    if (trimL) trimL.setAttribute('fill', STATE.ral.trim);
    if (trimR) trimR.setAttribute('fill', STATE.ral.trim);
    if (ralTextSvg) ralTextSvg.textContent = STATE.ral.code;

    // Update side section slope geometry
    const dropMm = Math.round(6000 * (STATE.roofSlope / 100));
    const rearHeightMm = 3450 - dropMm;
    // Scale in SVG: 3450 mm = 304 px -> 1 mm = 0.0881 px
    const dropPx = Math.round(dropMm * 0.0881);
    const rearY = 146 + dropPx;

    const sideWall = document.getElementById('svg-side-wall');
    const sideRoof = document.getElementById('svg-side-roof');
    const slopeLabel = document.getElementById('svg-slope-label');
    const rearDimLine = document.getElementById('svg-rear-dim-line');
    const rearDimExt = document.getElementById('svg-rear-dim-ext');
    const rearHeightText = document.getElementById('svg-rear-height-text');

    if (sideWall) {
      sideWall.setAttribute('fill', STATE.ral.hex);
      sideWall.setAttribute('points', '170,146 650,' + rearY + ' 650,450 170,450');
    }
    if (sideRoof) {
      sideRoof.setAttribute('fill', STATE.ral.trim);
      sideRoof.setAttribute(
        'points',
        '164,136 664,' + (rearY - 9) + ' 664,' + (rearY + 2) + ' 164,148'
      );
    }
    if (slopeLabel) {
      slopeLabel.textContent =
        'УКЛОН КРОВЛИ ' +
        STATE.roofSlope.toFixed(1).replace('.', ',') +
        '% (ПЕРЕПАД ' +
        dropMm +
        ' ММ)';
    }
    if (rearDimLine) rearDimLine.setAttribute('y1', String(rearY));
    if (rearDimExt) {
      rearDimExt.setAttribute('y1', String(rearY));
      rearDimExt.setAttribute('y2', String(rearY));
    }
    if (rearHeightText) rearHeightText.textContent = String(rearHeightMm);
  }

  function initCadInteractions() {
    const tabs = document.querySelectorAll('[data-cad-tab]');
    const panels = {
      plan: document.getElementById('panel-plan'),
      front: document.getElementById('panel-front'),
      section: document.getElementById('panel-section')
    };
    const titles = {
      plan: 'ЛИСТ АР-01 · ПЛАН МОДУЛЬНОГО ПАВИЛЬОНА НА ОТМ. 0.000',
      front: 'ЛИСТ АР-02 · ГЛАВНЫЙ ФАСАД (ОСИ А–Б · ВИТРИНА 4000×2300)',
      section: 'ЛИСТ АР-03 · БОКОВОЙ ФАСАД И РАЗРЕЗ (УКЛОН КРОВЛИ + ВОРОТА)'
    };
    const sheetTitle = document.getElementById('cad-sheet-title');

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-cad-tab');
        STATE.activeCadTab = key;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === btn)));
        Object.keys(panels).forEach((k) => {
          if (panels[k]) panels[k].hidden = k !== key;
        });
        if (sheetTitle && titles[key]) sheetTitle.textContent = titles[key];
      });
    });

    // Zone highlight click sync between SVG and sidebar cards
    const zoneHits = document.querySelectorAll('[data-zone]');
    const zoneCards = document.querySelectorAll('[data-zone-card]');

    function selectZone(zone) {
      STATE.activeZone = zone;
      zoneHits.forEach((el) => {
        el.classList.toggle('is-selected', el.getAttribute('data-zone') === zone);
      });
      zoneCards.forEach((card) => {
        card.classList.toggle('is-active', card.getAttribute('data-zone-card') === zone);
      });
    }

    zoneHits.forEach((el) => {
      el.addEventListener('click', () => selectZone(el.getAttribute('data-zone')));
    });
    zoneCards.forEach((card) => {
      card.addEventListener('click', () => selectZone(card.getAttribute('data-zone-card')));
    });
  }

  /* =========================================================================
     PROCEDURAL THREE.JS 3D ARCHITECTURAL ENGINE (PAVILION 5000x6000x3450 MM)
     ========================================================================= */
  let sceneController = null;

  function createPirBumpTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle horizontal micro-ribbing across PIR sandwich panel
    for (let y = 0; y < 512; y += 8) {
      const grad = ctx.createLinearGradient(0, y, 0, y + 8);
      grad.addColorStop(0, '#727272');
      grad.addColorStop(0.5, '#969696');
      grad.addColorStop(1, '#727272');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 512, 8);
    }

    // Distinct horizontal Z-lock panel seam lines (every 128px = ~1000 mm module)
    for (let sy = 0; sy < 512; sy += 128) {
      ctx.fillStyle = '#282828';
      ctx.fillRect(0, sy, 512, 4);
      ctx.fillStyle = '#a8a8a8';
      ctx.fillRect(0, sy + 4, 512, 2);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1.35);
    return tex;
  }

  function createConcreteTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#242931';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 4500; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 30 + Math.floor(Math.random() * 24);
      ctx.fillStyle = 'rgb(' + v + ',' + (v + 3) + ',' + (v + 7) + ')';
      ctx.fillRect(x, y, 2, 2);
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let g = 0; g <= 512; g += 128) {
      ctx.beginPath();
      ctx.moveTo(g, 0);
      ctx.lineTo(g, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, g);
      ctx.lineTo(512, g);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createSignTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 160;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#151920';
    ctx.fillRect(0, 0, 1024, 160);

    ctx.strokeStyle = '#d99252';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 1008, 144);

    ctx.fillStyle = '#fff2df';
    ctx.font = '600 56px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('КОФЕ · МОДУЛЬ 30', 512, 82);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createTileTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8bfb2';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#9e9487';
    ctx.lineWidth = 3;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1.5);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function initThreeStage() {
    const shell = document.getElementById('stage-shell');
    const viewport = document.getElementById('stage-viewport');
    const canvas = document.getElementById('three-canvas');
    if (!shell || !viewport || !canvas) return null;

    if (typeof window.THREE === 'undefined') {
      shell.classList.add('is-fallback');
      return null;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      shell.classList.add('is-fallback');
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#131922');
    scene.fog = new THREE.FogExp2('#131922', 0.022);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);

    /* ---- LIGHTING RIG ---- */
    const hemiLight = new THREE.HemisphereLight(0xe4f0ff, 0x3b414d, 0.92);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe6c7, 2.55);
    sunLight.position.set(8, 10, 9);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 36;
    sunLight.shadow.camera.left = -8;
    sunLight.shadow.camera.right = 8;
    sunLight.shadow.camera.top = 8;
    sunLight.shadow.camera.bottom = -8;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x9ac6f2, 1.05);
    rimLight.position.set(-9, 7, -8);
    scene.add(rimLight);

    // Architectural studio fill on right-front facade so RAL 7024 PIR ribs & 2000x2000 gate read clearly
    const fillLight = new THREE.DirectionalLight(0xcfe0f5, 0.85);
    fillLight.position.set(10, 4.5, 4);
    scene.add(fillLight);

    // Interior Cafe Warm Coffee Glow Lights
    const cafeLightA = new THREE.PointLight(0xffa95c, 2.2, 7.5, 1.4);
    cafeLightA.position.set(-1.1, 2.45, 2.05);
    scene.add(cafeLightA);

    const cafeLightB = new THREE.PointLight(0xffb56e, 2.2, 7.5, 1.4);
    cafeLightB.position.set(0.95, 2.45, 2.05);
    scene.add(cafeLightB);

    // Exterior warm spill onto front apron
    const frontSpillLight = new THREE.PointLight(0xff9e4a, 1.4, 6.5, 1.5);
    frontSpillLight.position.set(0, 2.15, 3.65);
    scene.add(frontSpillLight);

    // Warehouse cool utility light
    const warehouseLight = new THREE.PointLight(0xd8ecff, 1.2, 8.5, 1.5);
    warehouseLight.position.set(0, 2.65, -1.0);
    scene.add(warehouseLight);

    // Gate exterior bulkhead light
    const gateLight = new THREE.PointLight(0xffe0b2, 0.9, 5.0, 1.6);
    gateLight.position.set(2.9, 2.35, -1.0);
    scene.add(gateLight);

    /* ---- MATERIALS ---- */
    const pirBump = createPirBumpTexture();
    const concreteTex = createConcreteTexture();
    const signTex = createSignTexture();
    const tileTex = createTileTexture();

    const matWall = new THREE.MeshStandardMaterial({
      color: new THREE.Color(STATE.ral.hex),
      roughness: 0.44,
      metalness: 0.28,
      bumpMap: pirBump,
      bumpScale: 0.018
    });

    const matTrim = new THREE.MeshStandardMaterial({
      color: new THREE.Color(STATE.ral.trim),
      roughness: 0.36,
      metalness: 0.45
    });

    const matRoof = new THREE.MeshStandardMaterial({
      color: new THREE.Color(STATE.ral.trim),
      roughness: 0.42,
      metalness: 0.35,
      bumpMap: pirBump,
      bumpScale: 0.012
    });

    const matFrameRender = new THREE.MeshStandardMaterial({
      color: 0x454d58,
      roughness: 0.4,
      metalness: 0.75
    });

    const matFrameHighlight = new THREE.MeshStandardMaterial({
      color: 0xe3964d,
      roughness: 0.32,
      metalness: 0.65,
      emissive: 0x3b1f09,
      emissiveIntensity: 0.45
    });

    const matMullion = new THREE.MeshStandardMaterial({
      color: 0x1b1f25,
      roughness: 0.3,
      metalness: 0.6
    });

    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x9ec5e6,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.62,
      transparent: true,
      opacity: 0.44,
      reflectivity: 0.85
    });

    const matGate = new THREE.MeshStandardMaterial({
      color: 0x3f4752,
      roughness: 0.42,
      metalness: 0.38,
      bumpMap: pirBump,
      bumpScale: 0.025
    });

    const matSign = new THREE.MeshStandardMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: new THREE.Color(0xffb469),
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.2
    });

    const matBlueprintFill = new THREE.MeshBasicMaterial({
      color: 0x0e2442,
      transparent: true,
      opacity: 0.76,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1
    });

    const matGhostWall = new THREE.MeshStandardMaterial({
      color: 0x9ec5e6,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
      roughness: 0.5
    });

    const matWood = new THREE.MeshStandardMaterial({
      color: 0x9e6a3c,
      roughness: 0.55,
      metalness: 0.05
    });

    const matDarkCounter = new THREE.MeshStandardMaterial({
      color: 0x202328,
      roughness: 0.6,
      metalness: 0.15
    });

    const matChrome = new THREE.MeshStandardMaterial({
      color: 0xd9dde2,
      roughness: 0.2,
      metalness: 0.88
    });

    const matPendantBulb = new THREE.MeshStandardMaterial({
      color: 0xfff0d4,
      emissive: 0xffa74f,
      emissiveIntensity: 2.2,
      roughness: 0.2
    });

    const matRackSteel = new THREE.MeshStandardMaterial({
      color: 0x728091,
      roughness: 0.45,
      metalness: 0.7
    });

    const matBoxKraft = new THREE.MeshStandardMaterial({
      color: 0xa98258,
      roughness: 0.85,
      metalness: 0.02
    });

    const matBoxDark = new THREE.MeshStandardMaterial({
      color: 0x5c4636,
      roughness: 0.8,
      metalness: 0.04
    });

    const matFreezer = new THREE.MeshStandardMaterial({
      color: 0xd5dce3,
      roughness: 0.32,
      metalness: 0.35
    });

    /* ---- SCENE GROUPS ---- */
    const root = new THREE.Group();
    scene.add(root);

    const groundGroup = new THREE.Group();
    const frameGroup = new THREE.Group();
    const claddingGroup = new THREE.Group();
    const trimGroup = new THREE.Group();
    const storefrontGroup = new THREE.Group();
    const gateGroup = new THREE.Group();
    const interiorGroup = new THREE.Group();
    const roofGroup = new THREE.Group();
    const blueprintLinesGroup = new THREE.Group();

    root.add(
      groundGroup,
      frameGroup,
      claddingGroup,
      trimGroup,
      storefrontGroup,
      gateGroup,
      interiorGroup,
      roofGroup,
      blueprintLinesGroup
    );

    const allPbrMeshes = [];
    const wallMeshes = [];
    const frameMeshes = [];
    const roofMeshes = [];

    function registerMesh(mesh, group, opts) {
      const o = opts || {};
      mesh.castShadow = o.castShadow !== false;
      mesh.receiveShadow = o.receiveShadow !== false;
      mesh.userData.origMat = mesh.material;
      mesh.userData.role = o.role || 'generic';
      group.add(mesh);
      allPbrMeshes.push(mesh);
      if (o.role === 'wall') wallMeshes.push(mesh);
      if (o.role === 'frame') frameMeshes.push(mesh);
      if (o.role === 'roof') roofMeshes.push(mesh);
      return mesh;
    }

    function addBox(w, h, d, x, y, z, mat, group, opts) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      return registerMesh(mesh, group, opts);
    }

    /* ---- 1. SITE PLINTH, CONCRETE PAD & ARCHITECTURAL GRID ---- */
    const groundPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: 0x10141a, roughness: 0.92, metalness: 0.04 })
    );
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.position.y = -0.17;
    groundPlane.receiveShadow = true;
    groundGroup.add(groundPlane);

    const sitePad = new THREE.Mesh(
      new THREE.BoxGeometry(7.8, 0.16, 8.8),
      new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.85, metalness: 0.08 })
    );
    sitePad.position.set(0, -0.085, 0.25);
    sitePad.receiveShadow = true;
    sitePad.castShadow = true;
    groundGroup.add(sitePad);

    // Timber cafe entrance deck apron in front of the 4000mm storefront
    const deckApron = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.04, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x614630, roughness: 0.78, metalness: 0.05 })
    );
    deckApron.position.set(0, 0.015, 3.65);
    deckApron.receiveShadow = true;
    groundGroup.add(deckApron);

    // Subtle architectural grid helper for blueprint & frame modes
    const blueprintGrid = new THREE.GridHelper(22, 22, 0x3f88c5, 0x1b3a5c);
    blueprintGrid.position.y = -0.155;
    blueprintGrid.visible = false;
    scene.add(blueprintGrid);

    /* ---- 2. PAVILION DIMENSIONS & SLOPE HELPER ---- */
    const W = 5.0;
    const D = 6.0;
    const H_FRONT = 3.45;
    const WALL_T = 0.08; // 80 mm PIR panel
    const TUBE = 0.08; // 80x80 mm steel tube

    function getSlopeDrop() {
      return D * (STATE.roofSlope / 100);
    }

    function roofTopAtZ(z) {
      const drop = getSlopeDrop();
      return H_FRONT - ((3.0 - z) / D) * drop;
    }

    /* ---- 3. STRUCTURAL STEEL FRAME 80x80 MM ---- */
    // Bottom perimeter ring 80x80
    addBox(W - 0.04, TUBE, TUBE, 0, 0.04, 2.96, matFrameRender, frameGroup, { role: 'frame' });
    addBox(W - 0.04, TUBE, TUBE, 0, 0.04, -2.96, matFrameRender, frameGroup, { role: 'frame' });
    addBox(TUBE, TUBE, D - 0.16, -2.46, 0.04, 0, matFrameRender, frameGroup, { role: 'frame' });
    addBox(TUBE, TUBE, D - 0.16, 2.46, 0.04, 0, matFrameRender, frameGroup, { role: 'frame' });
    // Partition bottom beam
    addBox(W - 0.16, TUBE, TUBE, 0, 0.04, 1.0, matFrameRender, frameGroup, { role: 'frame' });

    // Floor intermediate joists (every 1.0 m)
    for (let jz = -2.0; jz <= 2.0; jz += 1.0) {
      if (Math.abs(jz - 1.0) < 0.05) continue;
      addBox(W - 0.16, 0.08, 0.04, 0, 0.04, jz, matFrameRender, frameGroup, { role: 'frame' });
    }

    // Vertical columns 80x80 mm (exact structural grid matching CAD plan)
    const columnCoords = [
      [-2.46, 2.96],
      [-2.04, 2.96], // Storefront left jamb
      [2.04, 2.96], // Storefront right jamb
      [2.46, 2.96],
      [-2.46, 1.0], // Partition left
      [2.46, 1.0], // Partition right
      [-2.46, -1.0], // Left mid
      [2.46, 0.04], // Gate front jamb
      [2.46, -2.04], // Gate rear jamb
      [-2.46, -2.96],
      [0.0, -2.96], // Rear center
      [2.46, -2.96]
    ];

    const columnMeshes = [];
    columnCoords.forEach(([cx, cz]) => {
      const h = roofTopAtZ(cz) - 0.14;
      const m = addBox(TUBE, h, TUBE, cx, h / 2 + 0.04, cz, matFrameRender, frameGroup, {
        role: 'frame'
      });
      m.userData.cz = cz;
      columnMeshes.push(m);
    });

    // Opening lintel headers (80x80)
    // Storefront 4000x2300 header
    addBox(4.16, TUBE, TUBE, 0, 2.34, 2.96, matFrameRender, frameGroup, { role: 'frame' });
    // Warehouse gate 2000x2000 header
    addBox(TUBE, TUBE, 2.16, 2.46, 2.04, -1.0, matFrameRender, frameGroup, { role: 'frame' });
    // Partition lintel & door post
    addBox(W - 0.16, TUBE, TUBE, 0, 2.95, 1.0, matFrameRender, frameGroup, { role: 'frame' });
    addBox(TUBE, 2.9, TUBE, 1.06, 1.49, 1.0, matFrameRender, frameGroup, { role: 'frame' });
    addBox(TUBE, 2.9, TUBE, 2.04, 1.49, 1.0, matFrameRender, frameGroup, { role: 'frame' });

    // Diagonal wind bracing on solid bays (visible in Каркас 80x80 mode)
    function addBrace(x1, y1, z1, x2, y2, z2) {
      const p1 = new THREE.Vector3(x1, y1, z1);
      const p2 = new THREE.Vector3(x2, y2, z2);
      const len = p1.distanceTo(p2);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, len, 0.04), matFrameRender);
      m.position.copy(p1).add(p2).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        p2.clone().sub(p1).normalize()
      );
      return registerMesh(m, frameGroup, { role: 'frame' });
    }
    addBrace(-2.46, 0.12, -2.92, -2.46, 3.15, -1.04);
    addBrace(-2.46, 0.12, 1.04, -2.46, 3.25, 2.92);
    addBrace(-2.42, 0.12, -2.96, -0.04, 3.15, -2.96);

    // Top sloped perimeter beams & roof purlins (inside roofPivot so slope adjusts live)
    const roofSlopePivot = new THREE.Group();
    roofSlopePivot.position.set(0, H_FRONT, 3.0);
    roofGroup.add(roofSlopePivot);

    // Sloped perimeter top beams (80x80) inside roofSlopePivot (local Z goes 0..-6)
    addBox(W - 0.04, TUBE, TUBE, 0, -0.12, -0.04, matFrameRender, roofSlopePivot, {
      role: 'frame'
    });
    addBox(W - 0.04, TUBE, TUBE, 0, -0.12, -5.96, matFrameRender, roofSlopePivot, {
      role: 'frame'
    });
    addBox(TUBE, TUBE, D - 0.16, -2.46, -0.12, -3.0, matFrameRender, roofSlopePivot, {
      role: 'frame'
    });
    addBox(TUBE, TUBE, D - 0.16, 2.46, -0.12, -3.0, matFrameRender, roofSlopePivot, {
      role: 'frame'
    });

    // Roof purlins 80x40 mm every 1.0 m across the 6000 mm depth
    for (let pz = -1.0; pz >= -5.0; pz -= 1.0) {
      addBox(W - 0.16, 0.08, 0.04, 0, -0.12, pz, matFrameRender, roofSlopePivot, {
        role: 'frame'
      });
    }

    // Roof PIR 100mm sandwich deck (slightly overhanging rear for gutter)
    addBox(5.16, 0.10, 6.26, 0, -0.02, -3.08, matRoof, roofSlopePivot, { role: 'roof' });

    // Parapet / eave fascia trim around roof perimeter
    addBox(5.22, 0.16, 0.05, 0, -0.04, 0.05, matTrim, roofSlopePivot, { role: 'roof' });
    addBox(0.05, 0.16, 6.22, -2.58, -0.04, -3.03, matTrim, roofSlopePivot, { role: 'roof' });
    addBox(0.05, 0.16, 6.22, 2.58, -0.04, -3.03, matTrim, roofSlopePivot, { role: 'roof' });

    // External Rear Gutter (5200 mm) attached to roof eave
    const gutterGeo = new THREE.CylinderGeometry(0.065, 0.065, 5.22, 16, 1, false, 0, Math.PI);
    const gutterMesh = new THREE.Mesh(gutterGeo, matTrim);
    gutterMesh.rotation.z = Math.PI / 2;
    gutterMesh.rotation.x = Math.PI;
    gutterMesh.position.set(0, -0.09, -6.22);
    registerMesh(gutterMesh, roofSlopePivot, { role: 'roof' });

    // Roof utility HVAC condenser unit on warehouse rear zone
    addBox(0.82, 0.56, 0.34, -1.65, 0.31, -4.6, matRackSteel, roofSlopePivot, { role: 'roof' });
    const fanDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.03, 18),
      matMullion
    );
    fanDisk.rotation.x = Math.PI / 2;
    fanDisk.position.set(-1.65, 0.32, -4.42);
    registerMesh(fanDisk, roofSlopePivot, { role: 'roof' });

    // Vertical exterior downspout Ø100 mm on rear-right corner
    const downspout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 3.15, 14),
      matTrim
    );
    downspout.position.set(2.55, 1.62, -3.14);
    registerMesh(downspout, trimGroup, { role: 'trim' });

    // Downspout bottom elbow shoe
    const shoe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 12), matTrim);
    shoe.rotation.x = -Math.PI / 3;
    shoe.position.set(2.55, 0.08, -3.22);
    registerMesh(shoe, trimGroup, { role: 'trim' });

    /* ---- 4. HORIZONTAL PIR 80 MM SANDWICH WALL PANELS ---- */
    const AVG_H = 3.32;
    // Left solid wall (6000 mm long)
    addBox(WALL_T, AVG_H, D, -2.5 + WALL_T / 2, AVG_H / 2, 0, matWall, claddingGroup, {
      role: 'wall'
    });
    // Rear solid wall (5000 mm wide)
    addBox(W, 3.24, WALL_T, 0, 1.62, -3.0 + WALL_T / 2, matWall, claddingGroup, {
      role: 'wall'
    });

    // Right wall segmented around 2000x2000 mm warehouse gate (Z = -2.0..0.0, Y = 0..2.0)
    // Segment A: Rear of gate (Z = -3.0..-2.0, length 1.0m)
    addBox(WALL_T, 3.28, 1.0, 2.5 - WALL_T / 2, 1.64, -2.5, matWall, claddingGroup, {
      role: 'wall'
    });
    // Segment B: Above gate (Z = -2.0..0.0, length 2.0m, Y = 2.0..3.32)
    addBox(WALL_T, 1.32, 2.0, 2.5 - WALL_T / 2, 2.66, -1.0, matWall, claddingGroup, {
      role: 'wall'
    });
    // Segment C: Front of gate (Z = 0.0..+3.0, length 3.0m)
    addBox(WALL_T, 3.36, 3.0, 2.5 - WALL_T / 2, 1.68, 1.5, matWall, claddingGroup, {
      role: 'wall'
    });

    // Front wall segmented around 4000x2300 mm panoramic storefront (X = -2.0..+2.0, Y = 0..2.3)
    // Left pier (500 mm)
    addBox(0.5, 3.38, WALL_T, -2.25, 1.69, 3.0 - WALL_T / 2, matWall, claddingGroup, {
      role: 'wall'
    });
    // Right pier (500 mm)
    addBox(0.5, 3.38, WALL_T, 2.25, 1.69, 3.0 - WALL_T / 2, matWall, claddingGroup, {
      role: 'wall'
    });
    // Front frieze header above glazing (4000 mm wide, Y = 2.3..3.38)
    addBox(4.0, 1.08, WALL_T, 0, 2.84, 3.0 - WALL_T / 2, matWall, claddingGroup, {
      role: 'wall'
    });

    // Illuminated facade signboard on front frieze
    addBox(3.2, 0.42, 0.06, 0, 2.86, 3.04, matSign, storefrontGroup, { role: 'storefront' });

    // Internal PIR 80 mm partition wall at Z = +1.0 (with 900x2100 mm service door at X = 1.1..2.0)
    addBox(3.52, 3.22, WALL_T, -0.66, 1.61, 1.0, matWall, claddingGroup, { role: 'wall' });
    addBox(0.42, 3.22, WALL_T, 2.21, 1.61, 1.0, matWall, claddingGroup, { role: 'wall' });
    addBox(0.9, 1.12, WALL_T, 1.55, 2.66, 1.0, matWall, claddingGroup, { role: 'wall' });
    // Internal service door leaf
    addBox(0.86, 2.08, 0.05, 1.55, 1.04, 1.0, matMullion, interiorGroup, { role: 'interior' });

    /* ---- 5. CORNER FLASHINGS & TRIM (ДОБОРНЫЕ ЭЛЕМЕНТЫ) ---- */
    const cornerPositions = [
      [-2.52, 3.02, 3.42],
      [2.52, 3.02, 3.42],
      [-2.52, -3.02, 3.28],
      [2.52, -3.02, 3.28]
    ];
    cornerPositions.forEach(([cx, cz, ch]) => {
      addBox(0.11, ch, 0.11, cx, ch / 2, cz, matTrim, trimGroup, { role: 'trim' });
    });

    // Base plinth drip flashing
    addBox(5.06, 0.06, 0.05, 0, 0.03, 3.01, matTrim, trimGroup, { role: 'trim' });
    addBox(5.06, 0.06, 0.05, 0, 0.03, -3.01, matTrim, trimGroup, { role: 'trim' });
    addBox(0.05, 0.06, 6.06, -2.51, 0.03, 0, matTrim, trimGroup, { role: 'trim' });
    addBox(0.05, 0.06, 6.06, 2.51, 0.03, 0, matTrim, trimGroup, { role: 'trim' });

    /* ---- 6. PANORAMIC STOREFRONT GLAZING 4000x2300 MM ---- */
    // Outer thermally-broken aluminum frame
    addBox(4.02, 0.07, 0.10, 0, 2.275, 2.96, matMullion, storefrontGroup, { role: 'storefront' });
    addBox(4.02, 0.06, 0.10, 0, 0.03, 2.96, matMullion, storefrontGroup, { role: 'storefront' });
    addBox(0.07, 2.30, 0.10, -1.975, 1.15, 2.96, matMullion, storefrontGroup, {
      role: 'storefront'
    });
    addBox(0.07, 2.30, 0.10, 1.975, 1.15, 2.96, matMullion, storefrontGroup, {
      role: 'storefront'
    });
    // Vertical mullions dividing into 4 × 1000 mm bays (rightmost bay = entrance door)
    [-0.98, 0.0, 0.98].forEach((mx) => {
      addBox(0.06, 2.24, 0.09, mx, 1.15, 2.96, matMullion, storefrontGroup, {
        role: 'storefront'
      });
    });
    // Door transom & stainless push handle
    addBox(0.96, 0.05, 0.09, 1.48, 2.02, 2.96, matMullion, storefrontGroup, {
      role: 'storefront'
    });
    addBox(0.025, 0.62, 0.06, 1.12, 1.08, 3.04, matChrome, storefrontGroup, {
      role: 'storefront'
    });

    // Panoramic glazing panes
    const glassPane = new THREE.Mesh(new THREE.BoxGeometry(3.92, 2.20, 0.024), matGlass);
    glassPane.position.set(0, 1.15, 2.96);
    registerMesh(glassPane, storefrontGroup, {
      role: 'storefront',
      castShadow: false,
      receiveShadow: false
    });

    /* ---- 7. WAREHOUSE SECTIONAL GATE 2000x2000 MM ---- */
    // Gate surround flashing frame
    addBox(0.10, 2.06, 0.07, 2.50, 1.03, -2.03, matTrim, gateGroup, { role: 'gate' });
    addBox(0.10, 2.06, 0.07, 2.50, 1.03, 0.03, matTrim, gateGroup, { role: 'gate' });
    addBox(0.10, 0.08, 2.12, 2.50, 2.04, -1.0, matTrim, gateGroup, { role: 'gate' });
    // 4 insulated horizontal sectional gate panels (500 mm each = 2000 mm height)
    for (let s = 0; s < 4; s++) {
      addBox(0.05, 0.485, 1.98, 2.47, 0.25 + s * 0.5, -1.0, matGate, gateGroup, { role: 'gate' });
    }
    // Recessed gate handle & exterior LED bulkhead lamp above gate
    addBox(0.03, 0.07, 0.26, 2.51, 0.36, -1.0, matChrome, gateGroup, { role: 'gate' });
    addBox(0.10, 0.08, 0.38, 2.55, 2.26, -1.0, matPendantBulb, gateGroup, { role: 'gate' });

    /* ---- 8. DETAILED INTERIOR (10 M² COFFEE SHOP + 20 M² WAREHOUSE) ---- */
    // Floors
    const cafeFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.82, 0.06, 1.90),
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.55, metalness: 0.05 })
    );
    cafeFloor.position.set(0, 0.03, 1.99);
    registerMesh(cafeFloor, interiorGroup, { role: 'interior', castShadow: false });

    const warehouseFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.82, 0.06, 3.88),
      new THREE.MeshStandardMaterial({ color: 0x4b535e, roughness: 0.82, metalness: 0.08 })
    );
    warehouseFloor.position.set(0, 0.03, -0.98);
    registerMesh(warehouseFloor, interiorGroup, { role: 'interior', castShadow: false });

    // --- COFFEE SHOP ZONE (Z = +1.0..+3.0, 10 m²) ---
    // Barista counter base + warm oak tabletop
    addBox(2.85, 0.90, 0.68, -0.78, 0.51, 1.48, matDarkCounter, interiorGroup, {
      role: 'interior'
    });
    addBox(2.92, 0.05, 0.74, -0.78, 0.98, 1.48, matWood, interiorGroup, { role: 'interior' });

    // 2-group Commercial Espresso Machine
    addBox(0.68, 0.44, 0.48, -1.35, 1.22, 1.46, matChrome, interiorGroup, { role: 'interior' });
    addBox(0.62, 0.06, 0.14, -1.35, 1.12, 1.72, matMullion, interiorGroup, { role: 'interior' });
    // Coffee grinder
    addBox(0.18, 0.34, 0.22, -0.82, 1.17, 1.46, matMullion, interiorGroup, { role: 'interior' });
    const hopper = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.04, 0.18, 12), matGlass);
    hopper.position.set(-0.82, 1.42, 1.46);
    registerMesh(hopper, interiorGroup, { role: 'interior' });

    // Pastry refrigerated glass showcase with warm internal glow
    addBox(0.86, 0.48, 0.52, -0.05, 1.24, 1.48, matGlass, interiorGroup, { role: 'interior' });
    addBox(0.82, 0.03, 0.44, -0.05, 1.22, 1.48, matWood, interiorGroup, { role: 'interior' });
    // Little pastries inside showcase
    [-0.24, -0.05, 0.14].forEach((px) => {
      const pastry = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.06, 10), matBoxKraft);
      pastry.position.set(px, 1.27, 1.48);
      registerMesh(pastry, interiorGroup, { role: 'interior' });
    });

    // Back-bar oak wall shelves & illuminated menu board on partition wall
    addBox(2.6, 0.04, 0.24, -0.78, 1.82, 1.16, matWood, interiorGroup, { role: 'interior' });
    addBox(2.2, 0.58, 0.04, -0.78, 2.34, 1.07, matDarkCounter, interiorGroup, {
      role: 'interior'
    });

    // Window oak bar ledge + 3 minimalist bar stools facing the panoramic storefront
    addBox(2.55, 0.05, 0.34, -0.58, 0.96, 2.74, matWood, interiorGroup, { role: 'interior' });
    [-1.35, -0.58, 0.2].forEach((sx) => {
      addBox(0.04, 0.68, 0.04, sx, 0.37, 2.46, matMullion, interiorGroup, { role: 'interior' });
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 16), matWood);
      seat.position.set(sx, 0.72, 2.46);
      registerMesh(seat, interiorGroup, { role: 'interior' });
    });

    // 3 hanging matte-black pendant lamps over barista counter
    [-1.55, -0.78, 0.0].forEach((lx) => {
      addBox(0.015, 0.78, 0.015, lx, 2.66, 1.62, matMullion, interiorGroup, { role: 'interior' });
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.18, 16, 1, true), matMullion);
      shade.position.set(lx, 2.26, 1.62);
      registerMesh(shade, interiorGroup, { role: 'interior' });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), matPendantBulb);
      bulb.position.set(lx, 2.20, 1.62);
      registerMesh(bulb, interiorGroup, { role: 'interior', castShadow: false });
    });

    // --- WAREHOUSE ZONE (Z = -3.0..+1.0, 20 m²) ---
    function addShelvingUnit(cx, cz, w, d, tiers) {
      const h = 2.25;
      // 4 upright rack posts
      [
        [-w / 2 + 0.03, -d / 2 + 0.03],
        [w / 2 - 0.03, -d / 2 + 0.03],
        [-w / 2 + 0.03, d / 2 - 0.03],
        [w / 2 - 0.03, d / 2 - 0.03]
      ].forEach(([ox, oz]) => {
        addBox(0.045, h, 0.045, cx + ox, h / 2 + 0.05, cz + oz, matRackSteel, interiorGroup, {
          role: 'interior'
        });
      });

      // Shelves + stocked coffee supply cartons
      for (let t = 0; t < tiers; t++) {
        const sy = 0.28 + t * 0.58;
        addBox(w, 0.04, d, cx, sy, cz, matRackSteel, interiorGroup, { role: 'interior' });
        // Place realistic boxes on each shelf
        const count = w > d ? 3 : 3;
        for (let b = 0; b < count; b++) {
          const frac = (b + 0.5) / count - 0.5;
          const bw = w > d ? w / count - 0.12 : w * 0.72;
          const bd = d > w ? d / count - 0.14 : d * 0.72;
          const bh = 0.28 + ((b + t) % 2) * 0.11;
          const bx = w > d ? cx + frac * (w - 0.18) : cx;
          const bz = d > w ? cz + frac * (d - 0.18) : cz;
          addBox(
            bw,
            bh,
            bd,
            bx,
            sy + bh / 2 + 0.02,
            bz,
            (b + t) % 2 === 0 ? matBoxKraft : matBoxDark,
            interiorGroup,
            { role: 'interior' }
          );
        }
      }
    }

    // Left wall warehouse shelving (2.8m long along Z)
    addShelvingUnit(-2.02, -1.0, 0.62, 3.1, 4);
    // Rear wall warehouse shelving (2.5m wide along X)
    addShelvingUnit(-0.18, -2.55, 2.55, 0.62, 4);

    // Commercial upright freezer/chiller in rear-right corner of warehouse
    addBox(0.84, 2.02, 0.72, 1.72, 1.07, -2.52, matFreezer, interiorGroup, { role: 'interior' });
    addBox(0.03, 0.55, 0.04, 1.38, 1.24, -2.14, matMullion, interiorGroup, { role: 'interior' });

    // Euro-pallet with stacked bean/cup supply cartons inside loading zone near 2000x2000 gate
    addBox(1.2, 0.14, 0.8, 1.15, 0.13, -0.95, matWood, interiorGroup, { role: 'interior' });
    addBox(0.52, 0.42, 0.68, 0.86, 0.41, -0.95, matBoxKraft, interiorGroup, { role: 'interior' });
    addBox(0.52, 0.42, 0.68, 1.44, 0.41, -0.95, matBoxDark, interiorGroup, { role: 'interior' });
    addBox(0.58, 0.36, 0.58, 1.12, 0.80, -0.95, matBoxKraft, interiorGroup, { role: 'interior' });

    /* ---- 9. BLUEPRINT WIREFRAME LINEWORK OVERLAY ---- */
    const bpLineMat = new THREE.LineBasicMaterial({
      color: 0x8cd0ff,
      transparent: true,
      opacity: 0.88
    });
    const bpAccentMat = new THREE.LineBasicMaterial({
      color: 0xffb366,
      transparent: true,
      opacity: 0.95
    });

    function buildBlueprintEdges() {
      const targetGroups = [frameGroup, claddingGroup, trimGroup, storefrontGroup, gateGroup, roofSlopePivot];
      targetGroups.forEach((grp) => {
        grp.children.forEach((child) => {
          if (!child.isMesh || !child.geometry) return;
          const edges = new THREE.EdgesGeometry(child.geometry, 24);
          const isAccent = child.userData.role === 'frame' || child.userData.role === 'storefront';
          const line = new THREE.LineSegments(edges, isAccent ? bpAccentMat : bpLineMat);
          line.visible = false;
          line.userData.isBlueprintEdge = true;
          child.add(line);
        });
      });
    }
    buildBlueprintEdges();

    /* ---- APPLY ROOF SLOPE TO 3D MODEL ---- */
    function applyRoofSlope3D() {
      const angle = Math.atan(STATE.roofSlope / 100);
      // Local Z runs from 0 (front) to -6 (rear). Rotating +angle around X tilts -Z downward!
      roofSlopePivot.rotation.x = angle;

      // Update column heights cleanly so columns meet the sloped perimeter beam
      columnMeshes.forEach((col) => {
        const targetH = roofTopAtZ(col.userData.cz) - 0.14;
        const baseH = col.geometry.parameters.height;
        col.scale.y = targetH / baseH;
        col.position.y = targetH / 2 + 0.04;
      });
    }
    applyRoofSlope3D();

    /* ---- APPLY VIEW MODE (3D Рендер / Каркас 80×80 / Blueprint-чертёж) ---- */
    function applyViewMode3D() {
      const mode = STATE.viewMode;
      shell.classList.toggle('is-blueprint', mode === 'blueprint');
      blueprintGrid.visible = mode === 'blueprint' || mode === 'frame';

      allPbrMeshes.forEach((mesh) => {
        const role = mesh.userData.role;
        const orig = mesh.userData.origMat;

        // Toggle attached blueprint edge lines
        mesh.children.forEach((ch) => {
          if (ch.userData && ch.userData.isBlueprintEdge) {
            ch.visible = mode === 'blueprint' || (mode === 'frame' && role === 'frame');
          }
        });

        if (mode === 'render') {
          mesh.material = orig;
          mesh.visible = true;
        } else if (mode === 'frame') {
          if (role === 'frame') {
            mesh.material = matFrameHighlight;
            mesh.visible = true;
          } else if (role === 'wall' || role === 'roof' || role === 'trim') {
            mesh.material = matGhostWall;
            mesh.visible = true;
          } else {
            mesh.material = orig;
            mesh.visible = true;
          }
        } else if (mode === 'blueprint') {
          mesh.material = matBlueprintFill;
          mesh.visible = true;
        }
      });

      applyTimeOfDay3D();
    }

    /* ---- APPLY RAL COLOR TO 3D MATERIALS ---- */
    function applyRal3D() {
      matWall.color.set(STATE.ral.hex);
      matTrim.color.set(STATE.ral.trim);
      matRoof.color.set(STATE.ral.trim);
    }

    /* ---- APPLY TIME OF DAY LIGHTING (DAYLIGHT <-> EVENING COFFEE GLOW) ---- */
    const skyDay = new THREE.Color('#8eaac7');
    const skySunset = new THREE.Color('#273244');
    const skyNight = new THREE.Color('#0c1118');
    const skyBp = new THREE.Color('#0a192e');

    const sunDayCol = new THREE.Color('#fff5e6');
    const sunSunsetCol = new THREE.Color('#ffb570');
    const sunNightCol = new THREE.Color('#5a7ba8');

    function applyTimeOfDay3D() {
      const k = STATE.timeOfDay; // 0 = day, 1 = night
      document.documentElement.style.setProperty('--k', k.toFixed(3));

      if (STATE.viewMode === 'blueprint') {
        scene.background.copy(skyBp);
        scene.fog.color.copy(skyBp);
        scene.fog.density = 0.014;
      } else {
        const bgCol = new THREE.Color();
        if (k < 0.5) {
          bgCol.lerpColors(skyDay, skySunset, k * 2);
        } else {
          bgCol.lerpColors(skySunset, skyNight, (k - 0.5) * 2);
        }
        scene.background.copy(bgCol);
        scene.fog.color.copy(bgCol);
        scene.fog.density = lerp(0.014, 0.024, k);
      }

      // Sun arc & color
      const sunAngle = lerp(0.85, 0.12, k);
      sunLight.position.set(
        Math.cos(lerp(0.55, 1.35, k)) * 13,
        Math.max(1.8, Math.sin(sunAngle) * 14),
        Math.sin(lerp(0.65, 1.25, k)) * 11
      );

      if (k < 0.5) {
        sunLight.color.lerpColors(sunDayCol, sunSunsetCol, k * 2);
      } else {
        sunLight.color.lerpColors(sunSunsetCol, sunNightCol, (k - 0.5) * 2);
      }

      sunLight.intensity = lerp(2.75, 0.95, k);
      hemiLight.intensity = lerp(1.18, 0.62, k);
      rimLight.intensity = lerp(0.85, 1.15, k);
      fillLight.intensity = lerp(0.75, 0.65, k);

      // Evening warm coffee glow intensifies smoothly
      const glow = clamp((k - 0.15) / 0.85, 0.25, 1);
      cafeLightA.intensity = lerp(0.9, 4.2, glow);
      cafeLightB.intensity = lerp(0.9, 4.2, glow);
      frontSpillLight.intensity = lerp(0.25, 2.6, glow);
      warehouseLight.intensity = lerp(0.7, 2.1, glow);
      gateLight.intensity = lerp(0.45, 2.2, glow);
      matSign.emissiveIntensity = lerp(0.35, 1.45, glow);
      matPendantBulb.emissiveIntensity = lerp(1.0, 3.4, glow);
    }

    /* ---- ORBIT CAMERA CONTROLLER WITH SMOOTH DAMPING & PRESETS ---- */
    const target = new THREE.Vector3(0, 1.62, 0.1);
    const camState = {
      theta: 0.68,
      phi: 1.19,
      radius: 13.6,
      targetTheta: 0.68,
      targetPhi: 1.19,
      targetRadius: 13.6
    };

    const CAM_PRESETS = {
      iso: { theta: 0.68, phi: 1.19, radius: 13.6 },
      front: { theta: 0.08, phi: 1.36, radius: 11.2 },
      gate: { theta: 1.88, phi: 1.22, radius: 12.0 },
      top: { theta: 0.36, phi: 0.42, radius: 13.2 }
    };

    function setCameraPreset(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.iso;
      camState.targetTheta = p.theta;
      camState.targetPhi = p.phi;
      camState.targetRadius = p.radius;
      if (REDUCED_MOTION) {
        camState.theta = p.theta;
        camState.phi = p.phi;
        camState.radius = p.radius;
      }
      if (key === 'top' && !STATE.cutaway) {
        setCutaway(true);
      }
      wake();
    }

    function updateCameraTransform() {
      const sinPhi = Math.sin(camState.phi);
      camera.position.set(
        target.x + camState.radius * sinPhi * Math.sin(camState.theta),
        target.y + camState.radius * Math.cos(camState.phi),
        target.z + camState.radius * sinPhi * Math.cos(camState.theta)
      );
      camera.lookAt(target);
    }

    // Pointer drag + pinch zoom
    const pointers = new Map();
    let lastX = 0;
    let lastY = 0;
    let pinchDist = 0;
    let isDragging = false;
    let vTheta = 0;
    let vPhi = 0;

    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      viewport.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        isDragging = true;
        vTheta = 0;
        vPhi = 0;
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
      wake();
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size >= 2) {
        const pts = Array.from(pointers.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchDist > 0) {
          camState.targetRadius = clamp(camState.targetRadius * (pinchDist / d), 6.2, 20.0);
        }
        pinchDist = d;
      } else if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        const dTheta = -dx * 0.0075;
        const dPhi = e.pointerType === 'touch' ? 0 : -dy * 0.006;
        camState.targetTheta += dTheta;
        camState.targetPhi = clamp(camState.targetPhi + dPhi, 0.28, 1.48);
        vTheta = dTheta * 0.45;
        vPhi = dPhi * 0.45;
      }
      wake();
    });

    function releasePointer(e) {
      if (!pointers.delete(e.pointerId)) return;
      if (pointers.size === 1) {
        const p = Array.from(pointers.values())[0];
        lastX = p.x;
        lastY = p.y;
        pinchDist = 0;
      } else if (pointers.size === 0) {
        isDragging = false;
      }
      wake();
    }

    viewport.addEventListener('pointerup', releasePointer);
    viewport.addEventListener('pointercancel', releasePointer);

    // Wheel zoom (releases page scroll cleanly at min/max bounds unless pinch ctrlKey)
    viewport.addEventListener(
      'wheel',
      (e) => {
        const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
        const atOut = dy > 0 && camState.targetRadius >= 19.95;
        const atIn = dy < 0 && camState.targetRadius <= 6.25;
        if ((atOut || atIn) && !e.ctrlKey) return;
        e.preventDefault();
        camState.targetRadius = clamp(
          camState.targetRadius * Math.exp(dy * (e.ctrlKey ? 0.008 : 0.0012)),
          6.2,
          20.0
        );
        wake();
      },
      { passive: false }
    );

    // Keyboard navigation on 3D viewport
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') camState.targetTheta -= 0.22;
      else if (e.key === 'ArrowRight') camState.targetTheta += 0.22;
      else if (e.key === 'ArrowUp') camState.targetPhi = clamp(camState.targetPhi - 0.14, 0.28, 1.48);
      else if (e.key === 'ArrowDown')
        camState.targetPhi = clamp(camState.targetPhi + 0.14, 0.28, 1.48);
      else if (e.key === '+' || e.key === '=')
        camState.targetRadius = clamp(camState.targetRadius - 1.2, 6.2, 20.0);
      else if (e.key === '-')
        camState.targetRadius = clamp(camState.targetRadius + 1.2, 6.2, 20.0);
      else return;
      e.preventDefault();
      wake();
    });

    /* ---- RESIZE & VISIBILITY ---- */
    let visible = true;
    let rafId = 0;
    let lastTime = performance.now();

    function resize() {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wake();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(viewport);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) wake();
    });
    io.observe(shell);

    /* ---- CUTAWAY ROOF ANIMATION ---- */
    function updateCutawayVisuals(p) {
      // Smoothly lifts the roof assembly + hides it at full cutaway to expose interior cleanly
      roofGroup.position.y = p * 2.6;
      roofGroup.visible = p < 0.98;
      roofMeshes.forEach((m) => {
        if (STATE.viewMode === 'render' && m.material === m.userData.origMat) {
          m.material.transparent = p > 0.02;
          m.material.opacity = clamp(1 - p * 1.15, 0, 1);
        }
      });
    }

    /* ---- RENDER LOOP ---- */
    function tick(now) {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let dirty = false;

      if (!isDragging && !REDUCED_MOTION && (Math.abs(vTheta) > 0.0002 || Math.abs(vPhi) > 0.0002)) {
        camState.targetTheta += vTheta;
        camState.targetPhi = clamp(camState.targetPhi + vPhi, 0.28, 1.48);
        const decay = Math.exp(-5.5 * dt);
        vTheta *= decay;
        vPhi *= decay;
        dirty = true;
      }

      const damp = REDUCED_MOTION ? 1 : 1 - Math.exp(-9.5 * dt);
      camState.theta += (camState.targetTheta - camState.theta) * damp;
      camState.phi += (camState.targetPhi - camState.phi) * damp;
      camState.radius += (camState.targetRadius - camState.radius) * damp;

      if (
        Math.abs(camState.targetTheta - camState.theta) > 0.0005 ||
        Math.abs(camState.targetPhi - camState.phi) > 0.0005 ||
        Math.abs(camState.targetRadius - camState.radius) > 0.002
      ) {
        dirty = true;
      }

      // Cutaway roof smooth transition
      const cutTarget = STATE.cutaway ? 1 : 0;
      if (Math.abs(cutTarget - STATE.cutawayProgress) > 0.002) {
        STATE.cutawayProgress = REDUCED_MOTION
          ? cutTarget
          : STATE.cutawayProgress + (cutTarget - STATE.cutawayProgress) * (1 - Math.exp(-7.5 * dt));
        updateCutawayVisuals(STATE.cutawayProgress);
        dirty = true;
      } else if (STATE.cutawayProgress !== cutTarget) {
        STATE.cutawayProgress = cutTarget;
        updateCutawayVisuals(STATE.cutawayProgress);
      }

      updateCameraTransform();
      renderer.render(scene, camera);

      if (visible && (dirty || isDragging)) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function wake() {
      if (!rafId && visible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    // Initial render
    resize();
    applyViewMode3D();
    applyTimeOfDay3D();
    updateCameraTransform();
    renderer.render(scene, camera);
    shell.classList.add('is-ready');

    return {
      setViewMode: () => {
        applyViewMode3D();
        wake();
      },
      setRal: () => {
        applyRal3D();
        wake();
      },
      setTimeOfDay: () => {
        applyTimeOfDay3D();
        wake();
      },
      setSlope: () => {
        applyRoofSlope3D();
        wake();
      },
      setCutaway: () => {
        wake();
      },
      setCameraPreset: setCameraPreset,
      zoomBy: (delta) => {
        camState.targetRadius = clamp(camState.targetRadius + delta, 6.2, 20.0);
        wake();
      }
    };
  }

  /* =========================================================================
     UI CONTROLS & EVENT WIRING
     ========================================================================= */
  function setCutaway(enabled) {
    STATE.cutaway = Boolean(enabled);
    const hudBtn = document.getElementById('cutaway-toggle');
    const heroBtn = document.getElementById('hero-cutaway-btn');
    if (hudBtn) hudBtn.setAttribute('aria-pressed', String(STATE.cutaway));
    if (heroBtn) {
      const span = heroBtn.querySelector('span');
      if (span) {
        span.textContent = STATE.cutaway
          ? 'Вернуть кровлю на место'
          : 'Заглянуть внутрь (разрез кровли)';
      }
    }
    if (sceneController) sceneController.setCutaway();
  }

  function updateTimeLabel(val01) {
    const label = document.getElementById('time-label');
    if (!label) return;
    // Map 0..1 -> 10:00..22:30
    const totalMinutes = Math.round(10 * 60 + val01 * 12.5 * 60);
    const hrs = Math.floor(totalMinutes / 60);
    const mins = Math.floor((totalMinutes % 60) / 5) * 5;
    const hh = String(hrs).padStart(2, '0');
    const mm = String(mins).padStart(2, '0');
    let phase = 'День';
    if (val01 > 0.72) phase = 'Вечер';
    else if (val01 > 0.38) phase = 'Закат';
    label.textContent = phase + ' · ' + hh + ':' + mm;
  }

  function initControls() {
    // View mode buttons
    const modeBtns = document.querySelectorAll('[data-view-mode]');
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view-mode');
        STATE.viewMode = mode;
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (sceneController) sceneController.setViewMode();
      });
    });

    // Cutaway roof toggle (HUD & Hero CTA)
    const cutawayBtn = document.getElementById('cutaway-toggle');
    if (cutawayBtn) {
      cutawayBtn.addEventListener('click', () => setCutaway(!STATE.cutaway));
    }
    const heroCutawayBtn = document.getElementById('hero-cutaway-btn');
    if (heroCutawayBtn) {
      heroCutawayBtn.addEventListener('click', () => {
        setCutaway(!STATE.cutaway);
        if (STATE.cutaway && sceneController) {
          sceneController.setCameraPreset('top');
          updateCamActiveBtn('top');
        }
      });
    }

    // Time-of-day slider
    const timeSlider = document.getElementById('time-slider');
    if (timeSlider) {
      updateTimeLabel(STATE.timeOfDay);
      timeSlider.addEventListener('input', () => {
        STATE.timeOfDay = clamp(Number(timeSlider.value) / 100, 0, 1);
        updateTimeLabel(STATE.timeOfDay);
        if (sceneController) sceneController.setTimeOfDay();
      });
    }

    // RAL Swatches
    const swatches = document.querySelectorAll('.ral-swatch');
    const ralLabel = document.getElementById('ral-active-label');
    swatches.forEach((sw) => {
      sw.addEventListener('click', () => {
        STATE.ral = {
          code: sw.getAttribute('data-ral'),
          name: sw.getAttribute('data-name'),
          hex: sw.getAttribute('data-hex'),
          trim: sw.getAttribute('data-trim')
        };
        swatches.forEach((s) => s.setAttribute('aria-pressed', String(s === sw)));
        if (ralLabel) ralLabel.textContent = STATE.ral.code + ' · ' + STATE.ral.name;
        if (sceneController) sceneController.setRal();
        syncCadSvg();
        renderBom();
      });
    });

    // Camera preset buttons
    const camBtns = document.querySelectorAll('[data-cam]');
    function updateCamActiveBtn(key) {
      camBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-cam') === key));
    }
    camBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-cam');
        updateCamActiveBtn(key);
        if (sceneController) sceneController.setCameraPreset(key);
      });
    });

    // Zoom & Reset buttons
    const zoomIn = document.getElementById('zoom-in-btn');
    const zoomOut = document.getElementById('zoom-out-btn');
    const camReset = document.getElementById('cam-reset-icon-btn');
    if (zoomIn) zoomIn.addEventListener('click', () => sceneController && sceneController.zoomBy(-1.6));
    if (zoomOut) zoomOut.addEventListener('click', () => sceneController && sceneController.zoomBy(1.6));
    if (camReset) {
      camReset.addEventListener('click', () => {
        updateCamActiveBtn('iso');
        if (sceneController) sceneController.setCameraPreset('iso');
      });
    }

    // BOM PIR thickness selector
    const pirBtns = document.querySelectorAll('[data-pir]');
    pirBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.pirThickness = Number(btn.getAttribute('data-pir'));
        pirBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderBom();
      });
    });

    // BOM Roof slope selector
    const slopeBtns = document.querySelectorAll('[data-slope]');
    slopeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.roofSlope = Number(btn.getAttribute('data-slope'));
        slopeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (sceneController) sceneController.setSlope();
        syncCadSvg();
        renderBom();
      });
    });

    // BOM Addon toggles
    const addonBtns = document.querySelectorAll('[data-addon]');
    addonBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-addon');
        STATE.addons[key] = !STATE.addons[key];
        btn.setAttribute('aria-pressed', String(STATE.addons[key]));
        renderBom();
      });
    });

    // Export JSON & Copy Estimate Summary
    const statusToast = document.getElementById('bom-status');
    function showToast(msg) {
      if (!statusToast) return;
      statusToast.textContent = msg;
      window.clearTimeout(showToast._t);
      showToast._t = window.setTimeout(() => {
        statusToast.textContent = '';
      }, 3600);
    }

    const exportBtn = document.getElementById('export-json-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const items = computeBomItems();
        const payload = {
          project: 'Модульный павильон: кофейня со складом (#3277619)',
          dimensionsMm: { width: 5000, depth: 6000, heightFront: 3450 },
          areasSqm: { total: 30, coffeeShop: 10, warehouse: 20 },
          ral: STATE.ral,
          pirThicknessMm: STATE.pirThickness,
          roofSlopePct: STATE.roofSlope,
          totalRub: items.reduce((s, i) => s + i.cost, 0),
          items: items
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'pavilion-3277619-spec.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Спецификация сохранена: pavilion-3277619-spec.json');
      });
    }

    const copyBtn = document.getElementById('copy-summary-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const items = computeBomItems();
        const total = items.reduce((s, i) => s + i.cost, 0);
        const lines = [
          'Проект #3277619 — Модульная кофейня со складом (5000×6000×3450 мм, 30 м²)',
          'Зоны: кофейня 10 м² (5000×2000) + склад 20 м² (5000×4000)',
          'Отделка: PIR ' + STATE.pirThickness + ' мм, ' + STATE.ral.code + ' (' + STATE.ral.name + '), уклон кровли ' + STATE.roofSlope + '%',
          '---',
          ...items.map((i) => '• ' + i.name + ' — ' + i.qtyText + ' (' + formatRub(i.cost) + ')'),
          '---',
          'Итого ориентировочно: ' + formatRub(total)
        ].join('\n');

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(lines)
            .then(() => showToast('Смета скопирована в буфер обмена'))
            .catch(() => showToast('Не удалось скопировать автоматически'));
        } else {
          showToast('Буфер обмена недоступен в этом браузере');
        }
      });
    }
  }

  /* =========================================================================
     BOOTSTRAP
     ========================================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    renderBom();
    syncCadSvg();
    initCadInteractions();
    initControls();
    sceneController = initThreeStage();
  });
})();
