(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     DATA: CATALOG FEED, KNOWLEDGE BASE, MANAGER CALLS
     ========================================================= */

  const CATALOG_FEED = [
    {
      id: 'nivona-790',
      category: 'coffee',
      name: 'Nivona CafeRomatica 790',
      price: 84900,
      promoPrice: 78900,
      noiseDb: '56 дБ (тихая)',
      capacity: '2.2 л / 15–20 чел',
      pressure: '15 бар',
      delivery: 'Завтра, бесплатно',
      stock: 'В наличии · Москва',
      recommended: true,
      note: 'Оптимальна по тишине и простоте промывки молочной системы.'
    },
    {
      id: 'delonghi-370',
      category: 'coffee',
      name: 'DeLonghi Dinamica Plus 370',
      price: 92900,
      promoPrice: 86500,
      noiseDb: '63 дБ',
      capacity: '1.8 л / 10–15 чел',
      pressure: '19 бар',
      delivery: '1–2 дня',
      stock: 'В наличии · СПб / МСК',
      recommended: false,
      note: '12 авто-рецептов и сенсорный экран, но чуть громче при помоле.'
    },
    {
      id: 'jura-e6',
      category: 'coffee',
      name: 'Jura E6 Piano Black',
      price: 114900,
      promoPrice: 108900,
      noiseDb: '54 дБ (премиум)',
      capacity: '1.9 л / до 20 чел',
      pressure: '15 бар (P.E.P.)',
      delivery: '2 дня по РФ',
      stock: 'Под заказ · 3 шт.',
      recommended: false,
      note: 'Самый тихий помол в классе и фирменная импульсная экстракция.'
    },
    {
      id: 'tion-clever',
      category: 'air',
      name: 'Tion Clever Pro HEPA H13',
      price: 42900,
      promoPrice: 39400,
      noiseDb: '24 дБ (ночной)',
      capacity: 'до 55 м² · 420 м³/ч',
      pressure: 'HEPA H13 + уголь',
      delivery: 'Завтра, бесплатно',
      stock: 'В наличии · 14 шт.',
      recommended: true,
      note: 'Очищает 45 м² за 14 минут, фильтры всегда есть на складе в РФ.'
    },
    {
      id: 'bork-a704',
      category: 'air',
      name: 'Bork A704 Air Compact',
      price: 58900,
      promoPrice: 54900,
      noiseDb: '29 дБ',
      capacity: 'до 48 м² · 360 м³/ч',
      pressure: 'HEPA H12 + ионизация',
      delivery: '1–2 дня',
      stock: 'В наличии · 6 шт.',
      recommended: false,
      note: 'Компактный корпус с датчиком PM2.5, но расходники дороже на 35%.'
    }
  ];

  const kbState = {
    sources: [
      {
        id: 'catalog',
        title: 'YML-фид каталога (1 420 SKU)',
        meta: 'catalog_ru.yml · цены, остатки, ТТХ',
        chunks: 132,
        skuCount: 1420,
        enabled: true
      },
      {
        id: 'delivery',
        title: 'Доставка, возврат и гарантия',
        meta: 'delivery_policy_2026.pdf · SLA по РФ',
        chunks: 44,
        skuCount: 0,
        enabled: true
      },
      {
        id: 'scripts',
        title: 'Скрипты продаж и возражения',
        meta: 'sales_playbook.docx · B2B и розница',
        chunks: 38,
        skuCount: 0,
        enabled: true
      },
      {
        id: 'promos',
        title: 'Сезонные акции и рассрочка 0%',
        meta: 'API / Notion · скидки до -8% и 0-0-6',
        chunks: 34,
        skuCount: 0,
        enabled: true
      }
    ],
    customRules: [
      'Для юрлиц выставляем счёт с НДС 20% за 5 минут и даём подменную технику на время сервиса.'
    ],
    lastSync: 'Только что'
  };

  const CALL_RECORDS = [
    {
      id: 'call-418',
      tabTitle: 'Звонок #418 · Подбор B2B',
      tabSub: '03:42 · Оценка 84/100',
      title: 'Звонок #418 · Подбор кофемашины для офиса на 15 человек',
      subtitle: 'Менеджер: Дмитрий Орлов · Клиент: ООО «Вектор» · Чек: 84 900 ₽',
      durationSec: 222,
      score: 84,
      verdict: 'Уверенный подбор по шуму, но упущен допродажный набор ухода',
      coaching: 'Менеджер отлично закрыл требование по тишине (56 дБ у Nivona 790), но забыл предложить комплект фильтров и кофе со скидкой 10% при первом заказе. Фразу про тихий помол стоит перенести в Базу знаний виджета.',
      insightRule: 'Для переговорных комнат рекомендуйте Nivona 790 (56 дБ) + стартовый набор фильтров со скидкой 10%.',
      criteria: [
        { name: 'Приветствие и темп речи', value: 94 },
        { name: 'Выявление потребностей и бюджета', value: 88 },
        { name: 'Знание каталога и сравнение SKU', value: 91 },
        { name: 'Отработка возражений', value: 82 },
        { name: 'Допродажа и фиксация шага', value: 65 }
      ],
      markers: [
        { pos: 0.24, type: 'win' },
        { pos: 0.62, type: 'win' },
        { pos: 0.84, type: 'warn' }
      ],
      transcript: [
        {
          sec: 8,
          speaker: 'manager',
          label: 'Менеджер · Дмитрий',
          text: 'Добрый день! Компания Визави-Техника, Дмитрий. Вижу, вы смотрели офисные кофемашины — подскажите, на сколько сотрудников выбираете?'
        },
        {
          sec: 34,
          speaker: 'client',
          label: 'Клиент · ООО «Вектор»',
          text: 'Нас 15 человек, но машина будет стоять рядом с переговорной. Главное, чтобы не ревела и уложилась до 90 тысяч.'
        },
        {
          sec: 56,
          speaker: 'manager',
          label: 'Менеджер · Дмитрий',
          text: 'Понял вас. Тогда лучше сравнить Nivona 790 и DeLonghi 370: у Nivona уровень шума всего 56 дБ — это ощутимо тише, и бак 2.2 литра реже доливать.',
          flag: { type: 'win', label: 'Точное попадание в боль клиента' }
        },
        {
          sec: 112,
          speaker: 'client',
          label: 'Клиент · ООО «Вектор»',
          text: 'А по безналу с НДС работаете? И как быстро сможете привезти в Химки?'
        },
        {
          sec: 138,
          speaker: 'manager',
          label: 'Менеджер · Дмитрий',
          text: 'Да, счёт с НДС 20% отправим за 5 минут, доставка завтра бесплатно, плюс официальная гарантия 24 месяца и подменный аппарат на время сервиса.',
          flag: { type: 'win', label: 'Сильный аргумент B2B' }
        },
        {
          sec: 186,
          speaker: 'manager',
          label: 'Менеджер · Дмитрий',
          text: 'Тогда отправляю реквизиты и счёт на Nivona 790 на вашу почту. Хорошего дня!',
          flag: { type: 'warn', label: 'Не предложен стартовый набор фильтров (+6 400 ₽)' }
        }
      ]
    },
    {
      id: 'call-419',
      tabTitle: 'Звонок #419 · Возражение по цене',
      tabSub: '02:18 · Оценка 92/100',
      title: 'Звонок #419 · Отработка возражения «На маркетплейсе дешевле»',
      subtitle: 'Менеджер: Алина Соколова · Клиент: Частный заказ · Чек: 78 900 ₽',
      durationSec: 138,
      score: 92,
      verdict: 'Образцовая отработка цены через официальный сервис и рассрочку',
      coaching: 'Алина не ушла в скидочный торг, а разложила разницу по официальной гарантии 24 мес, проверке перед отгрузкой и рассрочке 0-0-6. Рекомендуется добавить этот аргумент в RAG-скрипты.',
      insightRule: 'На возражение про цену маркетплейсов: даём официальную гарантию РФ 24 мес, проверку перед выдачей и рассрочку 0-0-6.',
      criteria: [
        { name: 'Приветствие и темп речи', value: 96 },
        { name: 'Выявление потребностей и бюджета', value: 90 },
        { name: 'Знание каталога и сравнение SKU', value: 92 },
        { name: 'Отработка возражений', value: 95 },
        { name: 'Допродажа и фиксация шага', value: 87 }
      ],
      markers: [
        { pos: 0.35, type: 'warn' },
        { pos: 0.56, type: 'win' },
        { pos: 0.86, type: 'win' }
      ],
      transcript: [
        {
          sec: 10,
          speaker: 'client',
          label: 'Клиент',
          text: 'Я видел эту же модель на маркетплейсе на 4 тысячи дешевле. Почему у вас дороже?'
        },
        {
          sec: 48,
          speaker: 'manager',
          label: 'Менеджер · Алина',
          text: 'Отличный вопрос. По этой цене там обычно серый ввоз без сервисной поддержки в РФ. У нас — официальная поставка, гарантия 24 месяца и бесплатный выезд курьера в сервис.',
          flag: { type: 'win', label: 'Аргументация ценности вместо демпинга' }
        },
        {
          sec: 86,
          speaker: 'manager',
          label: 'Менеджер · Алина',
          text: 'Плюс по текущей акции скидка 6 000 ₽ уже в цене 78 900 ₽, и можно оформить рассрочку 0% на 6 месяцев без переплаты.',
          flag: { type: 'win', label: 'Закрытие через рассрочку 0-0-6' }
        },
        {
          sec: 118,
          speaker: 'client',
          label: 'Клиент',
          text: 'О, с рассрочкой и официальной гарантией это меняет дело. Давайте оформим доставку на субботу.'
        }
      ]
    },
    {
      id: 'call-420',
      tabTitle: 'Звонок #420 · Климат 45 м²',
      tabSub: '03:05 · Оценка 76/100',
      title: 'Звонок #420 · Консультация по очистителю воздуха для детской',
      subtitle: 'Менеджер: Игорь Лебедев · Клиент: Частный заказ · Чек: 39 400 ₽',
      durationSec: 185,
      score: 76,
      verdict: 'Затянутая пауза при поиске ТТХ — помогла бы карточка виджета',
      coaching: 'Менеджер 28 секунд искал уровень шума в ночном режиме по таблице. После синхронизации YML-фида ИИ-виджет выдаёт эту карточку за 1.1 секунды.',
      insightRule: 'Для спален и детских комнат до 55 м² оптимален Tion Clever Pro: ночной режим 24 дБ и медицинский фильтр HEPA H13.',
      criteria: [
        { name: 'Приветствие и темп речи', value: 86 },
        { name: 'Выявление потребностей и бюджета', value: 84 },
        { name: 'Знание каталога и сравнение SKU', value: 64 },
        { name: 'Отработка возражений', value: 78 },
        { name: 'Допродажа и фиксация шага', value: 70 }
      ],
      markers: [
        { pos: 0.41, type: 'warn' },
        { pos: 0.72, type: 'win' }
      ],
      transcript: [
        {
          sec: 12,
          speaker: 'client',
          label: 'Клиент',
          text: 'Нужен очиститель в гостиную 45 квадратов, у ребёнка аллергия на пыльцу. Важно, чтобы ночью вообще не было слышно.'
        },
        {
          sec: 74,
          speaker: 'manager',
          label: 'Менеджер · Игорь',
          text: 'Секунду, сейчас открою спецификацию по децибелам… Так, у Tion Clever Pro в ночном режиме 24 дБ, а у Bork A704 — 29 дБ.',
          flag: { type: 'warn', label: 'Пауза 28 сек на поиск характеристик' }
        },
        {
          sec: 132,
          speaker: 'manager',
          label: 'Менеджер · Игорь',
          text: 'У Tion стоит медицинский фильтр HEPA H13, и сменные кассеты в наличии на складе. Можем привезти завтра бесплатно.',
          flag: { type: 'win', label: 'Чёткий аргумент по HEPA H13' }
        }
      ]
    }
  ];

  /* =========================================================
     UTILS
     ========================================================= */

  function formatRub(num) {
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSourceEnabled(id) {
    const found = kbState.sources.find(function (s) { return s.id === id; });
    return Boolean(found && found.enabled);
  }

  /* =========================================================
     1. AVATAR IMAGE + ANIMATED CANVAS LIP-SYNC / VOICE RING
     ========================================================= */

  const avatarPhoto = document.getElementById('avatarPhoto');
  const avatarFallback = document.getElementById('avatarFallback');
  const fallbackMouth = document.getElementById('fallbackMouth');
  const avatarViewport = document.getElementById('avatarViewport');
  const avatarStatusText = document.getElementById('avatarStatusText');
  const lipSyncTelemetry = document.getElementById('lipSyncTelemetry');
  const avatarCaption = document.getElementById('avatarCaption');
  const avatarWaveCanvas = document.getElementById('avatarWaveCanvas');
  const ttsToggleBtn = document.getElementById('ttsToggleBtn');

  const avatarController = {
    state: 'idle', // idle | listening | speaking
    energy: 0.08,
    targetEnergy: 0.08,
    phase: 0,
    ttsEnabled: false,
    speakTimer: null,
    captionTimer: null
  };

  function initAvatarMedia() {
    if (!avatarPhoto || !avatarFallback) return;

    function showFallback() {
      avatarPhoto.hidden = true;
      avatarFallback.hidden = false;
    }

    function showLoaded() {
      avatarPhoto.hidden = false;
      avatarFallback.hidden = true;
      avatarPhoto.classList.add('is-loaded');
    }

    avatarPhoto.addEventListener('load', showLoaded);
    avatarPhoto.addEventListener('error', showFallback);

    if (avatarPhoto.complete) {
      if (avatarPhoto.naturalWidth > 0) {
        showLoaded();
      } else {
        showFallback();
      }
    }
  }

  function setAvatarMode(mode, statusLabel) {
    avatarController.state = mode;
    if (avatarViewport) {
      avatarViewport.classList.toggle('is-speaking', mode === 'speaking');
      avatarViewport.classList.toggle('is-listening', mode === 'listening');
    }
    if (avatarStatusText && statusLabel) {
      avatarStatusText.textContent = statusLabel;
    }
    if (lipSyncTelemetry) {
      if (mode === 'speaking') {
        lipSyncTelemetry.textContent = 'LIP-SYNC · 30 FPS';
      } else if (mode === 'listening') {
        lipSyncTelemetry.textContent = 'STT RU · ЗАПИСЬ';
      } else {
        lipSyncTelemetry.textContent = 'IDLE · 30 FPS';
      }
    }
  }

  function speakAvatarText(fullText) {
    clearTimeout(avatarController.speakTimer);
    clearInterval(avatarController.captionTimer);

    setAvatarMode('speaking', 'Говорит · Lip-Sync');
    const words = fullText.split(/\s+/).filter(Boolean);
    const totalWords = words.length;

    if (avatarController.ttsEnabled && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(fullText);
        utter.lang = 'ru-RU';
        utter.rate = 1.05;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Ignore TTS restrictions
      }
    }

    if (REDUCED_MOTION) {
      if (avatarCaption) avatarCaption.textContent = fullText;
      avatarController.speakTimer = setTimeout(function () {
        setAvatarMode('idle', 'Готова помочь');
      }, 1800);
      return;
    }

    let idx = 0;
    const chunkSize = 11;
    function updateCaptionChunk() {
      const start = Math.max(0, idx - 2);
      const slice = words.slice(start, start + chunkSize).join(' ');
      if (avatarCaption && slice) {
        avatarCaption.textContent = slice + (start + chunkSize < totalWords ? '…' : '');
      }
      avatarController.targetEnergy = 0.55 + Math.random() * 0.45;
      idx += 3;
      if (idx >= totalWords + 3) {
        clearInterval(avatarController.captionTimer);
        avatarController.speakTimer = setTimeout(function () {
          setAvatarMode('idle', 'Готова помочь');
          avatarController.targetEnergy = 0.08;
        }, 650);
      }
    }

    updateCaptionChunk();
    avatarController.captionTimer = setInterval(updateCaptionChunk, 420);
  }

  function drawAvatarWaveCanvas() {
    if (!avatarWaveCanvas) return;
    const ctx = avatarWaveCanvas.getContext('2d');
    if (!ctx) return;

    function renderFrame() {
      const w = avatarWaveCanvas.width;
      const h = avatarWaveCanvas.height;
      ctx.clearRect(0, 0, w, h);

      if (avatarController.state === 'speaking') {
        avatarController.targetEnergy = 0.48 + Math.abs(Math.sin(avatarController.phase * 4.2)) * 0.48;
      } else if (avatarController.state === 'listening') {
        avatarController.targetEnergy = 0.35 + Math.abs(Math.sin(avatarController.phase * 2.6)) * 0.32;
      } else {
        avatarController.targetEnergy = 0.08;
      }

      avatarController.energy += (avatarController.targetEnergy - avatarController.energy) * 0.16;
      avatarController.phase += 0.045;

      const e = avatarController.energy;
      const isListen = avatarController.state === 'listening';
      const strokeRgb = isListen ? '229, 154, 56' : '25, 185, 128';

      // Studio acoustic halo framing the portrait without crossing facial features
      const cx = w * 0.5;
      const cy = h * 0.34;
      const baseR = Math.min(w, h) * 0.40;

      ctx.save();
      ctx.beginPath();
      const segments = 72;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const ripple =
          Math.sin(angle * 4 + avatarController.phase * 3.1) * (3 + e * 10) +
          Math.cos(angle * 7 - avatarController.phase * 2.3) * (1.5 + e * 5);
        const r = baseR + ripple;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(' + strokeRgb + ',' + (0.18 + e * 0.48).toFixed(3) + ')';
      ctx.lineWidth = 1.6 + e * 1.4;
      ctx.stroke();

      // Secondary outer subtle halo
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 14 + e * 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + strokeRgb + ',' + (0.07 + e * 0.16).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Lip-sync equalizer bars right above caption area
      const barCount = 26;
      const totalBarWidth = w * 0.72;
      const startX = (w - totalBarWidth) * 0.5;
      const baseY = h * 0.74;
      const step = totalBarWidth / barCount;

      for (let i = 0; i < barCount; i++) {
        const distCenter = 1 - Math.abs((i - (barCount - 1) / 2) / (barCount / 2));
        const wave = Math.abs(Math.sin(avatarController.phase * 3.8 + i * 0.55));
        const barH = 3 + distCenter * (4 + e * 30 * (0.45 + wave * 0.55));
        const x = startX + i * step + step * 0.25;
        ctx.fillStyle = 'rgba(' + strokeRgb + ',' + (0.28 + e * 0.68).toFixed(3) + ')';
        ctx.fillRect(x, baseY - barH * 0.5, Math.max(2.5, step * 0.44), barH);
      }
      ctx.restore();

      // Animate SVG fallback mouth slightly while speaking
      if (fallbackMouth && !avatarFallback.hidden) {
        const openAmt = avatarController.state === 'speaking' ? 243 + e * 9 : 244;
        fallbackMouth.setAttribute('d', 'M167 242C174 ' + openAmt.toFixed(1) + ' 186 ' + openAmt.toFixed(1) + ' 193 242');
      }

      if (!REDUCED_MOTION) {
        requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();
  }

  /* =========================================================
     2. LIVE VIDEO CONSULTANT CHAT + PRODUCT COMPARISON CARDS
     ========================================================= */

  const chatStream = document.getElementById('chatStream');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const quickPrompts = document.getElementById('quickPrompts');
  const clearChatBtn = document.getElementById('clearChatBtn');
  const widgetKbIndicator = document.getElementById('widgetKbIndicator');
  const modeVoiceBtn = document.getElementById('modeVoiceBtn');
  const modeTextBtn = document.getElementById('modeTextBtn');
  const voiceCaptureBtn = document.getElementById('voiceCaptureBtn');
  const voiceCaptureLabel = document.getElementById('voiceCaptureLabel');
  const heroDemoBtn = document.getElementById('heroDemoBtn');

  let activeInputMode = 'voice';
  let voiceSimIdx = 0;
  const VOICE_SAMPLE_QUERIES = [
    'Сравни кофемашины до 95 000 ₽ для офиса',
    'Какая модель самая тихая для переговорной?',
    'Помоги выбрать очиститель воздуха для комнаты 45 м²',
    'Какие сейчас акции, рассрочка и условия доставки?'
  ];

  function buildProductComparisonCard(products, title) {
    const promosOn = isSourceEnabled('promos');
    const deliveryOn = isSourceEnabled('delivery');

    const cardsHtml = products.map(function (item) {
      const displayPrice = promosOn ? item.promoPrice : item.price;
      const oldPriceHtml = promosOn
        ? '<span class="sku-old-price tabular">' + formatRub(item.price) + '</span>'
        : '';
      const pickHtml = item.recommended
        ? '<span class="sku-pick-tag">ОПТИМУМ</span>'
        : '';

      return (
        '<div class="sku-box' + (item.recommended ? ' is-recommended' : '') + '">' +
          '<div class="sku-top">' +
            '<span class="sku-name">' + escapeHtml(item.name) + '</span>' +
            pickHtml +
          '</div>' +
          '<div class="sku-price-row">' +
            '<span class="sku-price tabular">' + formatRub(displayPrice) + '</span>' +
            oldPriceHtml +
          '</div>' +
          '<ul class="sku-specs">' +
            '<li><span>Шум</span><strong>' + escapeHtml(item.noiseDb) + '</strong></li>' +
            '<li><span>Ресурс</span><strong>' + escapeHtml(item.capacity) + '</strong></li>' +
            '<li><span>Система</span><strong>' + escapeHtml(item.pressure) + '</strong></li>' +
            '<li><span>Доставка</span><strong>' + escapeHtml(deliveryOn ? item.delivery : 'Уточнить в БЗ') + '</strong></li>' +
          '</ul>' +
          '<button type="button" class="sku-cta-btn" data-sku-select="' + escapeHtml(item.name) + '">Выбрать модель</button>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="compare-card">' +
        '<div class="compare-card-head">' +
          '<span class="compare-card-title">' + escapeHtml(title) + '</span>' +
          '<span class="compare-badge">YML LIVE</span>' +
        '</div>' +
        '<div class="compare-products">' + cardsHtml + '</div>' +
      '</div>'
    );
  }

  function generateConsultantResponse(rawQuery) {
    const q = rawQuery.toLowerCase();
    const catalogOn = isSourceEnabled('catalog');
    const deliveryOn = isSourceEnabled('delivery');
    const scriptsOn = isSourceEnabled('scripts');
    const promosOn = isSourceEnabled('promos');

    const usedSources = [];
    let text = '';
    let compareHtml = '';

    // Check custom rules relevance
    const latestCustom = kbState.customRules.length > 0 ? kbState.customRules[kbState.customRules.length - 1] : '';

    if (q.includes('очистител') || q.includes('воздух') || q.includes('45 м') || q.includes('аллерг')) {
      if (!catalogOn) {
        text = 'Источник «YML-фид каталога» сейчас отключён в блоке Базы знаний. Включите его ниже, чтобы я сравнила очистители воздуха по ценам и остаткам.';
      } else {
        usedSources.push('YML-фид каталога');
        const airs = CATALOG_FEED.filter(function (p) { return p.category === 'air'; });
        text = 'Для комнаты 45 м² подобрала 2 модели в наличии. Tion Clever Pro работает на 24 дБ в ночном режиме и оснащён HEPA H13 — оптимально для спальни и детской.';
        if (promosOn) {
          usedSources.push('Акции и рассрочка');
          text += ' С учётом сезонной акции экономия составит 3 500 ₽.';
        }
        compareHtml = buildProductComparisonCard(airs, 'Сравнение очистителей до 55 м²');
      }
    } else if (q.includes('тих') || q.includes('переговор') || q.includes('шум')) {
      if (!catalogOn) {
        text = 'Каталог SKU отключён в базе знаний — активируйте тумблер YML-фида, чтобы сравнить уровень шума моделей.';
      } else {
        usedSources.push('YML-фид каталога');
        const quietSet = [CATALOG_FEED[0], CATALOG_FEED[2]];
        text = 'Для переговорной главная метрика — шум помола. Nivona 790 (56 дБ) — лучший баланс цены до 90 000 ₽ и тишины, а Jura E6 (54 дБ) подойдёт, если бюджет позволяет премиум-класс.';
        if (scriptsOn) {
          usedSources.push('Скрипты продаж');
          text += ' Также можем оформить счёт с НДС 20% и дать подменную машину на время ТО.';
        }
        compareHtml = buildProductComparisonCard(quietSet, 'Самые тихие кофемашины (дБ)');
      }
    } else if (q.includes('акци') || q.includes('достав') || q.includes('гарант') || q.includes('рассроч') || q.includes('бз') || q.includes('правил')) {
      const parts = [];
      if (promosOn) {
        usedSources.push('Акции и рассрочка');
        parts.push('Сейчас действуют скидки до 8% на офисные серии и рассрочка 0-0-6 без переплаты.');
      } else {
        parts.push('Модуль «Сезонные акции» отключён в Базе знаний — показываю только базовые прайс-цены без скидок.');
      }
      if (deliveryOn) {
        usedSources.push('Регламент доставки');
        parts.push('Доставка по Москве и СПб завтра бесплатно, по РФ 1–3 дня, официальная гарантия 24 месяца.');
      } else {
        parts.push('Регламент доставки и гарантии отключён в БЗ — включите его, чтобы я назвала точные сроки.');
      }
      if (latestCustom) {
        usedSources.push('Правило БЗ (' + kbState.customRules.length + ')');
        parts.push('Из обновлённой базы знаний: «' + latestCustom + '»');
      }
      text = parts.join(' ');
    } else if (q.includes('кофе') || q.includes('сравни') || q.includes('офис') || q.includes('95') || q.includes('подбер')) {
      if (!catalogOn) {
        text = 'Сейчас отключён YML-фид каталога в разделе Базы знаний. Включите его, и я сразу соберу сравнение кофемашин с актуальными ценами.';
      } else {
        usedSources.push('YML-фид каталога');
        const officeSet = [CATALOG_FEED[0], CATALOG_FEED[1]];
        text = 'Сравнила 2 популярные модели до 95 000 ₽ для офиса. Nivona 790 тише на 7 дБ и имеет бак 2.2 л, а DeLonghi 370 выигрывает числом молочных авто-рецептов.';
        if (promosOn) {
          usedSources.push('Акции и рассрочка');
          text += ' Применила активную акцию — скидка уже отражена в карточке.';
        }
        if (latestCustom) {
          usedSources.push('Правило БЗ');
          text += ' Дополнительно действует правило: ' + latestCustom;
        }
        compareHtml = buildProductComparisonCard(officeSet, 'Сравнение кофемашин для офиса');
      }
    } else {
      // General contextual response referencing active KB
      if (catalogOn) usedSources.push('YML-фид каталога');
      if (scriptsOn) usedSources.push('Скрипты продаж');
      text = 'Приняла запрос. Я работаю по подключённым источникам базы знаний и могу сравнить конкретные модели по цене, уровню шума и наличию.';
      if (latestCustom) {
        usedSources.push('Правило БЗ');
        text += ' Учитываю актуальное правило: «' + latestCustom + '»';
      }
      if (catalogOn) {
        compareHtml = buildProductComparisonCard([CATALOG_FEED[0], CATALOG_FEED[3]], 'Популярные позиции из фида');
      }
    }

    return { text: text, compareHtml: compareHtml, sources: usedSources };
  }

  function appendMessage(role, text, options) {
    if (!chatStream) return;
    const opts = options || {};
    const row = document.createElement('div');
    row.className = 'msg-row ' + (role === 'user' ? 'is-user' : 'is-ai');

    let html = '<div class="msg-bubble">' + escapeHtml(text) + '</div>';
    if (opts.compareHtml) {
      html += opts.compareHtml;
    }
    if (opts.sources && opts.sources.length) {
      html += '<div class="msg-sources">' +
        opts.sources.map(function (src) {
          return '<span class="source-tag">' + escapeHtml(src) + '</span>';
        }).join('') +
      '</div>';
    }

    row.innerHTML = html;
    chatStream.appendChild(row);
    chatStream.scrollTop = chatStream.scrollHeight;
  }

  function handleUserQuery(query) {
    const trimmed = String(query || '').trim();
    if (!trimmed) return;

    appendMessage('user', trimmed);
    const reply = generateConsultantResponse(trimmed);

    setAvatarMode('listening', 'Подбираю из БЗ…');
    setTimeout(function () {
      appendMessage('ai', reply.text, {
        compareHtml: reply.compareHtml,
        sources: reply.sources
      });
      speakAvatarText(reply.text);
    }, 320);
  }

  function resetInitialChat() {
    if (!chatStream) return;
    chatStream.innerHTML = '';
    appendMessage('ai', 'Здравствуйте! Я Анна, ИИ видео-консультант. Могу голосом или текстом сравнить модели из каталога, проверить наличие и рассказать про доставку.', {
      sources: ['YML-фид · 1 420 SKU', '152-ФЗ РФ']
    });
    const initialProducts = [CATALOG_FEED[0], CATALOG_FEED[1]];
    appendMessage('ai', 'Вот быстрое сравнение двух хитов для офиса с живыми ценами из фида:', {
      compareHtml: buildProductComparisonCard(initialProducts, 'Кофемашины до 95 000 ₽'),
      sources: ['YML-фид каталога', 'Акции и рассрочка']
    });
    if (avatarCaption) {
      avatarCaption.textContent = 'Подберу технику из каталога, сравню характеристики и рассчитаю доставку.';
    }
  }

  function initWidgetControls() {
    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = chatInput.value.trim();
        if (!val) return;
        chatInput.value = '';
        handleUserQuery(val);
      });
    }

    if (quickPrompts) {
      quickPrompts.addEventListener('click', function (e) {
        const chip = e.target.closest('[data-prompt]');
        if (!chip) return;
        handleUserQuery(chip.getAttribute('data-prompt'));
      });
    }

    if (chatStream) {
      chatStream.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-sku-select]');
        if (!btn) return;
        const modelName = btn.getAttribute('data-sku-select');
        btn.classList.add('is-selected');
        btn.textContent = 'Добавлено в заявку';
        const confirmMsg = 'Зафиксировала модель «' + modelName + '». Могу сразу оформить доставку на завтра или выставить счёт с НДС 20% — подсказать итоговую сумму с рассрочкой?';
        appendMessage('ai', confirmMsg, { sources: ['Корзина / CRM'] });
        speakAvatarText(confirmMsg);
      });
    }

    if (clearChatBtn) {
      clearChatBtn.addEventListener('click', function () {
        setAvatarMode('idle', 'Готова помочь');
        resetInitialChat();
      });
    }

    if (ttsToggleBtn) {
      ttsToggleBtn.addEventListener('click', function () {
        avatarController.ttsEnabled = !avatarController.ttsEnabled;
        ttsToggleBtn.setAttribute('aria-pressed', String(avatarController.ttsEnabled));
        if (!avatarController.ttsEnabled && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      });
    }

    function setInputMode(mode) {
      activeInputMode = mode;
      if (modeVoiceBtn && modeTextBtn) {
        modeVoiceBtn.classList.toggle('is-active', mode === 'voice');
        modeVoiceBtn.setAttribute('aria-selected', String(mode === 'voice'));
        modeTextBtn.classList.toggle('is-active', mode === 'text');
        modeTextBtn.setAttribute('aria-selected', String(mode === 'text'));
      }
      if (voiceCaptureBtn) {
        voiceCaptureBtn.hidden = mode !== 'voice';
      }
      if (mode === 'text' && chatInput) {
        chatInput.focus();
      }
    }

    if (modeVoiceBtn) modeVoiceBtn.addEventListener('click', function () { setInputMode('voice'); });
    if (modeTextBtn) modeTextBtn.addEventListener('click', function () { setInputMode('text'); });

    if (voiceCaptureBtn) {
      voiceCaptureBtn.addEventListener('click', function () {
        if (voiceCaptureBtn.classList.contains('is-recording')) return;
        voiceCaptureBtn.classList.add('is-recording');
        if (voiceCaptureLabel) voiceCaptureLabel.textContent = 'Слушаю голос (RU)…';
        setAvatarMode('listening', 'Слушает микрофон');

        const sample = VOICE_SAMPLE_QUERIES[voiceSimIdx % VOICE_SAMPLE_QUERIES.length];
        voiceSimIdx += 1;

        if (avatarCaption) {
          avatarCaption.textContent = 'Распознаю речь: «' + sample + '»';
        }

        setTimeout(function () {
          voiceCaptureBtn.classList.remove('is-recording');
          if (voiceCaptureLabel) voiceCaptureLabel.textContent = 'Сказать голосом';
          handleUserQuery(sample);
        }, 1250);
      });
    }

    if (heroDemoBtn) {
      heroDemoBtn.addEventListener('click', function () {
        const widgetEl = document.getElementById('widget');
        if (widgetEl) widgetEl.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
        handleUserQuery('Сравни кофемашины до 95 000 ₽ для офиса');
      });
    }
  }

  /* =========================================================
     3. UPDATABLE KNOWLEDGE BASE SWITCHER
     ========================================================= */

  const kbSourceList = document.getElementById('kbSourceList');
  const kbCustomForm = document.getElementById('kbCustomForm');
  const kbCustomInput = document.getElementById('kbCustomInput');
  const kbCustomTags = document.getElementById('kbCustomTags');
  const kbSyncTimestamp = document.getElementById('kbSyncTimestamp');
  const syncKbBtn = document.getElementById('syncKbBtn');
  const syncKbLabel = document.getElementById('syncKbLabel');
  const activeSkuStat = document.getElementById('activeSkuStat');
  const activeChunksStat = document.getElementById('activeChunksStat');
  const testKbInWidgetBtn = document.getElementById('testKbInWidgetBtn');
  const copyEmbedBtn = document.getElementById('copyEmbedBtn');
  const copyEmbedLabel = document.getElementById('copyEmbedLabel');

  function updateKbMetrics() {
    const enabledCount = kbState.sources.filter(function (s) { return s.enabled; }).length;
    const totalChunks = kbState.sources.reduce(function (acc, s) {
      return acc + (s.enabled ? s.chunks : 0);
    }, 0) + kbState.customRules.length * 4;
    const activeSku = isSourceEnabled('catalog') ? 1420 : 0;

    if (widgetKbIndicator) {
      widgetKbIndicator.textContent = 'БЗ: ' + enabledCount + '/' + kbState.sources.length + ' источников · ' + activeSku.toLocaleString('ru-RU') + ' SKU';
    }
    if (activeSkuStat) activeSkuStat.textContent = activeSku.toLocaleString('ru-RU');
    if (activeChunksStat) activeChunksStat.textContent = String(totalChunks);
    if (kbSyncTimestamp) {
      kbSyncTimestamp.textContent = kbState.lastSync + ' · ' + totalChunks + ' чанков';
    }
  }

  function renderKbSources() {
    if (!kbSourceList) return;
    kbSourceList.innerHTML = kbState.sources.map(function (src) {
      return (
        '<div class="kb-item' + (src.enabled ? ' is-enabled' : '') + '">' +
          '<div class="kb-item-main">' +
            '<div class="kb-item-title">' + escapeHtml(src.title) + '</div>' +
            '<div class="kb-item-meta">' + escapeHtml(src.meta) + ' · ' + src.chunks + ' чанков</div>' +
          '</div>' +
          '<button type="button" class="toggle-switch" role="switch" aria-checked="' + String(src.enabled) + '" aria-label="Переключить ' + escapeHtml(src.title) + '" data-kb-toggle="' + escapeHtml(src.id) + '">' +
            '<span class="toggle-knob"></span>' +
          '</button>' +
        '</div>'
      );
    }).join('');
    updateKbMetrics();
  }

  function renderCustomRules() {
    if (!kbCustomTags) return;
    kbCustomTags.innerHTML = kbState.customRules.map(function (rule, idx) {
      return (
        '<span class="kb-rule-chip">' +
          '<span>' + escapeHtml(rule) + '</span>' +
          '<button type="button" class="kb-rule-remove" data-remove-rule="' + idx + '" aria-label="Удалить правило">' +
            '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
          '</button>' +
        '</span>'
      );
    }).join('');
    updateKbMetrics();
  }

  function addRuleToKb(ruleText) {
    const clean = String(ruleText || '').trim();
    if (!clean) return false;
    if (kbState.customRules.indexOf(clean) === -1) {
      kbState.customRules.push(clean);
    }
    kbState.lastSync = 'Обновлено сейчас';
    renderCustomRules();
    return true;
  }

  function initKnowledgeBase() {
    renderKbSources();
    renderCustomRules();

    if (kbSourceList) {
      kbSourceList.addEventListener('click', function (e) {
        const sw = e.target.closest('[data-kb-toggle]');
        if (!sw) return;
        const id = sw.getAttribute('data-kb-toggle');
        const target = kbState.sources.find(function (s) { return s.id === id; });
        if (!target) return;
        target.enabled = !target.enabled;
        kbState.lastSync = 'Переиндексировано';
        renderKbSources();
      });
    }

    if (kbCustomForm && kbCustomInput) {
      kbCustomForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (addRuleToKb(kbCustomInput.value)) {
          kbCustomInput.value = '';
        }
      });
    }

    if (kbCustomTags) {
      kbCustomTags.addEventListener('click', function (e) {
        const rm = e.target.closest('[data-remove-rule]');
        if (!rm) return;
        const idx = Number(rm.getAttribute('data-remove-rule'));
        if (!Number.isNaN(idx)) {
          kbState.customRules.splice(idx, 1);
          renderCustomRules();
        }
      });
    }

    if (syncKbBtn) {
      syncKbBtn.addEventListener('click', function () {
        if (syncKbLabel) syncKbLabel.textContent = 'Индексация YML…';
        syncKbBtn.disabled = true;
        setTimeout(function () {
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          kbState.lastSync = 'Синхр. в ' + hh + ':' + mm;
          updateKbMetrics();
          if (syncKbLabel) syncKbLabel.textContent = 'Фид обновлён';
          syncKbBtn.disabled = false;
          setTimeout(function () {
            if (syncKbLabel) syncKbLabel.textContent = 'Синхронизировать фид';
          }, 1800);
        }, 700);
      });
    }

    if (testKbInWidgetBtn) {
      testKbInWidgetBtn.addEventListener('click', function () {
        const widgetEl = document.getElementById('widget');
        if (widgetEl) widgetEl.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
        handleUserQuery('Какие сейчас акции, рассрочка и условия доставки?');
      });
    }

    if (copyEmbedBtn) {
      copyEmbedBtn.addEventListener('click', function () {
        const codeEl = document.getElementById('embedCodeSnippet');
        const text = codeEl ? codeEl.textContent : '';
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).catch(function () {});
        }
        if (copyEmbedLabel) {
          copyEmbedLabel.textContent = 'Скопировано';
          setTimeout(function () {
            copyEmbedLabel.textContent = 'Копировать';
          }, 1600);
        }
      });
    }
  }

  /* =========================================================
     4. MANAGER CALL-AUDIO ANALYSIS (WAVEFORM + TRANSCRIPT)
     ========================================================= */

  const callTabs = document.getElementById('callTabs');
  const callPlayBtn = document.getElementById('callPlayBtn');
  const callSpeedBtn = document.getElementById('callSpeedBtn');
  const callTimecode = document.getElementById('callTimecode');
  const callMetaTitle = document.getElementById('callMetaTitle');
  const callMetaSub = document.getElementById('callMetaSub');
  const callWaveformCanvas = document.getElementById('callWaveformCanvas');
  const transcriptList = document.getElementById('transcriptList');
  const callScoreValue = document.getElementById('callScoreValue');
  const callScoreVerdict = document.getElementById('callScoreVerdict');
  const criteriaList = document.getElementById('criteriaList');
  const coachingText = document.getElementById('coachingText');
  const pushInsightToKbBtn = document.getElementById('pushInsightToKbBtn');
  const pushInsightLabel = document.getElementById('pushInsightLabel');

  const callPlayer = {
    activeIndex: 0,
    isPlaying: false,
    currentSec: 0,
    speed: 1,
    timerId: null,
    peaks: []
  };

  function generatePeaks(seedIndex, barCount) {
    const arr = [];
    for (let i = 0; i < barCount; i++) {
      const n = Math.sin((i + 1) * (0.43 + seedIndex * 0.13)) * Math.cos(i * 0.19 + seedIndex);
      const amp = 0.22 + Math.abs(n) * 0.72;
      const speaker = ((Math.floor(i / 11) + seedIndex) % 3 === 1) ? 'client' : 'manager';
      arr.push({ amp: amp, speaker: speaker });
    }
    return arr;
  }

  function drawCallWaveform() {
    if (!callWaveformCanvas) return;
    const ctx = callWaveformCanvas.getContext('2d');
    if (!ctx) return;

    const rec = CALL_RECORDS[callPlayer.activeIndex];
    const w = callWaveformCanvas.width;
    const h = callWaveformCanvas.height;
    const progress = rec.durationSec > 0 ? callPlayer.currentSec / rec.durationSec : 0;

    ctx.clearRect(0, 0, w, h);

    const bars = callPlayer.peaks;
    const padX = 16;
    const usableW = w - padX * 2;
    const step = usableW / bars.length;
    const midY = h * 0.54;

    bars.forEach(function (bar, i) {
      const ratio = i / bars.length;
      const isPlayed = ratio <= progress;
      const barH = Math.max(8, bar.amp * (h * 0.62));
      const x = padX + i * step;

      if (bar.speaker === 'manager') {
        ctx.fillStyle = isPlayed ? '#19b980' : 'rgba(25, 185, 128, 0.28)';
      } else {
        ctx.fillStyle = isPlayed ? '#7aa7ff' : 'rgba(122, 167, 255, 0.26)';
      }

      ctx.fillRect(x, midY - barH * 0.5, Math.max(3, step * 0.56), barH);
    });

    // AI Insight markers
    rec.markers.forEach(function (mk) {
      const mx = padX + mk.pos * usableW;
      ctx.beginPath();
      ctx.arc(mx, 14, 5, 0, Math.PI * 2);
      ctx.fillStyle = mk.type === 'warn' ? '#e59a38' : '#6df2be';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(mx, 20);
      ctx.lineTo(mx, h - 8);
      ctx.strokeStyle = mk.type === 'warn' ? 'rgba(229, 154, 56, 0.35)' : 'rgba(109, 242, 190, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Playhead line
    const playX = padX + progress * usableW;
    ctx.beginPath();
    ctx.moveTo(playX, 6);
    ctx.lineTo(playX, h - 6);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function highlightCurrentTranscript() {
    if (!transcriptList) return;
    const rec = CALL_RECORDS[callPlayer.activeIndex];
    let activeIdx = 0;
    for (let i = 0; i < rec.transcript.length; i++) {
      if (callPlayer.currentSec >= rec.transcript[i].sec) {
        activeIdx = i;
      }
    }
    const items = transcriptList.querySelectorAll('.tr-line');
    items.forEach(function (el, idx) {
      el.classList.toggle('is-current', idx === activeIdx);
    });
  }

  function updateCallTimeUI() {
    const rec = CALL_RECORDS[callPlayer.activeIndex];
    if (callTimecode) {
      callTimecode.textContent = formatTime(callPlayer.currentSec) + ' / ' + formatTime(rec.durationSec);
    }
    drawCallWaveform();
    highlightCurrentTranscript();
  }

  function stopCallPlayback() {
    callPlayer.isPlaying = false;
    clearInterval(callPlayer.timerId);
    if (callPlayBtn) callPlayBtn.classList.remove('is-playing');
  }

  function toggleCallPlayback() {
    const rec = CALL_RECORDS[callPlayer.activeIndex];
    if (callPlayer.isPlaying) {
      stopCallPlayback();
      return;
    }
    if (callPlayer.currentSec >= rec.durationSec) {
      callPlayer.currentSec = 0;
    }
    callPlayer.isPlaying = true;
    if (callPlayBtn) callPlayBtn.classList.add('is-playing');

    callPlayer.timerId = setInterval(function () {
      callPlayer.currentSec += 0.5 * callPlayer.speed;
      if (callPlayer.currentSec >= rec.durationSec) {
        callPlayer.currentSec = rec.durationSec;
        updateCallTimeUI();
        stopCallPlayback();
      } else {
        updateCallTimeUI();
      }
    }, 500);
  }

  function selectCallRecord(index) {
    stopCallPlayback();
    callPlayer.activeIndex = index;
    callPlayer.currentSec = CALL_RECORDS[index].transcript[0].sec;
    callPlayer.peaks = generatePeaks(index + 1, 96);

    const rec = CALL_RECORDS[index];
    if (callMetaTitle) callMetaTitle.textContent = rec.title;
    if (callMetaSub) callMetaSub.textContent = rec.subtitle;
    if (callScoreValue) callScoreValue.textContent = String(rec.score);
    if (callScoreVerdict) callScoreVerdict.textContent = rec.verdict;
    if (coachingText) coachingText.textContent = rec.coaching;
    if (pushInsightLabel) pushInsightLabel.textContent = 'Перенести лучший аргумент в Базу знаний';

    if (callTabs) {
      callTabs.querySelectorAll('.call-tab-btn').forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === index);
        btn.setAttribute('aria-selected', String(idx === index));
      });
    }

    if (transcriptList) {
      transcriptList.innerHTML = rec.transcript.map(function (line) {
        const flagHtml = line.flag
          ? '<span class="tr-flag ' + (line.flag.type === 'warn' ? 'is-warn' : 'is-win') + '">' + escapeHtml(line.flag.label) + '</span>'
          : '';
        return (
          '<button type="button" class="tr-line" data-seek-sec="' + line.sec + '">' +
            '<div class="tr-head">' +
              '<span class="tr-speaker ' + (line.speaker === 'manager' ? 'is-mgr' : 'is-cli') + '">' + escapeHtml(line.label) + '</span>' +
              '<span class="tr-time">' + formatTime(line.sec) + '</span>' +
            '</div>' +
            '<div class="tr-text">' + escapeHtml(line.text) + '</div>' +
            flagHtml +
          '</button>'
        );
      }).join('');
    }

    if (criteriaList) {
      criteriaList.innerHTML = rec.criteria.map(function (c) {
        return (
          '<div class="crit-row">' +
            '<div class="crit-top">' +
              '<span class="crit-name">' + escapeHtml(c.name) + '</span>' +
              '<span class="crit-val tabular">' + c.value + '%</span>' +
            '</div>' +
            '<div class="crit-track">' +
              '<div class="crit-fill' + (c.value < 75 ? ' is-mid' : '') + '" style="width:' + c.value + '%"></div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    updateCallTimeUI();
  }

  function initCallAnalyzer() {
    if (callTabs) {
      callTabs.innerHTML = CALL_RECORDS.map(function (rec, idx) {
        return (
          '<button type="button" class="call-tab-btn' + (idx === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + String(idx === 0) + '" data-call-idx="' + idx + '">' +
            '<span class="call-tab-name">' + escapeHtml(rec.tabTitle) + '</span>' +
            '<span class="call-tab-sub">' + escapeHtml(rec.tabSub) + '</span>' +
          '</button>'
        );
      }).join('');

      callTabs.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-call-idx]');
        if (!btn) return;
        selectCallRecord(Number(btn.getAttribute('data-call-idx')));
      });
    }

    if (callPlayBtn) {
      callPlayBtn.addEventListener('click', toggleCallPlayback);
    }

    if (callSpeedBtn) {
      callSpeedBtn.addEventListener('click', function () {
        callPlayer.speed = callPlayer.speed === 1 ? 1.5 : 1;
        callSpeedBtn.textContent = callPlayer.speed.toFixed(1) + 'x';
      });
    }

    if (callWaveformCanvas) {
      callWaveformCanvas.addEventListener('click', function (e) {
        const rect = callWaveformCanvas.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const rec = CALL_RECORDS[callPlayer.activeIndex];
        callPlayer.currentSec = ratio * rec.durationSec;
        updateCallTimeUI();
      });
    }

    if (transcriptList) {
      transcriptList.addEventListener('click', function (e) {
        const line = e.target.closest('[data-seek-sec]');
        if (!line) return;
        callPlayer.currentSec = Number(line.getAttribute('data-seek-sec'));
        updateCallTimeUI();
      });
    }

    if (pushInsightToKbBtn) {
      pushInsightToKbBtn.addEventListener('click', function () {
        const rec = CALL_RECORDS[callPlayer.activeIndex];
        addRuleToKb(rec.insightRule);
        if (pushInsightLabel) {
          pushInsightLabel.textContent = 'Добавлено в Базу знаний виджета';
        }
      });
    }

    selectCallRecord(0);
  }

  /* =========================================================
     5. 152-FZ & MONTHLY OPEX CALCULATOR
     ========================================================= */

  const dialogsSlider = document.getElementById('dialogsSlider');
  const durationSlider = document.getElementById('durationSlider');
  const callMinsSlider = document.getElementById('callMinsSlider');
  const dialogsValue = document.getElementById('dialogsValue');
  const durationValue = document.getElementById('durationValue');
  const callMinsValue = document.getElementById('callMinsValue');
  const avatarModeGroup = document.getElementById('avatarModeGroup');
  const llmTierGroup = document.getElementById('llmTierGroup');

  const fzTierBadge = document.getElementById('fzTierBadge');
  const setupCostVal = document.getElementById('setupCostVal');
  const opexCostVal = document.getElementById('opexCostVal');
  const costPerDialogVal = document.getElementById('costPerDialogVal');
  const fotSavingsVal = document.getElementById('fotSavingsVal');
  const paybackVal = document.getElementById('paybackVal');
  const opexBreakdownList = document.getElementById('opexBreakdownList');
  const fzChecklist = document.getElementById('fzChecklist');
  const copyEstimateBtn = document.getElementById('copyEstimateBtn');
  const copyEstimateLabel = document.getElementById('copyEstimateLabel');
  const estimateStatusHint = document.getElementById('estimateStatusHint');

  const calcState = {
    dialogs: 3500,
    duration: 2.5,
    callMins: 1200,
    avatarMode: 'lipsync',
    llmTier: 'ru-cloud'
  };

  const FZ_SPECS = {
    'ru-cloud': {
      badge: '152-ФЗ · УРОВЕНЬ УЗ-3 · ОБЛАКО РФ',
      checks: [
        'LLM и RAG полностью в ЦОД РФ (Yandex Cloud / Сбер Облако)',
        'STT/TTS SpeechKit + хранение аудио-записей без трансграничной передачи',
        'Журналирование согласий посетителя и шифрование TLS 1.3'
      ]
    },
    'self-gpu': {
      badge: '152-ФЗ · УРОВЕНЬ УЗ-2 · ВЫДЕЛЕННЫЙ GPU В РФ',
      checks: [
        'Закрытый контур Selectel / VK Cloud с собственным GPU (Qwen / Llama)',
        'Локальный Whisper RU + нейро-синтез без внешних API-вызовов',
        'Полная изоляция клиентских звонков, YML-фидов и ПДн внутри VPC'
      ]
    },
    'hybrid': {
      badge: '152-ФЗ · ПСЕВДОНИМИЗАЦИЯ ПДн В РФ',
      checks: [
        'Шлюз деперсонализации в ЦОД РФ вырезает ФИО, телефоны и ИНН до LLM',
        'Исходные диалоги, CRM-данные и аудио звонков хранятся строго в РФ',
        'Готовый комплект уведомлений и политики ПДн для сайта'
      ]
    }
  };

  let latestEstimateSummary = '';

  function recalculateOpex() {
    const d = calcState.dialogs;
    const dur = calcState.duration;
    const calls = calcState.callMins;
    const totalVoiceMins = d * dur;

    // Setup cost
    let setupBase = 115000;
    if (calcState.avatarMode === 'lipsync') setupBase += 45000;
    if (calcState.avatarMode === 'hd') setupBase += 95000;
    if (calcState.llmTier === 'self-gpu') setupBase += 65000;
    if (calcState.llmTier === 'hybrid') setupBase += 30000;
    if (calls > 0) setupBase += 25000;

    // Monthly OPEX components
    const llmRatePerDialog =
      calcState.llmTier === 'ru-cloud' ? 1.85 :
      calcState.llmTier === 'hybrid' ? 2.4 :
      0.45; // self-gpu has fixed GPU lease

    const llmCost = Math.round(d * llmRatePerDialog * (0.7 + dur * 0.18));

    let mediaCost = 0;
    if (calcState.avatarMode === 'text') {
      mediaCost = 0;
    } else if (calcState.avatarMode === 'lipsync') {
      mediaCost = Math.round(totalVoiceMins * 2.15); // Russian STT + TTS + lightweight 2D lip-sync
    } else {
      mediaCost = Math.round(totalVoiceMins * 6.4); // HD WebRTC GPU avatar stream
    }

    const callAnalyticsCost = Math.round(calls * 2.6);

    const hostingCost =
      calcState.llmTier === 'self-gpu' ? 54000 :
      calcState.llmTier === 'hybrid' ? 14500 :
      9800;

    const totalOpex = llmCost + mediaCost + callAnalyticsCost + hostingCost;
    const perDialog = totalOpex / d;

    // Human payroll comparison (e.g., 2 shift consultants ~180 000 RUB/mo)
    const humanBenchmark = Math.max(95000, Math.round((d / 1800) * 90000));
    const savings = Math.max(0, humanBenchmark - totalOpex);
    const paybackMonths = savings > 0 ? Math.max(0.8, setupBase / savings) : 12;

    if (dialogsValue) dialogsValue.textContent = d.toLocaleString('ru-RU');
    if (durationValue) durationValue.textContent = dur.toFixed(1) + ' мин';
    if (callMinsValue) callMinsValue.textContent = calls > 0 ? calls.toLocaleString('ru-RU') + ' мин' : 'Выкл';

    if (setupCostVal) setupCostVal.textContent = formatRub(setupBase);
    if (opexCostVal) opexCostVal.textContent = formatRub(totalOpex) + '/мес';
    if (costPerDialogVal) costPerDialogVal.textContent = perDialog.toFixed(1) + ' ₽';
    if (fotSavingsVal) fotSavingsVal.textContent = savings > 0 ? '~' + formatRub(savings) + '/мес' : 'По запросу';
    if (paybackVal) paybackVal.textContent = paybackMonths.toFixed(1) + ' мес';

    if (opexBreakdownList) {
      const rows = [
        { name: 'LLM-инференс и RAG-поиск', val: llmCost },
        { name: 'Голос STT/TTS и Lip-Sync', val: mediaCost },
        { name: 'Анализ аудио-звонков (' + calls + ' мин)', val: callAnalyticsCost },
        { name: 'Серверы в РФ (152-ФЗ, БД, бэкапы)', val: hostingCost }
      ];
      opexBreakdownList.innerHTML = rows.map(function (r) {
        return (
          '<div class="bd-row">' +
            '<span class="bd-name">' + escapeHtml(r.name) + '</span>' +
            '<span class="bd-val tabular">' + formatRub(r.val) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    const fz = FZ_SPECS[calcState.llmTier];
    if (fzTierBadge) fzTierBadge.textContent = fz.badge;
    if (fzChecklist) {
      fzChecklist.innerHTML = fz.checks.map(function (item) {
        return (
          '<li>' +
            '<svg class="fz-check" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.4L12.8 4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span>' + escapeHtml(item) + '</span>' +
          '</li>'
        );
      }).join('');
    }

    latestEstimateSummary =
      'Смета Визави AI (152-ФЗ):\n' +
      '- Диалогов/мес: ' + d + ' (ср. ' + dur.toFixed(1) + ' мин)\n' +
      '- Режим: ' + calcState.avatarMode + ' | Контур: ' + fz.badge + '\n' +
      '- Анализ звонков: ' + calls + ' мин/мес\n' +
      '- Внедрение под ключ: ' + formatRub(setupBase) + '\n' +
      '- Ежемесячный OPEX: ' + formatRub(totalOpex) + '/мес (' + perDialog.toFixed(1) + ' ₽/диалог)';
  }

  function bindSegmentedGroup(container, key) {
    if (!container) return;
    container.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-value]');
      if (!btn) return;
      const val = btn.getAttribute('data-value');
      calcState[key] = val;
      container.querySelectorAll('[data-value]').forEach(function (opt) {
        const active = opt === btn;
        opt.classList.toggle('is-active', active);
        opt.setAttribute('aria-checked', String(active));
      });
      recalculateOpex();
    });
  }

  function initCalculator() {
    if (dialogsSlider) {
      dialogsSlider.addEventListener('input', function () {
        calcState.dialogs = Number(dialogsSlider.value);
        recalculateOpex();
      });
    }
    if (durationSlider) {
      durationSlider.addEventListener('input', function () {
        calcState.duration = Number(durationSlider.value);
        recalculateOpex();
      });
    }
    if (callMinsSlider) {
      callMinsSlider.addEventListener('input', function () {
        calcState.callMins = Number(callMinsSlider.value);
        recalculateOpex();
      });
    }

    bindSegmentedGroup(avatarModeGroup, 'avatarMode');
    bindSegmentedGroup(llmTierGroup, 'llmTier');

    if (copyEstimateBtn) {
      copyEstimateBtn.addEventListener('click', function () {
        if (navigator.clipboard && latestEstimateSummary) {
          navigator.clipboard.writeText(latestEstimateSummary).catch(function () {});
        }
        if (copyEstimateLabel) {
          copyEstimateLabel.textContent = 'Смета скопирована в буфер';
        }
        if (estimateStatusHint) {
          estimateStatusHint.textContent = 'Спецификация скопирована — можно вставить в чат или ТЗ.';
        }
        setTimeout(function () {
          if (copyEstimateLabel) copyEstimateLabel.textContent = 'Скопировать смету и спецификацию';
        }, 2200);
      });
    }

    recalculateOpex();
  }

  /* =========================================================
     6. MOBILE MENU
     ========================================================= */

  function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (!menuToggle || !mobileDrawer) return;

    function closeMenu() {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', function () {
      const nextOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !nextOpen;
      menuToggle.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileDrawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileDrawer.hidden) closeMenu();
    });
  }

  /* =========================================================
     INIT
     ========================================================= */

  initMobileMenu();
  initAvatarMedia();
  drawAvatarWaveCanvas();
  initWidgetControls();
  initKnowledgeBase();
  resetInitialChat();
  initCallAnalyzer();
  initCalculator();
})();
