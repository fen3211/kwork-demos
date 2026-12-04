(() => {
  'use strict';

  // 1. Before/After curtain
  const curtain = document.getElementById('before-after');
  const range = document.getElementById('curtain-range');
  if (curtain && range) {
    const syncCurtain = (val) => {
      curtain.style.setProperty('--pos', `${val}%`);
    };
    range.addEventListener('input', () => syncCurtain(range.value));
    syncCurtain(range.value);
  }

  // 2. Interior Constructor data
  const ROOMS = {
    living: {
      title: 'Гостиная',
      img: './img/hero.png',
      walls: 'Матовая краска, тёплый кремовый',
      floor: 'Инженерная доска, натуральный дуб',
      light: 'Скрытая подсветка карнизов и треки'
    },
    kitchen: {
      title: 'Кухня',
      img: './img/room-2.jpg',
      walls: 'Влагостойкая краска и фартук из кварца',
      floor: 'Крупноформатный керамогранит',
      light: 'Линейный свет над столешницей'
    },
    bedroom: {
      title: 'Спальня',
      img: './img/room-3.jpg',
      walls: 'Декоративная штукатурка с мягкой фактурой',
      floor: 'Паркетная доска, брашированный ясень',
      light: 'Тёплые прикроватные бра'
    },
    bath: {
      title: 'Санузел',
      img: './img/room-4.jpg',
      walls: 'Керамогранит под тёплый травертин',
      floor: 'Матовая плитка с подогревом',
      light: 'Зеркало с контурной подсветкой'
    }
  };

  const FINISHES = {
    warm: { label: 'Тёплый шпон', note: 'акцент на шпоне дуба' },
    stone: { label: 'Светлый камень', note: 'акцент на фактуре камня' },
    graphite: { label: 'Матовый графит', note: 'контрастная чёрная фурнитура' }
  };

  let activeRoom = 'living';
  let activeFinish = 'warm';

  const imgEl = document.getElementById('constructor-img');
  const capEl = document.getElementById('constructor-caption');
  const wallsEl = document.getElementById('spec-walls');
  const floorEl = document.getElementById('spec-floor');
  const lightEl = document.getElementById('spec-light');

  const renderConstructor = () => {
    const r = ROOMS[activeRoom];
    const f = FINISHES[activeFinish];
    if (!r || !f) return;

    if (imgEl) {
      imgEl.src = r.img;
      imgEl.alt = `${r.title} в отделке ${f.label}`;
    }
    if (capEl) capEl.textContent = `${r.title}, вариант «${f.label}»`;
    if (wallsEl) wallsEl.textContent = `${r.walls}, ${f.note}`;
    if (floorEl) floorEl.textContent = r.floor;
    if (lightEl) lightEl.textContent = r.light;

    document.querySelectorAll('[data-room]').forEach((btn) => {
      const on = btn.dataset.room === activeRoom;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('[data-finish]').forEach((btn) => {
      const on = btn.dataset.finish === activeFinish;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('[data-room-jump]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.roomJump === activeRoom);
    });
  };

  document.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRoom = btn.dataset.room;
      renderConstructor();
    });
  });

  document.querySelectorAll('[data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFinish = btn.dataset.finish;
      renderConstructor();
    });
  });

  document.querySelectorAll('[data-room-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRoom = btn.dataset.roomJump;
      renderConstructor();
      const target = document.getElementById('constructor');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 3. Renovation Estimate Calculator
  const RATES = {
    base: 14000,
    standard: 19000,
    author: 26000
  };
  let activeTier = 'standard';

  const areaInput = document.getElementById('calc-area');
  const areaOut = document.getElementById('calc-area-out');
  const roughOut = document.getElementById('calc-rough');
  const finishOut = document.getElementById('calc-finish');
  const addonsOut = document.getElementById('calc-addons');
  const totalOut = document.getElementById('calc-total');
  const addonBoxes = document.querySelectorAll('[data-addon]');

  const fmtRub = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  const calcEstimate = () => {
    const area = Number(areaInput ? areaInput.value : 62);
    const baseWork = area * RATES[activeTier];
    const rough = Math.round(baseWork * 0.5);
    const finish = baseWork - rough;

    let addons = 0;
    addonBoxes.forEach((cb) => {
      if (cb.checked) addons += Number(cb.value);
    });

    const total = rough + finish + addons;
    if (areaOut) areaOut.textContent = String(area);
    if (roughOut) roughOut.textContent = fmtRub(rough);
    if (finishOut) finishOut.textContent = fmtRub(finish);
    if (addonsOut) addonsOut.textContent = fmtRub(addons);
    if (totalOut) totalOut.textContent = fmtRub(total);

    return { area, tier: activeTier, total };
  };

  if (areaInput) areaInput.addEventListener('input', calcEstimate);
  addonBoxes.forEach((cb) => cb.addEventListener('change', calcEstimate));
  document.querySelectorAll('[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTier = btn.dataset.tier;
      document.querySelectorAll('[data-tier]').forEach((b) => {
        const on = b.dataset.tier === activeTier;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-checked', String(on));
      });
      calcEstimate();
    });
  });

  calcEstimate();

  // Apply estimate to unified form
  const applyBtn = document.getElementById('calc-apply');
  const msgField = document.getElementById('lead-message');
  const formEl = document.getElementById('project-form');
  const statusEl = document.getElementById('form-status');

  if (applyBtn && msgField) {
    applyBtn.addEventListener('click', () => {
      const { area, tier, total } = calcEstimate();
      const tierLabel = tier === 'base' ? 'Базовый' : tier === 'author' ? 'Авторский' : 'Стандарт';
      msgField.value = `Здравствуйте! Пишу с сайта Новый Ремонт – хочу обсудить проект. Площадь ${area} м², уровень «${tierLabel}», ориентир ${fmtRub(total)}.`;
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      msgField.focus();
    });
  }

  // Unified form (Gate 70: no fake send when data-endpoint is empty)
  if (formEl && statusEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('lead-name')?.value.trim();
      const phone = document.getElementById('lead-phone')?.value.trim();
      if (!name || !phone) {
        statusEl.textContent = 'Укажите имя и телефон для связи.';
        return;
      }
      if (!formEl.dataset.endpoint) {
        statusEl.textContent = 'Демо-режим: форма проверена, но сервер отправки ещё не подключён.';
        return;
      }
    });
  }
})();
