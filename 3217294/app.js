'use strict';

const CATEGORIES = {
  all: 'Все проекты',
  mini: 'Минидома',
  house100: 'Дома ~100 м²',
  sauna: 'Бани',
  micro: 'Микродома до 20 м²'
};

const PACKAGES = {
  contour: {
    label: 'Тёплый контур',
    multiplier: 1,
    extraDays: 0,
    included: [
      'Заводские стеновые и кровельные панели из сухой доски С24',
      'Базальтовое утепление по контуру + ветрозащитная плита МДВП',
      'Фальцевая / мембранная кровля и водосточная система',
      'Двухкамерные энергосберегающие окна 70 мм и тёплая входная дверь',
      'Вентилируемый фасад с заводской покраской в 3 слоя'
    ]
  },
  turnkey: {
    label: 'Под ключ',
    multiplier: 1.38,
    extraDays: 10,
    included: [
      'Полный состав пакета «Тёплый контур»',
      'Скрытая электропроводка, щиток, водоснабжение и канализация',
      'Система отопления (конвекторы или электрический котёл)',
      'Чистовая отделка стен, потолков, кварцвинил / инженерная доска',
      'Плитка, душевая зона, сантехника и межкомнатные двери'
    ]
  },
  terrace: {
    label: 'С террасой',
    multiplier: 1.5,
    extraDays: 14,
    included: [
      'Полный состав комплектации «Под ключ»',
      'Крытая терраса на свайном основании в архитектуре дома',
      'Террасная доска из сибирской лиственницы класса AB',
      'Архитектурная фасадная подсветка и влагозащищённые розетки',
      'Входная группа со ступенями и навесом'
    ]
  }
};

const PROJECTS = [
  {
    id: 'nord-38',
    num: '01.',
    category: 'mini',
    title: 'Норд 38',
    area: 38,
    footprint: '6,0 × 7,2 м',
    insulation: '200 / 250 мм',
    frame: 'Доска C24 45×195',
    floors: '1 этаж',
    buildDays: 21,
    basePrice: 2690000,
    foundationPrice: 210000,
    climatePrice: 165000,
    image: './img/mini.jpg',
    imageAlt: 'Минидом Норд 38 м² — компактный каркасно-панельный дом на холме',
    excerpt: 'Компактный дом для круглогодичного проживания пары или арендного бизнеса: просторная кухня-гостиная, отдельная спальня, санузел и техблок.',
    rooms: [
      { name: 'Кухня-гостиная', area: '18,4 м²', x: 10, y: 10, w: 175, h: 130 },
      { name: 'Спальня', area: '10,8 м²', x: 190, y: 10, w: 120, h: 86 },
      { name: 'Санузел', area: '4,6 м²', x: 190, y: 101, w: 62, h: 69 },
      { name: 'Прихожая', area: '4,2 м²', x: 257, y: 101, w: 53, h: 69 },
      { name: 'Крыльцо / терраса', area: '8,0 м²', x: 10, y: 145, w: 175, h: 25, dashed: true }
    ]
  },
  {
    id: 'vektor-96',
    num: '02.',
    category: 'house100',
    title: 'Вектор 96',
    area: 96,
    footprint: '9,0 × 11,4 м',
    insulation: '250 / 300 мм',
    frame: 'Доска C24 45×195 + 50',
    floors: '2 этажа',
    buildDays: 38,
    basePrice: 6480000,
    foundationPrice: 390000,
    climatePrice: 310000,
    image: './img/house100.jpg',
    imageAlt: 'Каркасно-панельный дом Вектор 96 м² с панорамными окнами и плоской кровлей',
    excerpt: 'Семейный дом с плоской эксплуатируемой кровлей, тремя изолированными спальнями, двумя санузлами, котельной и панорамным остеклением.',
    rooms: [
      { name: 'Гостиная-столовая', area: '34,5 м²', x: 10, y: 10, w: 165, h: 105 },
      { name: 'Мастер-спальня', area: '16,2 м²', x: 180, y: 10, w: 130, h: 72 },
      { name: 'Спальня 2 и 3 (2 эт.)', area: '26,4 м²', x: 180, y: 87, w: 130, h: 83 },
      { name: '2 санузла + котельная', area: '12,1 м²', x: 10, y: 120, w: 96, h: 50 },
      { name: 'Холл + лестница', area: '6,8 м²', x: 111, y: 120, w: 64, h: 50 }
    ]
  },
  {
    id: 'kedr-24',
    num: '03.',
    category: 'sauna',
    title: 'Кедр 24',
    area: 24,
    footprint: '4,2 × 6,4 м',
    insulation: '150 / 200 мм',
    frame: 'Доска C24 45×145',
    floors: '1 этаж',
    buildDays: 16,
    basePrice: 1890000,
    foundationPrice: 165000,
    climatePrice: 120000,
    image: './img/sauna.jpg',
    imageAlt: 'Модульная каркасная баня Кедр 24 м² в хвойном ландшафте',
    excerpt: 'Тёплая всесезонная баня из заводских панелей: парная с отделкой ольхой и термолипой, душевая зона и комната отдыха с панорамным окном.',
    rooms: [
      { name: 'Комната отдыха', area: '11,8 м²', x: 10, y: 10, w: 155, h: 160 },
      { name: 'Парная (ольха)', area: '6,2 м²', x: 170, y: 10, w: 140, h: 82 },
      { name: 'Душевая + обливное', area: '3,8 м²', x: 170, y: 97, w: 80, h: 73 },
      { name: 'Тамбур', area: '2,2 м²', x: 255, y: 97, w: 55, h: 73 }
    ]
  },
  {
    id: 'studiya-16',
    num: '04.',
    category: 'micro',
    title: 'Студия 16',
    area: 16,
    footprint: '3,4 × 5,2 м',
    insulation: '150 / 200 мм',
    frame: 'Доска C24 45×145',
    floors: '1 этаж',
    buildDays: 14,
    basePrice: 1290000,
    foundationPrice: 125000,
    climatePrice: 95000,
    image: './img/micro.jpg',
    imageAlt: 'Микродом Студия 16 м² среди соснового леса',
    excerpt: 'Автономный микродом до 20 м² для кабинета, гостевого домика или глэмпинга. Собирается без тяжёлой техники и не требует капитального разрешения.',
    rooms: [
      { name: 'Жилая студия + мини-кухня', area: '11,6 м²', x: 10, y: 10, w: 205, h: 160 },
      { name: 'Санузел с душем', area: '2,9 м²', x: 220, y: 10, w: 90, h: 95 },
      { name: 'Входная ниша', area: '1,5 м²', x: 220, y: 110, w: 90, h: 60 }
    ]
  },
  {
    id: 'kontur-112',
    num: '05.',
    category: 'house100',
    title: 'Контур 112',
    area: 112,
    footprint: '10,2 × 12,8 м',
    insulation: '250 / 300 мм',
    frame: 'Доска C24 45×195 + 50',
    floors: '2 этажа',
    buildDays: 45,
    basePrice: 7450000,
    foundationPrice: 440000,
    climatePrice: 340000,
    image: './img/hero.jpg',
    imageAlt: 'Флагманский дом Контур 112 м² с панорамным остеклением и крытой террасой',
    excerpt: 'Флагманский каркасно-панельный дом с угловой крытой террасой, вторым светом, тремя спальнями, кабинетом и просторной кухней-гостиной.',
    rooms: [
      { name: 'Кухня-гостиная', area: '38,0 м²', x: 10, y: 10, w: 160, h: 104 },
      { name: 'Крытая терраса', area: '22,0 м²', x: 10, y: 119, w: 160, h: 51, dashed: true },
      { name: '3 спальни (1 и 2 эт.)', area: '42,5 м²', x: 175, y: 10, w: 135, h: 98 },
      { name: '2 санузла + котельная', area: '14,5 м²', x: 175, y: 113, w: 135, h: 57 }
    ]
  },
  {
    id: 'skandi-48',
    num: '06.',
    category: 'mini',
    title: 'Сканди 48',
    area: 48,
    footprint: '6,4 × 8,4 м',
    insulation: '200 / 250 мм',
    frame: 'Доска C24 45×195',
    floors: '1 этаж',
    buildDays: 24,
    basePrice: 3340000,
    foundationPrice: 245000,
    climatePrice: 185000,
    image: './img/mini.jpg',
    imageAlt: 'Минидом Сканди 48 м² с двумя спальнями',
    excerpt: 'Увеличенный минидом для семьи из 3–4 человек: две отдельные спальни, кухня-гостиная с панорамным выходом, гардеробная и санузел.',
    rooms: [
      { name: 'Кухня-гостиная', area: '20,6 м²', x: 10, y: 10, w: 155, h: 160 },
      { name: 'Спальня 1', area: '11,2 м²', x: 170, y: 10, w: 140, h: 72 },
      { name: 'Спальня 2', area: '9,4 м²', x: 170, y: 87, w: 82, h: 83 },
      { name: 'Санузел + холл', area: '6,8 м²', x: 257, y: 87, w: 53, h: 83 }
    ]
  },
  {
    id: 'hvoya-32',
    num: '07.',
    category: 'sauna',
    title: 'Хвоя 32',
    area: 32,
    footprint: '4,8 × 7,4 м',
    insulation: '200 / 250 мм',
    frame: 'Доска C24 45×195',
    floors: '1 этаж',
    buildDays: 19,
    basePrice: 2460000,
    foundationPrice: 195000,
    climatePrice: 145000,
    image: './img/sauna.jpg',
    imageAlt: 'Банный комплекс Хвоя 32 м² с зоной отдыха и купелью',
    excerpt: 'Просторный банный павильон с большой парной, душевой, санузлом и гостевой зоной, позволяющей оставаться с ночёвкой.',
    rooms: [
      { name: 'Гостевая комната отдыха', area: '16,0 м²', x: 10, y: 10, w: 165, h: 160 },
      { name: 'Парная на 6 человек', area: '7,8 м²', x: 180, y: 10, w: 130, h: 84 },
      { name: 'Душевая + купель', area: '5,2 м²', x: 180, y: 99, w: 78, h: 71 },
      { name: 'Санузел', area: '3,0 м²', x: 263, y: 99, w: 47, h: 71 }
    ]
  },
  {
    id: 'kapsula-19',
    num: '08.',
    category: 'micro',
    title: 'Капсула 19',
    area: 19,
    footprint: '3,6 × 5,8 м',
    insulation: '200 / 200 мм',
    frame: 'Доска C24 45×145 + 50',
    floors: '1 эт. + антресоль',
    buildDays: 15,
    basePrice: 1540000,
    foundationPrice: 135000,
    climatePrice: 105000,
    image: './img/micro.jpg',
    imageAlt: 'Микродом Капсула 19 м² со спальной антресолью',
    excerpt: 'Максимально функциональный микродом до 20 м² со спальной антресолью, полноценным санузлом и зимним утеплением для круглогодичной аренды.',
    rooms: [
      { name: 'Гостиная + кухня', area: '12,4 м²', x: 10, y: 10, w: 185, h: 160 },
      { name: 'Спальная антресоль', area: '5,0 м²', x: 200, y: 10, w: 110, h: 76, dashed: true },
      { name: 'Санузел + шкаф', area: '3,8 м²', x: 200, y: 91, w: 110, h: 79 }
    ]
  }
];

const WALL_LAYERS = {
  1: '<strong>01 · Вентфасад из планкена:</strong> заводская покраска в 3 слоя укрывной или лессирующей системой Teknos. Защищает панель от осадков и сохраняет геометрию до 15 лет без обновления.',
  2: '<strong>02 · Вентиляционный зазор 45 мм:</strong> вертикальная обрешётка обеспечивает постоянную циркуляцию воздуха за фасадом и мгновенный вывод остаточной влаги.',
  3: '<strong>03 · МДВП Белтермо 25 мм + мембрана:</strong> древесно-волокнистая плита шип-паз перекрывает стойки каркаса снаружи, устраняя мостики холода и усиливая шумоизоляцию.',
  4: '<strong>04 · Силовой каркас C24 45×195 мм + базальт:</strong> сухая строганая доска камерной сушки 12–14% и плотные базальтовые плиты 50 кг/м³, которые не сползают со временем.',
  5: '<strong>05 · Герметичная пароизоляция 200 мкм:</strong> первичный полиэтилен высокой плотности с обязательной проклейкой всех стыков и примыканий лентами Delta.',
  6: '<strong>06 · Перекрёстное утепление 50 мм + отделка:</strong> дополнительный слой теплозащиты и сервисная зона для скрытой прокладки электрики без повреждения пароизоляции.'
};

const state = {
  category: 'all',
  calcProjectId: 'nord-38',
  calcPkg: 'contour',
  calcFoundation: false,
  calcClimate: false,
  modalProjectId: null,
  modalPkg: 'contour',
  modalFoundation: false,
  modalClimate: false,
  lastFocusedEl: null
};

function formatRub(amount) {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}

function getProjectById(id) {
  return PROJECTS.find((item) => item.id === id) || PROJECTS[0];
}

function computePrice(project, pkgKey, hasFoundation, hasClimate) {
  const pkg = PACKAGES[pkgKey] || PACKAGES.contour;
  let total = Math.round((project.basePrice * pkg.multiplier) / 10000) * 10000;
  if (hasFoundation) total += project.foundationPrice;
  if (hasClimate) total += project.climatePrice;
  const perSqm = Math.round(total / project.area);
  const days = project.buildDays + pkg.extraDays;
  return { total, perSqm, days, pkg };
}

function buildFloorplanSvg(project) {
  const roomsMarkup = project.rooms
    .map((room) => {
      const dashAttr = room.dashed ? 'stroke-dasharray="5 3" fill="#F4F5F6"' : 'fill="#FFFFFF"';
      const textX = room.x + room.w / 2;
      const textY = room.y + room.h / 2 - 2;
      return `
        <g>
          <rect x="${room.x}" y="${room.y}" width="${room.w}" height="${room.h}" ${dashAttr} stroke="#141517" stroke-width="1.4"/>
          <text x="${textX}" y="${textY}" text-anchor="middle" fill="#141517" font-family="Manrope, sans-serif" font-size="9.5" font-weight="600">${room.name}</text>
          <text x="${textX}" y="${textY + 13}" text-anchor="middle" fill="#586B56" font-family="IBM Plex Mono, monospace" font-size="9">${room.area}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 320 182" width="100%" height="auto" fill="none" role="img" aria-label="Схема планировки проекта ${project.title}">
      <rect x="0" y="0" width="320" height="182" fill="#ECEEEF"/>
      ${roomsMarkup}
    </svg>
  `;
}

function renderCatalog() {
  const grid = document.getElementById('projects-grid');
  const statusEl = document.getElementById('catalog-status');
  if (!grid) return;

  const filtered = state.category === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === state.category);

  grid.innerHTML = filtered
    .map((project) => `
      <article class="project-card" data-category="${project.category}">
        <div class="project-card-media">
          <img class="project-card-img" src="${project.image}" width="1200" height="800" alt="${project.imageAlt}">
        </div>
        <div class="project-card-body">
          <div class="project-card-top">
            <div class="project-card-id-row">
              <span class="project-num">${project.num}</span>
              <span class="project-category-tag">${CATEGORIES[project.category]}</span>
            </div>
            <span class="project-area-badge">${project.area} м²</span>
          </div>
          <div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-excerpt">${project.excerpt}</p>
          </div>
          <div class="project-specs-row">
            <div class="spec-cell">
              <span class="spec-label">Габариты</span>
              <span class="spec-value">${project.footprint}</span>
            </div>
            <div class="spec-cell">
              <span class="spec-label">Утепление</span>
              <span class="spec-value">${project.insulation}</span>
            </div>
            <div class="spec-cell">
              <span class="spec-label">Монтаж</span>
              <span class="spec-value">${project.buildDays} дн.</span>
            </div>
          </div>
          <div class="project-card-footer">
            <div class="project-price-wrap">
              <span class="price-caption">Тёплый контур от</span>
              <span class="price-value">${formatRub(project.basePrice)}</span>
            </div>
            <button class="btn btn-dark btn-sm" type="button" data-open-project="${project.id}">Планировка и расчёт</button>
          </div>
        </div>
      </article>
    `)
    .join('');

  if (statusEl) {
    const label = state.category === 'all' ? 'Все 4 линейки' : CATEGORIES[state.category];
    statusEl.textContent = `${label} · показано: ${filtered.length}`;
  }
}

function setCategory(cat) {
  state.category = cat;
  document.querySelectorAll('.filter-tab').forEach((btn) => {
    const active = btn.dataset.category === cat;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderCatalog();
}

function populateSelects() {
  const calcSelect = document.getElementById('calc-project-select');
  const formSelect = document.getElementById('form-project');
  const optionsHtml = PROJECTS.map(
    (p) => `<option value="${p.id}">${p.title} — ${CATEGORIES[p.category]} (${p.area} м²)</option>`
  ).join('');

  if (calcSelect) {
    calcSelect.innerHTML = optionsHtml;
    calcSelect.value = state.calcProjectId;
  }
  if (formSelect) {
    formSelect.innerHTML = `<option value="Индивидуальный подбор">Подобрать проект под участок</option>${optionsHtml}`;
  }
}

function updateQuickCalculator() {
  const project = getProjectById(state.calcProjectId);
  const { total, perSqm, days, pkg } = computePrice(
    project,
    state.calcPkg,
    state.calcFoundation,
    state.calcClimate
  );

  const fPrice = document.getElementById('calc-foundation-price');
  const cPrice = document.getElementById('calc-climate-price');
  const summary = document.getElementById('calc-selected-summary');
  const totalEl = document.getElementById('calc-total-price');
  const sqmEl = document.getElementById('calc-per-sqm');
  const durEl = document.getElementById('calc-duration');

  if (fPrice) fPrice.textContent = `+ ${formatRub(project.foundationPrice)}`;
  if (cPrice) cPrice.textContent = `+ ${formatRub(project.climatePrice)}`;
  if (summary) summary.textContent = `${project.title} (${project.area} м²) · ${pkg.label}`;
  if (totalEl) totalEl.textContent = formatRub(total);
  if (sqmEl) sqmEl.textContent = `${formatRub(perSqm)} / м²`;
  if (durEl) durEl.textContent = `Сборка: ${days} дней`;

  document.querySelectorAll('[data-pkg]').forEach((btn) => {
    const active = btn.dataset.pkg === state.calcPkg;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
}

function updateModalPricing() {
  if (!state.modalProjectId) return;
  const project = getProjectById(state.modalProjectId);
  const { total, perSqm, days, pkg } = computePrice(
    project,
    state.modalPkg,
    state.modalFoundation,
    state.modalClimate
  );

  const labelEl = document.getElementById('modal-price-label');
  const totalEl = document.getElementById('modal-total-price');
  const sqmEl = document.getElementById('modal-sqm-price');
  const daysEl = document.getElementById('modal-build-days');
  const fPrice = document.getElementById('modal-foundation-price');
  const cPrice = document.getElementById('modal-climate-price');
  const includedEl = document.getElementById('modal-included-list');

  if (labelEl) labelEl.textContent = `Итого · ${pkg.label}`;
  if (totalEl) totalEl.textContent = formatRub(total);
  if (sqmEl) sqmEl.textContent = `${formatRub(perSqm)} / м²`;
  if (daysEl) daysEl.textContent = `Срок монтажа: ${days} дней`;
  if (fPrice) fPrice.textContent = `+ ${formatRub(project.foundationPrice)}`;
  if (cPrice) cPrice.textContent = `+ ${formatRub(project.climatePrice)}`;

  if (includedEl) {
    const checkSvg = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="1.6"/></svg>';
    includedEl.innerHTML = pkg.included.map((line) => `<li>${checkSvg}<span>${line}</span></li>`).join('');
  }

  document.querySelectorAll('[data-modal-pkg]').forEach((btn) => {
    const active = btn.dataset.modalPkg === state.modalPkg;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
}

function openProjectModal(projectId, initialPkg) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  const project = getProjectById(projectId);

  state.lastFocusedEl = document.activeElement;
  state.modalProjectId = project.id;
  state.modalPkg = initialPkg || 'contour';
  state.modalFoundation = false;
  state.modalClimate = false;

  const fCheck = document.getElementById('modal-addon-foundation');
  const cCheck = document.getElementById('modal-addon-climate');
  if (fCheck) fCheck.checked = false;
  if (cCheck) cCheck.checked = false;

  document.getElementById('modal-category-tag').textContent = `${project.num} ${CATEGORIES[project.category]}`;
  document.getElementById('modal-project-title').textContent = `${project.title} · ${project.area} м²`;

  const photo = document.getElementById('modal-photo');
  photo.src = project.image;
  photo.alt = project.imageAlt;

  document.getElementById('modal-footprint-badge').textContent = project.footprint;
  document.getElementById('modal-floorplan-svg').innerHTML = buildFloorplanSvg(project);
  document.getElementById('modal-room-list').innerHTML = project.rooms
    .map((r) => `<li><span>${r.name}</span><strong>${r.area}</strong></li>`)
    .join('');

  document.getElementById('modal-description').textContent = project.excerpt;
  document.getElementById('modal-specs-grid').innerHTML = `
    <div class="modal-spec-box"><span class="spec-label">Площадь</span><span class="spec-value">${project.area} м²</span></div>
    <div class="modal-spec-box"><span class="spec-label">Габариты</span><span class="spec-value">${project.footprint}</span></div>
    <div class="modal-spec-box"><span class="spec-label">Этажность</span><span class="spec-value">${project.floors}</span></div>
    <div class="modal-spec-box"><span class="spec-label">Каркас</span><span class="spec-value">${project.frame}</span></div>
    <div class="modal-spec-box"><span class="spec-label">Утепление</span><span class="spec-value">${project.insulation}</span></div>
    <div class="modal-spec-box"><span class="spec-label">Базовый срок</span><span class="spec-value">${project.buildDays} дней</span></div>
  `;

  updateModalPricing();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
  }
}

function prefillContactForm(projectId, pkgKey, hasFoundation, hasClimate) {
  const project = getProjectById(projectId);
  const { total, pkg } = computePrice(project, pkgKey, hasFoundation, hasClimate);
  const formProject = document.getElementById('form-project');
  const formPackage = document.getElementById('form-package');
  const formComment = document.getElementById('form-comment');

  if (formProject) formProject.value = project.id;
  if (formPackage) formPackage.value = pkg.label;

  const extras = [];
  if (hasFoundation) extras.push('ЖБ-свайный фундамент');
  if (hasClimate) extras.push('тёплый пол + рекуперация');
  const extrasNote = extras.length ? `, доп. опции: ${extras.join(', ')}` : '';

  if (formComment) {
    formComment.value = `Расчёт по проекту ${project.title} (${project.area} м²), комплектация «${pkg.label}»${extrasNote}. Предварительно: ${formatRub(total)}.`;
  }

  const contactsSection = document.getElementById('contacts');
  if (contactsSection) {
    contactsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  setTimeout(() => {
    const nameInput = document.getElementById('form-name');
    if (nameInput) nameInput.focus();
  }, 450);
}

function initWallDiagram() {
  const list = document.getElementById('wall-layer-list');
  const detailBar = document.getElementById('wall-detail-bar');
  if (!list || !detailBar) return;

  function selectLayer(layerId) {
    list.querySelectorAll('.wall-layer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.layer === String(layerId));
    });
    document.querySelectorAll('[data-wall-svg]').forEach((group) => {
      const active = group.dataset.wallSvg === String(layerId);
      group.style.opacity = active ? '1' : '0.62';
    });
    detailBar.innerHTML = WALL_LAYERS[layerId] || WALL_LAYERS[1];
  }

  list.addEventListener('click', (event) => {
    const btn = event.target.closest('.wall-layer-btn');
    if (!btn) return;
    selectLayer(btn.dataset.layer);
  });

  document.querySelectorAll('[data-wall-svg]').forEach((group) => {
    group.style.cursor = 'pointer';
    group.addEventListener('click', () => selectLayer(group.dataset.wallSvg));
  });

  selectLayer('1');
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sectionIds = ['projects', 'packages', 'technology', 'about', 'contacts'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === id);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initForm() {
  const form = document.getElementById('estimate-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Укажите ваше имя (минимум 2 символа).';
      document.getElementById('form-name').focus();
      return;
    }

    if (digits.length < 10) {
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Проверьте номер телефона — нужно минимум 10 цифр.';
      document.getElementById('form-phone').focus();
      return;
    }

    const selectedProjectId = document.getElementById('form-project').value;
    const projectLabel = selectedProjectId === 'Индивидуальный подбор'
      ? 'индивидуальному подбору'
      : `проекту «${getProjectById(selectedProjectId).title}»`;

    statusEl.className = 'form-status is-success';
    statusEl.textContent = `Заявка принята, ${name}. Инженер подготовит PDF-смету и планировку по ${projectLabel} и свяжется с вами в течение рабочего дня.`;
    form.reset();
  });
}

function bindEvents() {
  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  // Footer category shortcuts
  document.querySelectorAll('[data-footer-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.footerFilter);
      const section = document.getElementById('projects');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Delegated open-project trigger (hero + catalog cards)
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-project]');
    if (!trigger) return;
    openProjectModal(trigger.dataset.openProject, 'contour');
  });

  // Quick calculator events
  const calcSelect = document.getElementById('calc-project-select');
  if (calcSelect) {
    calcSelect.addEventListener('change', () => {
      state.calcProjectId = calcSelect.value;
      updateQuickCalculator();
    });
  }

  document.querySelectorAll('[data-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.calcPkg = btn.dataset.pkg;
      updateQuickCalculator();
    });
  });

  const calcFound = document.getElementById('calc-addon-foundation');
  const calcClim = document.getElementById('calc-addon-climate');
  if (calcFound) {
    calcFound.addEventListener('change', () => {
      state.calcFoundation = calcFound.checked;
      updateQuickCalculator();
    });
  }
  if (calcClim) {
    calcClim.addEventListener('change', () => {
      state.calcClimate = calcClim.checked;
      updateQuickCalculator();
    });
  }

  const calcApplyBtn = document.getElementById('calc-apply-btn');
  if (calcApplyBtn) {
    calcApplyBtn.addEventListener('click', () => {
      prefillContactForm(state.calcProjectId, state.calcPkg, state.calcFoundation, state.calcClimate);
    });
  }

  const calcOpenModalBtn = document.getElementById('calc-open-modal-btn');
  if (calcOpenModalBtn) {
    calcOpenModalBtn.addEventListener('click', () => {
      openProjectModal(state.calcProjectId, state.calcPkg);
    });
  }

  // Modal events
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProjectModal();
  });

  document.querySelectorAll('[data-modal-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modalPkg = btn.dataset.modalPkg;
      updateModalPricing();
    });
  });

  const modalFound = document.getElementById('modal-addon-foundation');
  const modalClim = document.getElementById('modal-addon-climate');
  if (modalFound) {
    modalFound.addEventListener('change', () => {
      state.modalFoundation = modalFound.checked;
      updateModalPricing();
    });
  }
  if (modalClim) {
    modalClim.addEventListener('change', () => {
      state.modalClimate = modalClim.checked;
      updateModalPricing();
    });
  }

  const modalRequestBtn = document.getElementById('modal-request-btn');
  if (modalRequestBtn) {
    modalRequestBtn.addEventListener('click', () => {
      const { modalProjectId, modalPkg, modalFoundation, modalClimate } = state;
      closeProjectModal();
      prefillContactForm(modalProjectId, modalPkg, modalFoundation, modalClimate);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  populateSelects();
  renderCatalog();
  updateQuickCalculator();
  initWallDiagram();
  initMobileMenu();
  initScrollSpy();
  initForm();
  bindEvents();
});
